# ExamForge 🎓 `v2.0`
**AI-powered exam prep & study companion — curriculum blueprints, curated video classes, personalized study plans, quick trivia, and mock exams.**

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
| 1️⃣ Connect AI | Pick **Groq**, **Google Gemini**, or **OpenAI** (switch anytime in Settings) and paste your API key |
| 2️⃣ Choose Exam | Select from **Anthropic Claude, Databricks, AWS, GCP, Azure, NVIDIA, GitHub, SnowPro, dbt, CKA** (43 presets below) or enter any custom exam |
| 3️⃣ Study Material | **Optional** — upload `.txt`/`.md`/`.pdf`/`.docx` notes or skip (Claude tracks preload built-in notes & questions; other exams use AI) |
| 4️⃣ Exam Config | Set questions per session, time limit, difficulty |

**Get an API key (use any supported provider):**
- **Groq** → [console.groq.com/keys](https://console.groq.com/keys)
- **Google Gemini** → [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)
- **OpenAI** → [platform.openai.com/api-keys](https://platform.openai.com/api-keys)

> Your API key is stored only in your browser's `localStorage` and sent directly from your browser to the selected AI provider.

---

## ✨ Features

- 🎯 **Multi-exam profiles & switcher** — Switch between exams anytime from the sidebar (`⇄`) via dropdown, presets, or custom exam; each profile keeps its own questions, curriculum, study plan, notes, and history in `localStorage`
- 📋 **Exam curriculum (with daily freshness check)** — All **43 built-in exam presets** load a bundled curriculum automatically (no manual upload or API call needed); when an API key is configured, ExamForge automatically checks once every 24 hours whether your active curriculum is still the latest version, and you can also upload (`.txt`/`.md`/`.pdf`/`.docx`) or paste your own
- 🧩 **Question pattern / style control** — Uses the exam's question pattern (scenario-based, theoretical/conceptual, case-study, or code/SQL/CLI) or lets you override it in AI Discovery and the Generate modal
- 📅 **Dedicated Study Plan & Video Classes tab** — Separate sidebar tab (`📅 Study Plan`) with **Build Your Study Schedule** at the top (day-by-day AI roadmap, task checkboxes, and a 5-question **Quick Trivia** check on completion), followed by **Curated Video Classes & Lessons** grouped by curriculum section with inline YouTube streaming
- 🧠 **Bundled Claude Certifications pack** — Includes 5 Claude tracks (`CCAO-F`, `CCDV-F`, `CCDV-P`, `CCAR-F`, `CCAR-P`) with 390 questions, domain blueprints, study notes, and cheat sheets from `CLAUDE-CERTIFICATIONS` in `data/claude-certifications.js` (no manual import needed)
- 📂 **Personal notes optional** — Upload `.txt`, `.md`, `.pdf`, or `.docx` notes if you have them, or skip completely
- ✨ **AI Discovery** — Generate MCQ questions via your selected provider (**Groq**, **Google Gemini**, or **OpenAI**)
- ⏱️ **Timed mock exams** — Custom question count, time limit, difficulty
- 🧭 **Question palette** — Jump between questions, track answered/unanswered
- 🔍 **Practice mode** — Instant feedback + explanations after each answer
- 📊 **Results & analytics** — Score history, topic breakdown, full answer review
- 💾 **Export/import** — Save your question bank as JSON and share it
- 🎨 **Refreshed v2.0 UI (Dark & Light Mode)** — Cyan/emerald ExamForge v2.0 design system with 1-click Dark & Light Mode switching from the sidebar, Profile, Settings, or Sign-Up screen
- 👤 **Sign Up, Sign In & Profile section** — Create a local browser account (email + SHA-256 hashed password) or continue as Guest on GitHub Pages, with an editable Profile page (name, target role, bio, study stats, password update, and sign out)
- 🤖 **Groq + Gemini + OpenAI** — Switch providers and models any time in Settings

---

## 🎯 Built-in Exam Presets (Matches UI)

- **☁️ Google Cloud:** Professional Cloud Architect, Associate Cloud Engineer, Professional Data Engineer, Professional Machine Learning Engineer, Professional Security Engineer, Professional DevOps Engineer, Professional Network Engineer, Google Workspace Administrator, Generative AI Leader
- **🌩️ AWS:** Solutions Architect Associate (`SAA-C03`), Developer Associate (`DVA-C02`), SysOps Administrator Associate, Solutions Architect Professional, Cloud Practitioner (`CLF-C02`), AI Practitioner (`AIF-C01`), Machine Learning Engineer Associate (`MLA-C02`), Generative AI Developer Professional (`AIP-C01`), AI Business Strategist (`AIB-C01`)
- **🤖 Anthropic / Claude** *(bundled curricula, study notes, cheat sheets & 390 questions)*: Claude Certified Associate – Foundations (`CCAO-F`), Claude Certified Developer – Foundations (`CCDV-F`), Claude Certified Developer – Professional (`CCDV-P`), Claude Certified Architect – Foundations (`CCAR-F`), Claude Certified Architect – Professional (`CCAR-P`)
- **🧱 Databricks:** Generative AI Engineer Associate, Context Engineer Associate, Data Engineer Associate, Data Engineer Professional, Machine Learning Associate, Machine Learning Professional
- **🔷 Microsoft Azure & GitHub:** Azure Fundamentals (`AZ-900`), Azure Administrator (`AZ-104`), Azure AI Fundamentals (`AI-901`), Azure AI Apps and Agents Developer Associate (`AI-103`), Azure AI Cloud Developer Associate (`AI-200`), Azure MLOps / GenAIOps Solution Expert (`AI-300`), GitHub Agentic AI Developer (`GH-600`)
- **🧠 NVIDIA:** NVIDIA-Certified Associate: Generative AI LLMs (`NCA-GENL`), NVIDIA-Certified Professional: Generative AI LLMs (`NCP-GENL` — *bundled 10-domain curriculum*), NVIDIA-Certified Professional: AI Infrastructure & Operations (`NCP-AIO`)
- **❄️ Snowflake / Data & Other:** Snowflake SnowPro Core, Snowflake SnowPro Advanced Data Engineer, dbt Certified Analytics Engineer, Certified Kubernetes Administrator (`CKA`) — plus any custom exam you type in

---

## 🗂 Project Files

| File | Purpose |
|------|---------|
| `index.html` | App structure, onboarding, curriculum/plan view, exam switcher & modals |
| `app.js` | AI client (Groq/Gemini/OpenAI), exam engine, profiles, curriculum & study plan logic |
| `style.css` | Full dark-mode design system, scrollable layout & dark-themed dropdowns |
| `data/claude-certifications.js` | Built-in Claude certifications pack (curricula, study notes, cheat sheets & 390 questions) |
| `data/builtin-curricula.js` | Built-in curricula & curated videos pack for all non-Claude preset exams (GCP, AWS, Databricks, Azure, GitHub, NVIDIA, Snowflake, dbt, CKA) |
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
