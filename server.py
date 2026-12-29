# -*- coding: utf-8 -*-
"""
Mexican Spanish Academy — Local Desktop Web Application Server
Runs on http://localhost:8765 using pure Python 3 standard library + SQLite persistence.
"""

import asyncio
import datetime
import hashlib
import json
import mimetypes
import os
import re
import sqlite3
import sys
import threading
import urllib.parse
import webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import edge_tts

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(BASE_DIR, "data")
STATIC_DIR = os.path.join(BASE_DIR, "static")
AUDIO_CACHE_DIR = os.path.join(BASE_DIR, "audio_cache")
DB_PATH = os.path.join(BASE_DIR, "progress.db")
os.makedirs(AUDIO_CACHE_DIR, exist_ok=True)

if DATA_DIR not in sys.path:
    sys.path.insert(0, DATA_DIR)

from conjugator import PRONOUN_ROWS
from verbs_data import CHAPTERS as VERB_CHAPTERS, get_all_500_verbs
from phrasals_data import get_all_phrasals
from adjectives_data import get_all_adjectives
from words_data import get_all_1000_words
from grammar_patterns_data import TENSES_LESSONS, SENTENCE_PATTERNS
from sentences_data import get_all_5000_sentences
from realestate_data import get_realestate_bundle
from grammar_essentials_data import get_grammar_essentials_bundle
from everyday_life_data import get_everyday_life_bundle
from business_spanish_data import get_business_spanish_bundle
from fillers_fluency_data import get_fillers_fluency_bundle
from realestate_listening_data import get_realestate_listening_bundle

print("Loading Mexican Spanish Academy datasets...")
ALL_VERBS = get_all_500_verbs()
ALL_PHRASALS = get_all_phrasals()
ALL_ADJECTIVES = get_all_adjectives()
ALL_WORDS, WORD_CATS = get_all_1000_words()
ALL_SENTENCES, SENTENCE_CATS = get_all_5000_sentences()
REALESTATE_DATA = get_realestate_bundle()
GRAMMAR_ESSENTIALS = get_grammar_essentials_bundle()
EVERYDAY_LIFE_DATA = get_everyday_life_bundle()
BUSINESS_SPANISH_DATA = get_business_spanish_bundle()
FILLERS_FLUENCY_DATA = get_fillers_fluency_bundle()
RE_LISTENING_DATA = get_realestate_listening_bundle()
print(
    f"Loaded: {len(ALL_VERBS)} verbs, {len(ALL_WORDS)} words, "
    f"{len(ALL_PHRASALS)} phrasals, {len(ALL_ADJECTIVES)} adjectives, "
    f"{len(TENSES_LESSONS)} tenses, {len(SENTENCE_PATTERNS)} patterns, "
    f"{len(ALL_SENTENCES)} sentences, "
    f"Real Estate ({len(REALESTATE_DATA['vocab'])} terms, {len(REALESTATE_DATA['questions'])} Qs, {len(REALESTATE_DATA['objections'])} objections, {RE_LISTENING_DATA['total_calls']} full calls), "
    f"Everyday ({len(EVERYDAY_LIFE_DATA['items'])} items), "
    f"Business ({len(BUSINESS_SPANISH_DATA['items'])} items), "
    f"Fillers ({len(FILLERS_FLUENCY_DATA['items'])} fillers)!"
)

DB_LOCK = threading.Lock()

# ---------------------------------------------------------------------------
# NEURAL SPANISH ANNOUNCER ENGINE (edge-tts + persistent disk cache)
# ---------------------------------------------------------------------------
NEURAL_VOICES = [
    {
        "id": "es-MX-JorgeNeural",
        "label": "🇲🇽 Jorge — مذيع مكسيكي طبيعي (Studio Male)",
        "gender": "Male",
        "locale": "es-MX",
    },
    {
        "id": "es-MX-DaliaNeural",
        "label": "🇲🇽 Dalia — مذيعة مكسيكية طبيعية (Studio Female)",
        "gender": "Female",
        "locale": "es-MX",
    },
    {
        "id": "es-US-AlonsoNeural",
        "label": "🇺🇸 Alonso — إسباني أمريكي (US Real Estate Male)",
        "gender": "Male",
        "locale": "es-US",
    },
    {
        "id": "es-US-PalomaNeural",
        "label": "🇺🇸 Paloma — إسباني أمريكي (US Real Estate Female)",
        "gender": "Female",
        "locale": "es-US",
    },
]
VALID_VOICE_IDS = {v["id"] for v in NEURAL_VOICES}
DEFAULT_VOICE_ID = "es-MX-JorgeNeural"

