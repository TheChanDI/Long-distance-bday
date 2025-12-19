"use client";

import { useBlowToExtinguish } from "@/hooks/useBlowToExtinguish";
import React, { useMemo, useState, useEffect } from "react";
import confetti from "canvas-confetti";

export default function CuteCakeSvg() {
  const [lit, setLit] = useState(true);
  const [listening, setListening] = useState(false);
  const popAudio =
    typeof Audio !== "undefined" ? new Audio("/confetti_pop.wav") : null;
  if (popAudio) popAudio.volume = 1;

  useEffect(() => {
    if (!lit) {
      // 🔊 Play pop sound
      popAudio?.currentTime && (popAudio.currentTime = 0);
      popAudio?.play().catch(() => {});

      // Center pop
      confetti({
        particleCount: 220,
        startVelocity: 55,
        spread: 360,
        ticks: 120,
        origin: { x: 0.5, y: 0.5 },
        zIndex: 9999,
      });

      // Left pop
      setTimeout(() => {
        confetti({
          particleCount: 140,
          startVelocity: 45,
          spread: 320,
          ticks: 110,
          origin: { x: 0.2, y: 0.6 },
          zIndex: 9999,
        });
      }, 120);

      // Right pop
      setTimeout(() => {
        confetti({
          particleCount: 140,
          startVelocity: 45,
          spread: 320,
          ticks: 110,
          origin: { x: 0.8, y: 0.6 },
          zIndex: 9999,
        });
      }, 240);
    }
  }, [lit]);

  const { status } = useBlowToExtinguish({
    enabled: listening && lit,

    onBlow: () => {
      setLit(false);
      setListening(false);
    },
    threshold: 0.22,
    holdMs: 120,
  });

  // Change this number for more/less candles
  const candleCount = 5;

  const candleXs = useMemo(() => {
    // Evenly distribute candles across the cake top
    // SVG viewBox is 0..400, cake top sits roughly 95..305
    const left = 130;
    const right = 270;
    const step = (right - left) / (candleCount - 1);
    return Array.from({ length: candleCount }, (_, i) => left + i * step);
  }, [candleCount]);

  return (
    <div className="flex flex-col items-center justify-center bg-slate-950 p-6">
      <button
        type="button"
        onClick={() => setLit((v) => !v)}
        className="group select-none"
        aria-label={lit ? "Blow out candles" : "Relight candles"}
        title={lit ? "Click to blow out 🔥" : "Click to relight ✨"}
      >
        <svg
          viewBox="0 0 400 400"
          className="w-90 max-w-[92vw] drop-shadow-[0_20px_35px_rgba(0,0,0,0.45)]"
          role="img"
        >
          <defs>
            <linearGradient id="bgGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#111827" />
              <stop offset="1" stopColor="#020617" />
            </linearGradient>

            <linearGradient id="cakeBody" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#F9A8D4" />
              <stop offset="1" stopColor="#FB7185" />
            </linearGradient>

            <linearGradient id="icing" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#FDE68A" />
              <stop offset="1" stopColor="#FDBA74" />
            </linearGradient>

            <linearGradient id="plate" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#E2E8F0" />
              <stop offset="1" stopColor="#CBD5E1" />
            </linearGradient>

            <filter
              id="softShadow"
              x="-30%"
              y="-30%"
              width="160%"
              height="160%"
            >
              <feDropShadow
                dx="0"
                dy="10"
                stdDeviation="8"
                floodColor="#000"
                floodOpacity="0.25"
              />
            </filter>

            <filter id="flameGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Cute bounce when clicking */}
            <style>{`
          .flame {
  transform-origin: center;
  animation: softFlicker 1.8s ease-in-out infinite;
}

.flameInner {
  animation: softFlickerInner 1.75s ease-in-out infinite;
}

@keyframes softFlicker {
  0%, 100% {
    transform: translateY(0) scale(1);
    opacity: 0.9;
  }
  50% {
    transform: translateY(-1px) scale(1.03);
    opacity: 0.85;
  }
}

@keyframes softFlickerInner {
  0%, 100% {
    transform: translateY(0) scale(1);
    opacity: 0.9;
  }
  50% {
    transform: translateY(-1px) scale(1.03);
    opacity: 0.85;
  }
}
            `}</style>
          </defs>

          {/* Background bubble */}
          <rect
            x="0"
            y="0"
            width="400"
            height="400"
            fill="url(#bgGlow)"
            rx="28"
          />
          <circle cx="85" cy="85" r="38" fill="#0ea5e9" opacity="0.12" />
          <circle cx="320" cy="110" r="26" fill="#a78bfa" opacity="0.12" />
          <circle cx="305" cy="305" r="44" fill="#22c55e" opacity="0.10" />

          {/* Little caption */}
          <text
            x="200"
            y="46"
            textAnchor="middle"
            fontSize="16"
            fill="#E5E7EB"
            opacity="0.9"
            style={{ fontFamily: "ui-sans-serif, system-ui, -apple-system" }}
          >
            {lit ? "Click to blow out 🎂🔥" : "Click to relight ✨"}
          </text>

          {/* Cake group */}
          <g className="cake" filter="url(#softShadow)">
            {/* Plate */}
            <ellipse cx="200" cy="330" rx="150" ry="22" fill="url(#plate)" />
            <ellipse
              cx="200"
              cy="335"
              rx="105"
              ry="14"
              fill="#94A3B8"
              opacity="0.25"
            />

            {/* Cake body */}
            <rect
              x="95"
              y="190"
              width="210"
              height="125"
              rx="28"
              fill="url(#cakeBody)"
            />
            {/* Layer stripes */}
            <rect
              x="95"
              y="232"
              width="210"
              height="16"
              rx="8"
              fill="#FB7185"
              opacity="0.35"
            />
            <rect
              x="95"
              y="265"
              width="210"
              height="16"
              rx="8"
              fill="#FB7185"
              opacity="0.35"
            />

            {/* Icing top */}
            <rect
              x="105"
              y="160"
              width="190"
              height="44"
              rx="18"
              fill="url(#icing)"
            />

            {/* Drips (cute rounded) */}
            <path
              d="M125 204
                 C128 224, 146 224, 149 204
                 C152 232, 176 232, 179 204
                 C182 224, 202 224, 205 204
                 C208 236, 236 236, 239 204
                 C242 224, 260 224, 263 204
                 L263 190 L125 190 Z"
              fill="url(#icing)"
            />

            {/* Sprinkles */}
            <Sprinkle x={138} y={172} w={16} h={6} rot={-15} color="#A78BFA" />
            <Sprinkle x={160} y={180} w={14} h={6} rot={20} color="#22C55E" />
            <Sprinkle x={190} y={170} w={16} h={6} rot={10} color="#60A5FA" />
            <Sprinkle x={215} y={182} w={14} h={6} rot={-20} color="#FB7185" />
            <Sprinkle x={245} y={172} w={16} h={6} rot={15} color="#FBBF24" />

            {/* Candles */}
            {candleXs.map((x, idx) => (
              <Candle key={idx} x={x} lit={lit} />
            ))}

            {/* Cute face */}
            <circle cx="165" cy="255" r="6" fill="#0F172A" opacity="0.75" />
            <circle cx="235" cy="255" r="6" fill="#0F172A" opacity="0.75" />
            <path
              d="M178 274 C190 288, 210 288, 222 274"
              stroke="#0F172A"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
              opacity="0.7"
            />
            {/* Blush */}
            <ellipse
              cx="150"
              cy="268"
              rx="12"
              ry="8"
              fill="#FB7185"
              opacity="0.25"
            />
            <ellipse
              cx="250"
              cy="268"
              rx="12"
              ry="8"
              fill="#FB7185"
              opacity="0.25"
            />
          </g>
        </svg>
      </button>
      {/* Mic control */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setListening((v) => !v)}
          className="px-4 py-2 rounded-xl bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500/30"
        >
          {listening ? "Stop mic" : "Blow to blow out 🎙️"}
        </button>

        {/* Status */}
        <div className="text-sm text-slate-300">
          Mic status: <span className="font-semibold">{status}</span>
          {status === "blocked" && (
            <div className="text-amber-200 mt-1">
              Microphone permission is blocked. Allow mic access in your
              browser.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Candle({ x, lit }: any) {
  // Candle sits on icing top around y ~ 120..160
  const y = 118;

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Flame / Smoke */}
      {lit ? (
        <g transform="translate(0, -22)" filter="url(#flameGlow)">
          <path
            className="flame"
            d="M0 -18
               C 10 -6, 6 10, 0 14
               C -6 10, -10 -6, 0 -18 Z"
            fill="#FB923C"
          />
          <path
            className="flame flameInner"
            d="M0 -10
               C 6 -3, 3 7, 0 9
               C -3 7, -6 -3, 0 -10 Z"
            fill="#FEF3C7"
            opacity="0.95"
          />
        </g>
      ) : (
        <g transform="translate(0, -22)">
          <path
            className="smoke"
            d="M0 -2
               C 10 -10, 10 -22, 0 -28
               C -10 -22, -10 -10, 0 -2 Z"
            fill="#CBD5E1"
            opacity="0.35"
          />
          <path
            className="smoke"
            d="M0 4
               C 8 -4, 8 -14, 0 -18
               C -8 -14, -8 -4, 0 4 Z"
            fill="#CBD5E1"
            opacity="0.25"
            style={{ animationDelay: "0.15s" }}
          />
        </g>
      )}

      {/* Wick */}
      <rect
        x="-1.5"
        y="-10"
        width="3"
        height="10"
        rx="1.5"
        fill="#0F172A"
        opacity="0.85"
      />

      {/* Candle body */}
      <rect x="-10" y="0" width="20" height="48" rx="8" fill="#FFFFFF" />
      {/* Stripes */}
      <rect
        x="-10"
        y="8"
        width="20"
        height="6"
        rx="3"
        fill="#FB7185"
        opacity="0.9"
      />
      <rect
        x="-10"
        y="22"
        width="20"
        height="6"
        rx="3"
        fill="#60A5FA"
        opacity="0.9"
      />
      <rect
        x="-10"
        y="36"
        width="20"
        height="6"
        rx="3"
        fill="#A78BFA"
        opacity="0.9"
      />
    </g>
  );
}

function Sprinkle({ x, y, w, h, rot, color }: any) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={h / 2}
      fill={color}
      transform={`rotate(${rot} ${x + w / 2} ${y + h / 2})`}
      opacity="0.95"
    />
  );
}
