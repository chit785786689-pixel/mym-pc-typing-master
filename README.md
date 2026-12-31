# MYM-PC Typing Master v1.1

**မြန်မာ (Pyidaungsu / Myanmar3) • English (QWERTY) လက်ကွက်လေ့ကျင့်စက် (100% Offline Windows Portable PC Software)**

Standalone Windows `.exe` typing tutor built with Go and an embedded interactive UI (including offline `Padauk Book` Myanmar Unicode fonts). Zero installation required — just extract and double-click `MYM-PC-Typing-Master.exe`.

## ✨ Key Features

- **Dual-Language Instant Switch:** Practice **Myanmar Unicode (Pyidaungsu / Myanmar3)** and **English (QWERTY)** seamlessly.
- **Built-in Myanmar3 / Pyidaungsu Input Engine:** Type authentic Myanmar Unicode (including visual-order `ေ` before consonant and `Shift+F` stacked consonants) even while Windows keyboard stays in English — or switch to **OS IME** mode for Windows Myanmar Keyboard / KeyMagic.
- **Illustrated Hand & Finger Placement Guide (လက်ထားပုံ ထားနည်း):** Click the Hand icon in the header (or the mini hand diagram below the keyboard) to view the dual-hand Home Row SVG guide, 10-finger key map, and 5 touch-typing posture rules.
- **30 Progressive Lessons + 40 Timed Speed Sentences:**
  - 16 Myanmar lessons (Home Row → Medials → Shift Keys → Stacked Consonants → Numerals → Daily, Office, Tech, Motivational & Travel paragraphs)
  - 14 English lessons (Home Row → Shift & Symbols → Office Emails → Storytelling mastery)
- **4 Practice Modes & 3-Game Typing Arcade:**
  - **Lessons (သင်ခန်းစာ)** with 3-star ratings & weak-key analysis
  - **Timed Speed Test (အမြန်နှုန်း)** — 30s / 60s / 120s
  - **Custom Text (စိတ်ကြိုက်)** — paste any Myanmar or English paragraph
  - **Games (ဂိမ်းများ):**
    1. 🏎️ **Sentence Speed Race (စာကြောင်း ပြိုင်ကား)** — race a full sentence against a 20/35/55 WPM bot
    2. 🌧️ **Word Rain (စာလုံးမိုး)** — type falling words before they hit the ground
    3. 🎈 **Balloon Pop (ပူဖောင်းဖောက်)** — pop rising colorful balloons (single keys, short words, or hard words)
- **3 Curated Themes & Offline Sound:** Golden Pagoda Light, Jade Twilight Dark, and Sakura Paper + Web Audio mechanical key clicks + local WPM progress history.

## 📥 Download (Windows Portable)

Download `MYM-PC-Typing-Master-v1.1-Windows.zip` from the [Releases](https://github.com/chit785786689-pixel/mym-pc-typing-master/releases) page (or `releases/MYM-PC-Typing-Master-v1.1-Windows.zip`), unzip, and double-click `MYM-PC-Typing-Master.exe`.

## 🛠️ Build from Source

Requires Go 1.22+ and Python 3:

```bash
./build.sh
```

This runs Go unit tests, cross-compiles `dist/MYM-PC-Typing-Master.exe` (Windows 64-bit GUI), builds the Linux test binary, and packages `MYM-PC-Typing-Master-v1.1-Windows.zip`.