_TTS_LOOP = asyncio.new_event_loop()
_TTS_THREAD = threading.Thread(target=_TTS_LOOP.run_forever, daemon=True)
_TTS_THREAD.start()
_TTS_INFLIGHT_LOCKS: dict[str, threading.Lock] = {}
_TTS_DICT_LOCK = threading.Lock()

_KEEP_SPANISH_PARENS = [
    (re.compile(r"\(\s*de\s*\)", re.I), "de"),
    (re.compile(r"\(\s*con\s*\)", re.I), "con"),
    (re.compile(r"\(\s*a\s*\)", re.I), "a"),
    (re.compile(r"\(\s*en\s*\)", re.I), "en"),
    (re.compile(r"\s*\(\s*hay\s*\)", re.I), ", hay"),
    (re.compile(r"\s*\(\s*vestidor\s*\)", re.I), ", o vestidor"),
    (re.compile(r"\s*\(\s*tablaroca\s*\)", re.I), ", o tablaroca"),
    (re.compile(r"\s*\(\s*las tejas\s*\)", re.I), ", las tejas"),
    (re.compile(r"\s*\(\s*bóiler\s*\)", re.I), ", o bóiler"),
    (re.compile(r"\s*\(\s*habla español\s*\)", re.I), ", habla español"),
    (re.compile(r"\s*\(\s*fría\s*/\s*natural\s*\)", re.I), ", fría o natural"),
    (re.compile(r"\s*\(\s*con leche\s*/\s*negro\s*\)", re.I), ", con leche o negro"),
    (re.compile(r"\s*\(\s*conmigo\s*/\s*contigo\s*\)", re.I), ", conmigo, contigo"),
    (re.compile(r"\s*\(\s*a\s*\+\s*el\s*=\s*al\s*\)", re.I), ", al"),
    (re.compile(r"\s*\(\s*de\s*\+\s*el\s*=\s*del\s*\)", re.I), ", del"),
    (re.compile(r"\s*\(\s*del baño y la cocina\s*\)", re.I), " del baño y la cocina"),
    (re.compile(r"\s*\(\s*nueva\s*/\s*desgastada\s*/\s*manchada\s*\)", re.I), ", nueva, desgastada o manchada"),
    (re.compile(r"\s*\(\s*de granito o cuarzo\s*\)", re.I), " de granito o cuarzo"),
    (re.compile(r"\s*\(\s*dos unidades\s*\)", re.I), ", dos unidades"),
]


def prepare_spanish_tts_text(raw: str) -> str:
    """Clean and enrich Spanish text so the neural announcer speaks naturally without English acronym artifacts."""
    text = (raw or "").strip()
    if not text:
        return ""

    # Keep genuine Spanish parenthetical notes, then strip remaining parentheticals first
    for pat, repl in _KEEP_SPANISH_PARENS:
        text = pat.sub(repl, text)
    text = re.sub(r"\([^)]*\)", "", text)

    # Remove grammar formula placeholders and turn mid-sentence ellipses into natural announcer pauses
    text = re.sub(r"\+\s*inf\.?", "", text, flags=re.I)
    text = re.sub(r"\+\s*gerundio", "", text, flags=re.I)
    text = re.sub(r"\.{2,}\s*([?!])", r"\1", text)
    text = re.sub(r"^\.{2,}\s*", "", text)
    text = re.sub(r"\s*\.{2,}\s*$", ".", text)
    text = re.sub(r"([?!])\s*\.{2,}\s*", r"\1 ", text)
    text = re.sub(r"\s*\.{2,}\s*", ", ", text)

    # Pronounce $ amounts explicitly in US dollars rather than pesos
    text = re.sub(r"\$\s*(\d[\d,]*)", r"\1 dólares", text)

    # Convert visual arrows and bullets into clean sentence breaks
    text = text.replace("→", "/").replace("•", "/")

    # Turn slash alternatives ("el niño / la niña", "rentar / alquilar") into distinct announcer sentences
    if "/" in text:
        parts = [p.strip(" ,;.") for p in text.split("/") if p.strip(" ,;.")]
        formatted_parts = []
        for p in parts:
            if p and p[0].isalpha():
                p = p[0].upper() + p[1:]
            if p and p[-1] not in ".?!":
                p += "."
            formatted_parts.append(p)
        text = " ".join(formatted_parts)

    text = re.sub(r"\s+", " ", text).strip(" ,;")
    if not text:
        return ""

    # Capitalize start for full sentence prosody
    if text[0].isalpha():
        text = text[0].upper() + text[1:]
    elif len(text) > 1 and text[0] in "¿¡" and text[1].isalpha():
        text = text[0] + text[1].upper() + text[2:]

    # Ensure terminal punctuation so neural TTS applies natural falling/question cadence
    if text[-1] not in ".?!":
        if text.startswith("¿"):
            text += "?"
        elif text.startswith("¡"):
            text += "!"
        else:
            text += "."

    return text


