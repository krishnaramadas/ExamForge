# ExamForge 🎓
**AI-powered mock exam coach — any certification, any exam.**

> Works entirely in your browser. No server. No install. Just open `index.html`.

---

## 🚀 Quick Start

**Option A — Download & run locally (static):**
1. [Download ZIP](https://github.com/krishnaramadas/ExamForge/archive/refs/heads/main.zip) → Unzip
2. Open `index.html` in Chrome or Edge — done!

**Option B — Clone & run with local error logging:**
```bash
git clone https://github.com/krishnaramadas/ExamForge.git
cd ExamForge
python server.py
# Open http://127.0.0.1:8765 (client errors are traced in logs/examforge.log)
```

**Option C — Open online (no download):**
🌐 [krishnaramadas.github.io/ExamForge](https://krishnaramadas.github.io/ExamForge)

---

## 🤖 AI Provider Setup (First-time)
The 4-step onboarding wizard will guide you through everything:

| Step | What happens |
|------|-------------|
| 1️⃣ Connect AI | Pick **Groq**, **Google Gemini**, or **OpenAI** (not locked to one provider) and paste your API key |
| 2️⃣ Choose Exam | Select from **Anthropic Claude, Databricks, AWS, GCP, Azure, NVIDIA, GitHub, SnowPro, PMP, CFA, UPSC** or enter any custom exam |
| 3️⃣ Study Material | **Optional** — upload notes (PDF/DOCX/TXT) or skip to use AI knowledge + auto-pulled curriculum |
| 4️⃣ Exam Config | Set questions per session, time limit, difficulty |

**Get an API key (use any provider you prefer):**
- **Groq** (free tier!) → [console.groq.com/keys](https://console.groq.com/keys)
- **Google Gemini** (free tier!) → [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)
- **OpenAI** → [platform.openai.com/api-keys](https://platform.openai.com/api-keys)

> Your API key is stored only in your browser's local storage. Never sent anywhere except directly to the AI provider.

---

## ✨ Features

- 🎯 **Multi-exam profiles & switcher** — Switch between exams anytime from the sidebar (`⇄`) via dropdown, presets, or custom exam; each profile keeps its own questions, curriculum, study plan, notes, and history
- 📋 **Auto-pulled latest curriculum** — Automatically fetches official exam domains, weights, and key topics when an exam is selected, or lets you upload (`.txt`, `.md`, `.pdf`, `.docx`) / paste your own curriculum anytime
- 🧩 **Exam-specific question patterns** — Automatically detects each exam's real-world question style (scenario-based, theoretical/conceptual, case-study trade-offs, or code/SQL/CLI) or lets you override the pattern when generating mock questions
- 📅 **Personalized study plan** — Generates a day-by-day prep roadmap tailored to your **days left** and **daily study hours**, with progress checkboxes and one-click domain practice
- 🧠 **Latest AI & Data certifications** — Includes Anthropic Claude (`CCAO-F`, `CCDV-F`, `CCDV-P`, `CCAR-F`, `CCAR-P` — **390 built-in questions, official curricula, study notes & cheat sheets preloaded automatically**), Databricks (`GenAI Engineer`, `Context Engineer`, `DE`, `ML`), AWS AI (`AIF-C01`, `MLA-C02`, `AIP-C01`, `AIB-C01`), Azure AI (`AI-901`, `AI-103`, `AI-200`, `AI-300`), GitHub `GH-600`, and NVIDIA (`NCA-GENL`, `NCP-AAI`, `NCP-AIO`)
- 📂 **Personal notes optional** — Upload PDF, DOCX, TXT if you have them, or skip completely and prep from AI curriculum + mock exams
- ✨ **AI Discovery** — Generate questions from AI's exam knowledge (including `groq/compound` models with built-in web search)
- ⏱️ **Timed mock exams** — Custom question count, time limit, difficulty
- 🧭 **Question palette** — Jump between questions, track answered/unanswered
- 🔍 **Practice mode** — Instant feedback + explanations after each answer
- 📊 **Results & analytics** — Score history, topic breakdown, full answer review
- 💾 **Export/import** — Save your question bank as JSON and share it
- 🤖 **Groq + Gemini + OpenAI** — Switch providers and models any time in Settings

---

## 🗂 Project Files

| File | Purpose |
|------|---------|
| `index.html` | App structure, onboarding, curriculum/plan view, exam switcher & modals |
| `app.js` | AI client (Groq/Gemini/OpenAI), exam engine, profiles, curriculum & study plan logic |
| `style.css` | Full dark-mode design system, scrollable layout & dark-themed dropdowns |
| `data/claude-certifications.js` | Built-in Claude certifications pack (curricula, study notes, cheat sheets & 390 questions) |
| `server.py` | Optional local HTTP server with client error logging to `logs/examforge.log` |

---

## 🌐 Host for Free (GitHub Pages)
1. Fork this repo
2. Go to **Settings → Pages**
3. Source: **Deploy from branch** → `main` → `/ (root)` → Save
4. App is live at `https://YOUR_USERNAME.github.io/ExamForge` in ~60 seconds

---

## 🔒 Privacy
All data — questions, history, API key — lives in **your browser only** (`localStorage`). No account, no backend, no tracking.
