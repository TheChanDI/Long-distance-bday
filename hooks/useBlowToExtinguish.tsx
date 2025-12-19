import { useEffect, useRef, useState } from "react";

type BlowStatus = "idle" | "listening" | "blocked" | "error";

export type BlowEvent = {
  rms: number;
};

export type UseBlowToExtinguishOptions = {
  enabled: boolean;
  onBlow: (event: BlowEvent) => void;

  /** Lower = more sensitive (try 0.18–0.28) */
  threshold?: number;

  /** Require loudness to stay above threshold for this long */
  holdMs?: number;

  /** Prevent re-triggering for this long after a blow */
  cooldownMs?: number;
};

export function useBlowToExtinguish(options: UseBlowToExtinguishOptions) {
  const {
    enabled,
    onBlow,
    threshold = 0.22,
    holdMs = 120,
    cooldownMs = 1200,
  } = options;

  const [status, setStatus] = useState<BlowStatus>("idle");

  const rafRef = useRef<number | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const lastTriggerRef = useRef<number>(0);
  const aboveSinceRef = useRef<number | null>(null);

  useEffect(() => {
    if (!enabled) return;

    let cancelled = false;

    const start = async () => {
      try {
        setStatus("listening");

        const stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true,
          },
        });

        if (cancelled) return;

        streamRef.current = stream;

        const AudioCtx = (window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext) as typeof AudioContext;

        const ctx = new AudioCtx();
        ctxRef.current = ctx;

        const source = ctx.createMediaStreamSource(stream);

        const analyser = ctx.createAnalyser();
        analyser.fftSize = 1024;
        source.connect(analyser);

        const data = new Uint8Array(analyser.fftSize);

        const tick = () => {
          analyser.getByteTimeDomainData(data);

          // RMS loudness (0..~1)
          let sum = 0;
          for (let i = 0; i < data.length; i++) {
            const v = (data[i] - 128) / 128;
            sum += v * v;
          }
          const rms = Math.sqrt(sum / data.length);

          const now = Date.now();
          const inCooldown = now - lastTriggerRef.current < cooldownMs;

          if (!inCooldown) {
            if (rms >= threshold) {
              if (aboveSinceRef.current == null) aboveSinceRef.current = now;

              if (now - aboveSinceRef.current >= holdMs) {
                lastTriggerRef.current = now;
                aboveSinceRef.current = null;
                onBlow({ rms });
              }
            } else {
              aboveSinceRef.current = null;
            }
          }

          rafRef.current = window.requestAnimationFrame(tick);
        };

        rafRef.current = window.requestAnimationFrame(tick);
      } catch (e: unknown) {
        const err = e as DOMException | Error;
        const name = (err as DOMException)?.name;

        setStatus(name === "NotAllowedError" ? "blocked" : "error");
      }
    };

    void start();

    return () => {
      cancelled = true;

      if (rafRef.current != null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }

      aboveSinceRef.current = null;

      try {
        streamRef.current?.getTracks().forEach((t) => t.stop());
      } catch {
        // ignore
      }
      streamRef.current = null;

      try {
        void ctxRef.current?.close();
      } catch {
        // ignore
      }
      ctxRef.current = null;

      setStatus("idle");
    };
  }, [enabled, onBlow, threshold, holdMs, cooldownMs]);

  return { status };
}