async def _synthesize_edge_mp3(text: str, voice: str, rate_str: str) -> bytes:
    comm = edge_tts.Communicate(text, voice=voice, rate=rate_str)
    buf = bytearray()
    async for chunk in comm.stream():
        if chunk.get("type") == "audio":
            buf.extend(chunk["data"])
    return bytes(buf)


def get_or_create_tts_mp3(raw_text: str, voice: str, speed_mode: str) -> bytes:
    if voice not in VALID_VOICE_IDS:
        voice = DEFAULT_VOICE_ID
    rate_str = "-30%" if speed_mode == "slow" else "-4%"
    clean_text = prepare_spanish_tts_text(raw_text)
    if not clean_text:
        return b""

    cache_key = hashlib.sha1(f"v2|{voice}|{rate_str}|{clean_text}".encode("utf-8")).hexdigest()
    cache_path = os.path.join(AUDIO_CACHE_DIR, f"{cache_key}.mp3")

    if os.path.isfile(cache_path) and os.path.getsize(cache_path) > 200:
        with open(cache_path, "rb") as f:
            return f.read()

    with _TTS_DICT_LOCK:
        key_lock = _TTS_INFLIGHT_LOCKS.setdefault(cache_key, threading.Lock())

    with key_lock:
        if os.path.isfile(cache_path) and os.path.getsize(cache_path) > 200:
            with open(cache_path, "rb") as f:
                return f.read()

        fut = asyncio.run_coroutine_threadsafe(
            _synthesize_edge_mp3(clean_text, voice, rate_str), _TTS_LOOP
        )
        mp3_bytes = fut.result(timeout=15)
        if mp3_bytes:
            tmp_path = cache_path + ".tmp"
            with open(tmp_path, "wb") as f:
                f.write(mp3_bytes)
            os.replace(tmp_path, cache_path)
        return mp3_bytes


def init_db() -> None:
    with DB_LOCK:
        conn = sqlite3.connect(DB_PATH)
        cur = conn.cursor()
        cur.execute(
            """
            CREATE TABLE IF NOT EXISTS profile (
                id INTEGER PRIMARY KEY CHECK (id = 1),
                xp INTEGER NOT NULL DEFAULT 0,
                streak INTEGER NOT NULL DEFAULT 1,
                last_study_date TEXT NOT NULL DEFAULT '',
                current_day INTEGER NOT NULL DEFAULT 1
            )
            """
        )
        today = datetime.date.today().isoformat()
        cur.execute(
            "INSERT OR IGNORE INTO profile (id, xp, streak, last_study_date, current_day) VALUES (1, 0, 1, ?, 1)",
            (today,),
        )
        cur.execute(
            """
            CREATE TABLE IF NOT EXISTS mastered_items (
                item_type TEXT NOT NULL,
                item_id INTEGER NOT NULL,
                status TEXT NOT NULL DEFAULT 'learned',
                updated_at TEXT NOT NULL,
                PRIMARY KEY (item_type, item_id)
            )
            """
        )
        cur.execute(
            """
            CREATE TABLE IF NOT EXISTS unit_scores (
                section TEXT NOT NULL,
                unit_num INTEGER NOT NULL,
                best_score INTEGER NOT NULL,
                total_q INTEGER NOT NULL,
                attempts INTEGER NOT NULL DEFAULT 1,
                updated_at TEXT NOT NULL,
                PRIMARY KEY (section, unit_num)
            )
            """
        )
        cur.execute(
            """
            CREATE TABLE IF NOT EXISTS mistakes_bank (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                section TEXT NOT NULL,
                prompt_ar TEXT NOT NULL,
                target_es TEXT NOT NULL,
                hint TEXT NOT NULL DEFAULT '',
                wrong_count INTEGER NOT NULL DEFAULT 1,
                UNIQUE(section, prompt_ar, target_es)
            )
            """
        )
        cur.execute(
            """
            CREATE TABLE IF NOT EXISTS completed_days (
                day_num INTEGER PRIMARY KEY,
                completed_at TEXT NOT NULL
            )
            """
        )
        conn.commit()
        conn.close()


