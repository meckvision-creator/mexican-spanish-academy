# -*- coding: utf-8 -*-
"""
Exports all Mexican Spanish Academy curriculum datasets into static JSON bundles
inside static/data/ so the full platform runs natively on Cloudflare Workers Static Assets
(and Netlify CDN) without requiring Python at runtime.
"""

import json
import os
import sys

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(BASE_DIR, "data")
OUT_DIR = os.path.join(BASE_DIR, "static", "data")
os.makedirs(OUT_DIR, exist_ok=True)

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
from realestate_listening_data import get_realestate_listening_bundle
from grammar_essentials_data import get_grammar_essentials_bundle
from everyday_life_data import get_everyday_life_bundle
from business_spanish_data import get_business_spanish_bundle
from fillers_fluency_data import get_fillers_fluency_bundle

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


def main() -> None:
    all_verbs = get_all_500_verbs()
    all_phrasals = get_all_phrasals()
    all_adjectives = get_all_adjectives()
    all_words, word_cats = get_all_1000_words()
    all_sentences, sentence_cats = get_all_5000_sentences()
    realestate = get_realestate_bundle()
    re_listening = get_realestate_listening_bundle()
    grammar_essentials = get_grammar_essentials_bundle()
    everyday_life = get_everyday_life_bundle()
    business_spanish = get_business_spanish_bundle()
    fillers_fluency = get_fillers_fluency_bundle()

    verb_chapters_meta = [
        {"num": ch["num"], "title_ar": ch["title_ar"], "title_es": ch["title_es"]}
        for ch in VERB_CHAPTERS
    ]

    bootstrap_payload = {
        "pronouns": [{"es": p[0], "ar": p[1], "num_ar": p[2]} for p in PRONOUN_ROWS],
        "verbs": all_verbs,
        "verb_chapters": verb_chapters_meta,
        "phrasals": all_phrasals,
        "adjectives": all_adjectives,
        "words": all_words,
        "word_categories": word_cats,
        "tenses": TENSES_LESSONS,
        "patterns": SENTENCE_PATTERNS,
        "sentence_categories": sentence_cats,
        "total_sentences": len(all_sentences),
        "realestate": realestate,
        "re_listening": re_listening,
        "grammar_essentials": grammar_essentials,
        "everyday_life": everyday_life,
        "business_spanish": business_spanish,
        "fillers_fluency": fillers_fluency,
        "neural_voices": NEURAL_VOICES,
    }

    boot_path = os.path.join(OUT_DIR, "bootstrap_static.json")
    sent_path = os.path.join(OUT_DIR, "sentences_5000.json")

    with open(boot_path, "w", encoding="utf-8") as f:
        json.dump(bootstrap_payload, f, ensure_ascii=False, separators=(",", ":"))

    with open(sent_path, "w", encoding="utf-8") as f:
        json.dump(all_sentences, f, ensure_ascii=False, separators=(",", ":"))

    print(
        f"Exported bootstrap_static.json ({os.path.getsize(boot_path):,} bytes) "
        f"and sentences_5000.json ({os.path.getsize(sent_path):,} bytes)!"
    )


if __name__ == "__main__":
    main()
