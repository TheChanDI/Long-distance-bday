# 🎂 Long Distance Birthday Cake (React + TypeScript)

An interactive **cute SVG birthday cake** built with **React + TypeScript** where:

- 🕯️ Candles flicker gently
- 🎙️ You can **blow into the microphone** to blow out the candles
- 🎉 A **full-page popping confetti explosion** celebrates the moment
- 🔊 A **confetti pop sound** plays for a satisfying effect

Perfect for **long-distance birthday surprises** ❤️

---

## ✨ Features

- 🎨 Cute, scalable **SVG cake**
- 🕯️ Multiple animated candles
- 🎙️ **Microphone blow detection** (Web Audio API)
- 💨 Candles extinguish naturally on blow
- 🎉 **Full-screen confetti popping animation**
- 🔊 Confetti **pop sound**
- ♿ Respects `prefers-reduced-motion`
- ⚡ Lightweight & client-side only

---

## 🧠 How It Works

### 1️⃣ Candle & Cake (SVG)

- Cake and candles are built entirely with SVG
- Flames use **soft CSS animations** for realistic flicker
- Candles turn into smoke when blown out

### 2️⃣ Blow Detection (Microphone)

- Uses the **Web Audio API**
- Listens to microphone input
- Detects a short burst of air (“blow”) using RMS volume
- Triggers candle extinguish

> ⚠️ Requires user microphone permission

### 3️⃣ Confetti Explosion

- Powered by `canvas-confetti`
- Full-page **popping confetti effect**
- Multiple bursts for a “POP!” celebration feel

### 4️⃣ Sound Effect

- A short **confetti pop sound** plays when candles go out
- Triggered together with the confetti

---

## 🛠️ Tech Stack

- **React**
- **TypeScript**
- **Tailwind CSS**
- **SVG**
- **Web Audio API**
- **canvas-confetti**

---

## 📦 Installation

```bash
npm install
```