def _touch_streak_and_xp(cur: sqlite3.Cursor, add_xp: int) -> None:
    today = datetime.date.today()
    today_s = today.isoformat()
    cur.execute("SELECT xp, streak, last_study_date FROM profile WHERE id = 1")
    row = cur.fetchone()
    xp, streak, last_s = row if row else (0, 1, "")
    if last_s != today_s:
        try:
            last_d = datetime.date.fromisoformat(last_s)
            if (today - last_d).days == 1:
                streak += 1
            elif (today - last_d).days > 1:
                streak = 1
        except ValueError:
            streak = 1
    xp = max(0, xp + add_xp)
    cur.execute(
        "UPDATE profile SET xp = ?, streak = ?, last_study_date = ? WHERE id = 1",
        (xp, streak, today_s),
    )


def get_progress_state() -> dict:
    with DB_LOCK:
        conn = sqlite3.connect(DB_PATH)
        cur = conn.cursor()
        cur.execute("SELECT xp, streak, last_study_date, current_day FROM profile WHERE id = 1")
        xp, streak, last_date, current_day = cur.fetchone()

        cur.execute("SELECT item_type, item_id, status FROM mastered_items")
        mastered = {}
        for itype, iid, status in cur.fetchall():
            mastered.setdefault(itype, {})[str(iid)] = status

        cur.execute("SELECT section, unit_num, best_score, total_q, attempts FROM unit_scores")
        scores = {}
        for sec, unum, best, tot, att in cur.fetchall():
            scores.setdefault(sec, {})[str(unum)] = {
                "best": best,
                "total": tot,
                "attempts": att,
            }

        cur.execute("SELECT id, section, prompt_ar, target_es, hint, wrong_count FROM mistakes_bank ORDER BY wrong_count DESC, id DESC LIMIT 150")
        mistakes = [
            {
                "id": r[0],
                "section": r[1],
                "prompt_ar": r[2],
                "target_es": r[3],
                "hint": r[4],
                "wrong_count": r[5],
            }
            for r in cur.fetchall()
        ]

        cur.execute("SELECT day_num FROM completed_days ORDER BY day_num")
        completed_days = [r[0] for r in cur.fetchall()]
        conn.close()

    return {
        "profile": {
            "xp": xp,
            "streak": streak,
            "last_study_date": last_date,
            "current_day": current_day,
        },
        "mastered": mastered,
        "unit_scores": scores,
        "mistakes": mistakes,
        "completed_days": completed_days,
    }


