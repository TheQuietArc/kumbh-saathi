# 🕉️ KumbhSaathi — AI-Powered Multilingual Pilgrim Assistant

<div align="center">

![KumbhSaathi Banner](https://img.shields.io/badge/Mahakumbh-2025-saffron?style=for-the-badge&color=E8650A)
![AI Powered](https://img.shields.io/badge/AI-Powered-blue?style=for-the-badge&color=1A6B8A)
![Multilingual](https://img.shields.io/badge/Languages-7+-green?style=for-the-badge&color=0D7A6B)
![Free](https://img.shields.io/badge/API-Free%20Tier-gold?style=for-the-badge&color=D4900A)

**Your 24x7 AI companion for Mahakumbh 2025, Prayagraj**

[🌐 Live Demo](https://kumbh-saathi-ten.vercel.app) • [🐛 Report Bug](https://github.com/TheQuietArc/kumbh-saathi/issues)

</div>

---

## 📖 About The Project

**KumbhSaathi** is an AI-powered multilingual web assistant built to help pilgrims navigate **Mahakumbh 2025** — the world's largest religious gathering at Prayagraj, India.

Pilgrims from across India speak different languages and face challenges finding accurate information about routes, accommodation, food, events, and emergencies. KumbhSaathi solves this by providing a **conversational AI assistant** that responds in the pilgrim's own language, 24x7.

### 🎯 Problem Solved
- Language barrier for pilgrims from different states
- Difficulty finding accurate navigation & event info
- No centralized emergency contact system
- Confusion around snan dates and akhara schedules

---

## ✨ Features

| Feature | Description |
|---|---|
| 🤖 **AI Chat** | Groq (Llama 3) powered — answers any pilgrim question in real-time |
| 🌐 **Multilingual** | Hindi, English, Tamil, Telugu, Bengali + voice input in any language |
| 🗺️ **Navigation** | Interactive Google Maps + route guidance to ghats, akharas, camps |
| 📅 **Snan Calendar** | All 5 Shahi Snan dates with timings and significance |
| 🆘 **Emergency SOS** | One-tap calling for Police (112), Ambulance (108), Women/Child helplines |
| 🏕️ **Accommodation Guide** | Tent cities, dharamshalas, IRCTC camps with prices |
| 🍛 **Food & Prasad** | Langar locations, pure veg stalls, water points |
| 🎤 **Voice Input** | Speak in your language — Web Speech API integration |
| 📋 **Rules & Etiquette** | Do's and don'ts for first-time pilgrims |
| 🔄 **Offline Fallback** | Smart pre-loaded answers when API is unavailable |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | HTML5, CSS3, Vanilla JavaScript |
| **Backend** | Node.js, Express.js |
| **AI Engine** | Groq API (Llama 3.1 8B Instant) — Free tier |
| **Maps** | Google Maps Embed API |
| **Voice** | Web Speech Recognition API |
| **Fonts** | Google Fonts (Cinzel, Nunito, Tiro Devanagari Hindi) |
| **Deployment** | Vercel (frontend) + Render (backend) |

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+ installed
- Free Groq API key from [console.groq.com](https://console.groq.com)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/TheQuietArc/kumbh-saathi.git
cd kumbh-saathi

# 2. Install dependencies
npm install

# 3. Configure your Groq API key
export GROQ_API_KEY="gsk_your_key_here"

# 4. Start the server
npm start

# 5. Open http://localhost:3001 in your browser
```

---

## 📁 Project Structure

```
kumbh-saathi/
├── index.html        # Main frontend — single file app
├── server.js         # Node.js backend proxy (Groq API)
├── package.json      # Dependencies
└── README.md         # This file
```

---

## 🌍 Supported Languages

The AI automatically detects and responds in the user's language:

| Language | Script | Voice Input |
|---|---|---|
| Hindi | हिंदी | ✅ |
| English | English | ✅ |
| Tamil | தமிழ் | ✅ |
| Telugu | తెలుగు | ✅ |
| Bengali | বাংলা | ✅ |
| Marathi | मराठी | ✅ (auto) |
| Gujarati | ગુજરાતી | ✅ (auto) |

---

## 📅 Mahakumbh 2025 — Key Snan Dates

| Date | Event | Type |
|---|---|---|
| Jan 13, 2025 | Makar Sankranti | 1st Shahi Snan |
| Jan 29, 2025 | Mauni Amavasya | Most Auspicious ⭐ |
| Feb 3, 2025 | Basant Panchami | 3rd Shahi Snan |
| Feb 12, 2025 | Maghi Purnima | 4th Snan |
| Feb 26, 2025 | Maha Shivratri | Last Shahi Snan |

---

## 🆘 Emergency Contacts

| Number | Service |
|---|---|
| **112** | Police / Kumbh Control Room |
| **108** | Free Ambulance Service |
| **101** | Fire Brigade |
| **1920** | Tourist & Lost Person Helpline |
| **1098** | Child Helpline |
| **181** | Women Safety Helpline |

---

## 🤖 AI Capabilities

The Groq/Llama AI is configured with a comprehensive Mahakumbh knowledge base covering:
- All ghat locations and navigation routes
- Transport options (bus, auto, e-rickshaw, cab) with fares
- 13 Akhara camp locations and schedules
- Medical camp locations and health tips
- Accommodation options (₹300 to ₹8000+/night)
- Food, prasad and langar guidance
- Crowd management and safety protocols
- Lost & found procedures

---

## 🏆 Built For

> **Round 2: AI-Assisted Product Build Challenge**
> Track: AI-Powered Multilingual Pilgrim Assistant — Mahakumbh 2025

**AI Tools Used in Development:** Claude (Anthropic) for code generation, architecture design, and AI-assisted development workflow.

---

## 📄 License

MIT License — free to use and modify.

---

<div align="center">
🕉️ <em>Jai Shri Ram • Har Har Gange • Jai Maa Ganga</em> 🕉️
</div>
