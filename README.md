# Mexican & U.S. Real Estate Spanish Academy 🇲🇽🏠

Interactive Duolingo & Busuu-style Spanish fluency and U.S. Real Estate Cold Calling training platform (with Arabic explanations and 4 studio neural Spanish announcer voices).

## 🌐 Live Cloud Deployment (Cloudflare Workers)
- **Live Application:** https://mexican-spanish-academy.meckvision.workers.dev
- **Top 500 Mexican Spanish Verbs (137-Page PDF):** https://mexican-spanish-academy.meckvision.workers.dev/Top_500_Mexican_Spanish_Verbs.pdf

## 📚 15-Stage Fluency Roadmap
1. **Sentence & Grammar Essentials:** Demonstratives (`este/esta/esto`), Colors, Days/Months/Years/Clock Time, Possessives, `tu/tú/te/ti` & Object Pronouns, `SER vs ESTAR`, Prepositions & Spatial Directions, Connectors.
2. **Top 6 Spanish Tenses:** Full Arabic explanations, endings, real examples, and quizzes (`Presente`, `Presente Continuo`, `Pretérito`, `Futuro`, `Pretérito Perfecto`, `Pluscuamperfecto`).
3. **Top 500 Mexican Spanish Verbs:** Conjugated across all pronouns in 4 tenses + 25 unit exams + downloadable 137-page PDF.
4. **Everyday Human Words & Expressions:** 250 items across 14 daily-life categories + 7-Day Fast-Track.
5. **Top 1,000 Spanish Words:** 20 categories / 50 units.
6. **100 Adjectives & Opposites:** Masculine/feminine forms and antonym pairs.
7. **100 Mexican Phrasal Verbs:** High-frequency verbal idioms.
8. **15 Lingo Conversation Patterns:** Plug-and-play sentence templates.
9. **Fluency Bridges & Filler Words:** 38 natural Spanish fillers + 8 thinking chains.
10. **5,000 Daily Spanish Sentences:** Searchable, categorized sentence bank with word-bank builders.
11. **Business & Corporate Spanish:** 73 workplace/HR/CRM terms + 10 copyable email/SMS templates.
12. **U.S. Real Estate Cold Calling Hub:** 45 qualification questions (each with 3 homeowner replies), 39 seller objections (each with 3 rebuttals), 217 U.S. real estate & interior house condition terms, 40 formal `Usted` verbs, and a 17-turn live acquisition script.
13. **Real Estate Cold Call Listening Lab:** 10 realistic two-voice Cold Caller ↔ Homeowner Spanish calls (123 turns), Blind Ear-Training mode, CRM Lead Intake notes, and 30 audio comprehension questions.
14. **Smart Mistakes Bank & Custom Exam Builder.**
15. **30-Day Comprehensive Interactive Final Exam:** 6 interactive question types (Multiple Choice, Handwritten Typing, Fill-in-the-Blank Cloze, 2-Column Matching, Word-Bank Sentence Builder, Audio Listening) with spaced repetition.

## 🛠️ Tech Architecture
- **Cloudflare Workers + Static Assets:** [cloudflare.config.ts](./cloudflare.config.ts) and [src/worker.mjs](./src/worker.mjs) serve static curriculum bundles ([static/data/bootstrap_static.json](./static/data/bootstrap_static.json) and [static/data/sentences_5000.json](./static/data/sentences_5000.json)) at the edge while synthesizing studio neural Spanish audio (`es-MX-JorgeNeural`, `es-MX-DaliaNeural`, `es-US-AlonsoNeural`, `es-US-PalomaNeural`) at `/api/tts`.
- **Progress Persistence:** Automatically persists XP, daily streaks, mastered items, quiz scores, mistakes bank, and 30-day exam completion in browser `localStorage` when hosted in the cloud (with optional offline Python + SQLite fallback via `server.py`).