class AcademyHandler(BaseHTTPRequestHandler):
    def log_message(self, fmt, *args):
        # Keep console clean
        pass

    def _send_json(self, payload: dict, status: int = 200) -> None:
        raw = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(raw)

    def _read_json_body(self) -> dict:
        length = int(self.headers.get("Content-Length", "0"))
        if length <= 0:
            return {}
        body = self.rfile.read(length).decode("utf-8")
        return json.loads(body)

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path
        qs = urllib.parse.parse_qs(parsed.query)

        if path == "/api/bootstrap":
            state = get_progress_state()
            verb_chapters_meta = [
                {"num": ch["num"], "title_ar": ch["title_ar"], "title_es": ch["title_es"]}
                for ch in VERB_CHAPTERS
            ]
            self._send_json(
                {
                    "pronouns": [
                        {"es": p[0], "ar": p[1], "num_ar": p[2]} for p in PRONOUN_ROWS
                    ],
                    "verbs": ALL_VERBS,
                    "verb_chapters": verb_chapters_meta,
                    "phrasals": ALL_PHRASALS,
                    "adjectives": ALL_ADJECTIVES,
                    "words": ALL_WORDS,
                    "word_categories": WORD_CATS,
                    "tenses": TENSES_LESSONS,
                    "patterns": SENTENCE_PATTERNS,
                    "sentence_categories": SENTENCE_CATS,
                    "total_sentences": len(ALL_SENTENCES),
                    "realestate": REALESTATE_DATA,
                    "re_listening": RE_LISTENING_DATA,
                    "grammar_essentials": GRAMMAR_ESSENTIALS,
                    "everyday_life": EVERYDAY_LIFE_DATA,
                    "business_spanish": BUSINESS_SPANISH_DATA,
                    "fillers_fluency": FILLERS_FLUENCY_DATA,
                    "neural_voices": NEURAL_VOICES,
                    "state": state,
                }
            )
            return

        if path == "/api/progress":
            self._send_json(get_progress_state())
            return

        if path == "/api/tts":
            raw_text = (qs.get("text", [""])[0] or "").strip()
            voice = (qs.get("voice", [DEFAULT_VOICE_ID])[0] or DEFAULT_VOICE_ID).strip()
            speed = (qs.get("speed", ["normal"])[0] or "normal").strip()
            if not raw_text:
                self.send_error(400, "Missing text")
                return
            try:
                mp3_data = get_or_create_tts_mp3(raw_text, voice, speed)
            except Exception as exc:
                self._send_json({"error": str(exc)}, status=502)
                return
            if not mp3_data:
                self.send_error(400, "Empty speech text")
                return
            self.send_response(200)
            self.send_header("Content-Type", "audio/mpeg")
            self.send_header("Content-Length", str(len(mp3_data)))
            self.send_header("Cache-Control", "public, max-age=604800")
            self.end_headers()
            self.wfile.write(mp3_data)
            return

        if path == "/api/sentences":
            cat = int(qs.get("cat", ["0"])[0] or 0)
            unit = int(qs.get("unit", ["0"])[0] or 0)
            q = (qs.get("q", [""])[0] or "").strip().lower()
            page = max(1, int(qs.get("page", ["1"])[0] or 1))
            per_page = min(100, max(10, int(qs.get("per_page", ["20"])[0] or 20)))

            filtered = ALL_SENTENCES
            if unit > 0:
                filtered = [s for s in filtered if s["unit"] == unit]
            elif cat > 0:
                filtered = [s for s in filtered if s["cat_num"] == cat]

            if q:
                filtered = [
                    s for s in filtered if q in s["es"].lower() or q in s["ar"].lower()
                ]

            total = len(filtered)
            start = (page - 1) * per_page
            items = filtered[start : start + per_page]
            self._send_json(
                {
                    "items": items,
                    "total": total,
                    "page": page,
                    "per_page": per_page,
                }
            )
            return

        # Serve static files
        if path == "/" or path == "":
            rel_path = "index.html"
        else:
            rel_path = path.lstrip("/")

        safe_path = os.path.normpath(os.path.join(STATIC_DIR, rel_path))
        if not safe_path.startswith(os.path.normpath(STATIC_DIR)) or not os.path.isfile(safe_path):
            self.send_error(404, "Not Found")
            return

        ctype, _ = mimetypes.guess_type(safe_path)
        if not ctype:
            ctype = "application/octet-stream"
        if ctype.startswith("text/") or ctype in ("application/javascript", "application/json"):
            ctype += "; charset=utf-8"

        with open(safe_path, "rb") as f:
            data = f.read()

        self.send_response(200)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-cache")
        self.end_headers()
        self.wfile.write(data)

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path
        data = self._read_json_body()
        now_s = datetime.datetime.now().isoformat(timespec="seconds")

        if path == "/api/progress/item":
            itype = str(data.get("item_type", ""))
            iid = int(data.get("item_id", 0))
            status = str(data.get("status", "learned"))  # 'learned', 'review', or 'none'
            with DB_LOCK:
                conn = sqlite3.connect(DB_PATH)
                cur = conn.cursor()
                cur.execute(
                    "SELECT status FROM mastered_items WHERE item_type = ? AND item_id = ?",
                    (itype, iid),
                )
                prev = cur.fetchone()
                if status == "none":
                    cur.execute(
                        "DELETE FROM mastered_items WHERE item_type = ? AND item_id = ?",
                        (itype, iid),
                    )
                else:
                    cur.execute(
                        """
                        INSERT INTO mastered_items (item_type, item_id, status, updated_at)
                        VALUES (?, ?, ?, ?)
                        ON CONFLICT(item_type, item_id) DO UPDATE SET status = excluded.status, updated_at = excluded.updated_at
                        """,
                        (itype, iid, status, now_s),
                    )
                    if not prev and status == "learned":
                        _touch_streak_and_xp(cur, 5)
                conn.commit()
                conn.close()
            self._send_json(get_progress_state())
            return

        if path == "/api/progress/quiz":
            section = str(data.get("section", "verbs"))
            unit_num = int(data.get("unit_num", 1))
            score = int(data.get("score", 0))
            total_q = max(1, int(data.get("total_q", 1)))
            mistakes = data.get("mistakes", [])

            xp_gain = score * 10 + (25 if score >= int(total_q * 0.7) else 10)
            with DB_LOCK:
                conn = sqlite3.connect(DB_PATH)
                cur = conn.cursor()
                cur.execute(
                    "SELECT best_score, attempts FROM unit_scores WHERE section = ? AND unit_num = ?",
                    (section, unit_num),
                )
                row = cur.fetchone()
                if row:
                    best = max(row[0], score)
                    attempts = row[1] + 1
                    cur.execute(
                        "UPDATE unit_scores SET best_score = ?, total_q = ?, attempts = ?, updated_at = ? WHERE section = ? AND unit_num = ?",
                        (best, total_q, attempts, now_s, section, unit_num),
                    )
                else:
                    cur.execute(
                        "INSERT INTO unit_scores (section, unit_num, best_score, total_q, attempts, updated_at) VALUES (?, ?, ?, ?, 1, ?)",
                        (section, unit_num, score, total_q, now_s),
                    )

                for m in mistakes:
                    p_ar = str(m.get("prompt_ar", "")).strip()
                    t_es = str(m.get("target_es", "")).strip()
                    hint = str(m.get("hint", "")).strip()
                    if p_ar and t_es:
                        cur.execute(
                            """
                            INSERT INTO mistakes_bank (section, prompt_ar, target_es, hint, wrong_count)
                            VALUES (?, ?, ?, ?, 1)
                            ON CONFLICT(section, prompt_ar, target_es)
                            DO UPDATE SET wrong_count = wrong_count + 1, hint = excluded.hint
                            """,
                            (section, p_ar, t_es, hint),
                        )

                _touch_streak_and_xp(cur, xp_gain)
                conn.commit()
                conn.close()
            self._send_json({"xp_gained": xp_gain, "state": get_progress_state()})
            return

        if path == "/api/progress/mistake/resolve":
            mid = int(data.get("id", 0))
            with DB_LOCK:
                conn = sqlite3.connect(DB_PATH)
                cur = conn.cursor()
                cur.execute("DELETE FROM mistakes_bank WHERE id = ?", (mid,))
                _touch_streak_and_xp(cur, 10)
                conn.commit()
                conn.close()
            self._send_json(get_progress_state())
            return

        if path == "/api/progress/day":
            day_num = max(1, min(30, int(data.get("day_num", 1))))
            completed = bool(data.get("completed", True))
            with DB_LOCK:
                conn = sqlite3.connect(DB_PATH)
                cur = conn.cursor()
                if completed:
                    cur.execute(
                        "INSERT OR IGNORE INTO completed_days (day_num, completed_at) VALUES (?, ?)",
                        (day_num, now_s),
                    )
                    next_day = min(30, day_num + 1)
                    cur.execute("UPDATE profile SET current_day = ? WHERE id = 1", (next_day,))
                    _touch_streak_and_xp(cur, 50)
                else:
                    cur.execute("DELETE FROM completed_days WHERE day_num = ?", (day_num,))
                conn.commit()
                conn.close()
            self._send_json(get_progress_state())
            return

        self.send_error(404, "Unknown endpoint")


def run_server(port: int = 8765, open_browser: bool = False) -> None:
    init_db()
    server = None
    chosen_port = port
    for candidate in range(port, port + 15):
        try:
            server = ThreadingHTTPServer(("127.0.0.1", candidate), AcademyHandler)
            chosen_port = candidate
            break
        except OSError:
            continue
    if server is None:
        raise RuntimeError("Could not bind local server port!")

    url = f"http://localhost:{chosen_port}"
    print("=" * 64)
    print(f"  MEXICAN SPANISH ACADEMY RUNNING AT: {url}")
    print("  Keep this window open while studying. Press Ctrl+C to stop.")
    print("=" * 64)

    if open_browser:
        threading.Timer(0.6, lambda: webbrowser.open(url)).start()

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down server...")
        server.server_close()


if __name__ == "__main__":
    should_open = "--no-browser" not in sys.argv
    custom_port = 8765
    for arg in sys.argv[1:]:
        if arg.startswith("--port="):
            custom_port = int(arg.split("=", 1)[1])
    run_server(port=custom_port, open_browser=should_open)
