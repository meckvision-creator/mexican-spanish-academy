# -*- coding: utf-8 -*-
"""
Sentence Building Essentials Module (أساسيات تكوين الجمل الصحيحة من الألف للياء)
Covers:
  1. Demonstratives (أسماء الإشارة: هذا، هذه، هؤلاء — للقريب والمتوسط والبعيد، مذكر ومؤنث ومفرد وجمع ومحايد)
  2. Possessives (صفات وضمائر الملكية: بتاعي، بتاعك، بتاعه، بتاعتها، بتاعنا، بتاعتهم — قبل الاسم وبعده + العائلة)
  3. SER vs ESTAR (الفرق الكامل بين فعلين الكينونة Ser و Estar + كل الحالات + الصفات متغيرة المعنى)
  4. Prepositions & Spatial Words (حروف الجر to/from/on/in/por/para + الاتجاهات والمكان: فوق، تحت، جنب، قدام، ورا، هنا، هناك)
  5. Articles, Connectors & Sentence Formula (أدوات التعريف والتنكير + أدوات ربط الكلام + معادلة بناء الجملة الصحيحة)
"""

from typing import Dict, List

# ---------------------------------------------------------------------------
# 1. DEMONSTRATIVES (أسماء الإشارة في الإسبانية)
# ---------------------------------------------------------------------------
DEMONSTRATIVES_DATA: Dict = {
    "intro_ar": (
        "في اللغة الإسبانية، أسماء الإشارة تتغير حسب شيئين: **(1) جنس وعدد الكلمة** (مذكر مفرد، مؤنث مفرد، مذكر جمع، مؤنث جمع)، "
        "و **(2) المسافة** (قريب مني هنا `aquí`، قريب منك أنت هناك `ahí`، أو بعيد عننا إحنا الاثنين `allá`). "
        "كما توجد صيغة محايدة (`esto, eso, aquello`) نستخدمها عندما نشير لشيء غير محدد أو فكرة عامة (مثل: ما هذا؟ `¿Qué es esto?`)."
    ),
    "distance_groups": [
        {
            "distance_key": "near",
            "title_ar": "1. للقريب من المتكلم — مع (aquí = هنا)",
            "title_es": "Cerca de mí (aquí)",
            "rule_ar": "استخدمها لأي شيء قريب من يدك أو في المكان الذي تقف فيه الآن (هذا / هذه / هؤلاء).",
            "forms": [
                {"gender_ar": "مذكر مفرد (هذا)", "es": "este", "example_es": "Este celular es muy rápido.", "example_ar": "هذا الموبايل سريع جداً."},
                {"gender_ar": "مؤنث مفرد (هذه)", "es": "esta", "example_es": "Esta casa tiene tres recámaras.", "example_ar": "هذا البيت (مؤنث بالإسبانية) فيه 3 غرف نوم."},
                {"gender_ar": "مذكر جمع (هذان / هؤلاء)", "es": "estos", "example_es": "Estos libros están sobre mi escritorio.", "example_ar": "هذه الكتب موجودة على مكتبي."},
                {"gender_ar": "مؤنث جمع (هاتان / هؤلاء)", "es": "estas", "example_es": "Estas sillas son muy cómodas.", "example_ar": "هذه الكراسي مريحة جداً."},
                {"gender_ar": "محايد لفكرة أو شيء غير محدد", "es": "esto", "example_es": "¿Qué es esto que está aquí?", "example_ar": "ما هذا الشيء الموجود هنا؟"},
            ],
        },
        {
            "distance_key": "medium",
            "title_ar": "2. للمتوسط / القريب من المخاطب — مع (ahí = هناك جنبك)",
            "title_es": "Cerca de ti (ahí)",
            "rule_ar": "استخدمها لشيء قريب من الشخص الذي تكلمه أو سبق ذكره في الحديث (ذلك / تلك / أولئك) — وهي الأكثر استخداماً في المكسيك!",
            "forms": [
                {"gender_ar": "مذكر مفرد (ذلك)", "es": "ese", "example_es": "Pásame ese bolígrafo que está ahí.", "example_ar": "ناولني ذلك القلم الذي بجانبك هناك."},
                {"gender_ar": "مؤنث مفرد (تلك)", "es": "esa", "example_es": "Esa pantalla se ve muy clara.", "example_ar": "تلك الشاشة تبدو واضحة جداً."},
                {"gender_ar": "مذكر جمع (أولئك للمذكر)", "es": "esos", "example_es": "Esos carros están mal estacionados.", "example_ar": "تلك السيارات مركونة بشكل خاطئ."},
                {"gender_ar": "مؤنث جمع (أولئك للمؤنث)", "es": "esas", "example_es": "Esas ventanas están abiertas.", "example_ar": "تلك الشبابيك مفتوحة."},
                {"gender_ar": "محايد لفكرة أو كلام سابق", "es": "eso", "example_es": "¡Eso tiene todo el sentido!", "example_ar": "ذلك الكلام منطقي تماماً!"},
            ],
        },
        {
            "distance_key": "far",
            "title_ar": "3. للبعيد عن المتكلم والمخاطب — مع (allá / allí = هناك بعيد)",
            "title_es": "Lejos de los dos (allá)",
            "rule_ar": "استخدمها لشيء بعيد في آخر الشارع أو في زمن بعيد (ذاك البعيد / تلك البعيدة).",
            "forms": [
                {"gender_ar": "مذكر مفرد بعيد (ذاك)", "es": "aquel", "example_es": "Aquel edificio de allá es el hospital.", "example_ar": "ذاك المبنى البعيد هناك هو المستشفى."},
                {"gender_ar": "مؤنث مفرد بعيد (تلك)", "es": "aquella", "example_es": "Aquella tienda en la esquina abre temprano.", "example_ar": "تلك البقالة البعيدة على الناصية تفتح مبكراً."},
                {"gender_ar": "مذكر جمع بعيد", "es": "aquellos", "example_es": "Aquellos años fueron muy buenos.", "example_ar": "تلك السنوات البعيدة كانت جميلة جداً."},
                {"gender_ar": "مؤنث جمع بعيد", "es": "aquellas", "example_es": "Aquellas casas de allá están en venta.", "example_ar": "تلك البيوت البعيدة هناك معروضة للبيع."},
                {"gender_ar": "محايد بعيد", "es": "aquello", "example_es": "¿Qué es aquello que se ve a lo lejos?", "example_ar": "ما ذاك الشيء الذي يظهر من بعيد؟"},
            ],
        },
    ],
    "golden_tips_ar": [
        "احفظ الثلاثي السحري للمسافات: **aquí → este** (هنا) | **ahí → ese** (جنبك) | **allá → aquel** (بعيد).",
        "لاحظ مذكر الجمع لـ `este` هو **`estos`** (وليس estes!)، ولـ `ese` هو **`esos`** (وليس eses!).",
        "لا نجمع أبداً الصيغ المحايدة `esto / eso / aquello` ولا يأتي بعدها اسم؛ نقول `¿Qué es esto?` وعندما نعرف الاسم نقول `Este es mi teléfono`.",
    ],
    "gender_guide": [
        {
            "type_ar": "1. متى تختار المذكر (este / ese / aquel)؟",
            "rule_ar": "مع الأسماء المنتهية بـ **-o** (`este carro`, `este libro`)، وأيام الأسبوع والشهور والسنين (`este lunes`, `este mes`, `este año`)، ومع كلمات شهيرة تنتهي بـ -a لكنها **مذكرة** في الإسبانية!",
            "examples": [
                {"es": "este día / este problema / este sistema", "ar": "هذا اليوم / هذه المشكلة / هذا النظام (انتبه: مذكرة رغم انتهائها بـ a!)"},
                {"es": "este sofá / este mapa / este idioma", "ar": "هذه الكنبة / هذه الخريطة / هذه اللغة (كلها مذكرة!)"},
                {"es": "este color / este reloj / este garaje", "ar": "هذا اللون / هذه الساعة / هذا الجراج"},
            ],
        },
        {
            "type_ar": "2. متى تختار المؤنث (esta / esa / aquella)؟",
            "rule_ar": "مع الأسماء المنتهية بـ **-a** (`esta casa`, `esta mesa`, `esta semana`)، والكلمات المنتهية بـ **-ción / -sión** أو **-dad**، ومع كلمات شهيرة تنتهي بـ -o لكنها **مؤنثة**!",
            "examples": [
                {"es": "esta mano / esta foto / esta moto", "ar": "هذه اليد / هذه الصورة / هذا الموتوسيكل (مؤنثة رغم انتهائها بـ o!)"},
                {"es": "esta aplicación / esta decisión / esta propiedad", "ar": "هذا الأبليكيشن / هذا القرار / هذا العقار (مؤنثة دائما لانتهائها بـ ción و dad!)"},
                {"es": "esta calle / esta noche / esta llave", "ar": "هذا الشارع / هذه الليلة / هذا المفتاح (كلمات مؤنثة شهيرة جداً)"},
            ],
        },
        {
            "type_ar": "3. متى تختار المحايد (esto / eso / aquello)؟",
            "rule_ar": "عندما تشير لشيء **بدون ذكر اسمه بعد الكلمة** (تسأل عنه لأول مرة أو تشير لموقف/كلام عام). ممنوع وضع اسم بعد `esto`!",
            "examples": [
                {"es": "¿Qué es esto? — Esto es un cargador.", "ar": "إيه ده؟ — ده شاحن. (لما حطينا اسم الشاحن بعده أو أشرنا ليه كاسم مذكر نقول Este cargador)"},
                {"es": "Esto es muy importante para mí.", "ar": "الموضوع ده مهم جداً بالنسبة لي."},
                {"es": "¿Cuánto cuesta esto?", "ar": "الحاجة دي بتكلف كام؟"},
            ],
        },
    ],
    "pointing_time_examples": [
        {"es": "esta mañana / esta tarde / esta noche", "ar": "هذا الصباح / هذا العصر / هذه الليلة (كلها مؤنثة مع esta)"},
        {"es": "este lunes / este viernes / este domingo", "ar": "هذا الاثنين / هذه الجمعة / هذا الأحد (أيام الأسبوع كلها مذكرة مع este!)"},
        {"es": "este fin de semana", "ar": "عطلة نهاية هذا الأسبوع (هذا الويك إند — مذكر)"},
        {"es": "esta semana", "ar": "هذا الأسبوع (semana مؤنثة فتأخذ esta!)"},
        {"es": "este mes / estos meses", "ar": "هذا الشهر / هذه الشهور (mes مذكر فيأخذ este!)"},
        {"es": "este año / aquellos años", "ar": "هذه السنة / تلك السنين البعيدة (año مذكر فيأخذ este!)"},
    ],
    "quiz": [
        {"q": "كيف تقول: «هذا المكتب» (قريب مني — escritorio مذكر مفرد)؟", "answer": "este escritorio", "options": ["este escritorio", "esta escritorio", "estos escritorio", "esto escritorio"]},
        {"q": "كيف تقول: «هذه الشاشة» (قريبة مني — pantalla مؤنث مفرد)؟", "answer": "esta pantalla", "options": ["esta pantalla", "este pantalla", "estas pantalla", "esa pantallas"]},
        {"q": "ما جمع «este libro» (هذا الكتاب ← هذه الكتب)؟", "answer": "estos libros", "options": ["estos libros", "estes libros", "estas libros", "esto libros"]},
        {"q": "كيف تقول: «تلك الكراسي» (بجانب المخاطب — sillas مؤنث جمع)؟", "answer": "esas sillas", "options": ["esas sillas", "esos sillas", "esa sillas", "eses sillas"]},
        {"q": "كيف تقول: «ذاك المستشفى البعيد هناك (allá)» (hospital مذكر مفرد)؟", "answer": "aquel hospital", "options": ["aquel hospital", "aquella hospital", "este hospital", "aquello hospital"]},
        {"q": "أي صيغة تستخدم لسؤال «ما هذا؟» عن شيء غير معروف الجنس بعد؟", "answer": "¿Qué es esto?", "options": ["¿Qué es esto?", "¿Qué es este?", "¿Qué es esta?", "¿Qué es estos?"]},
        {"q": "انتبه للكلمات الخادعة! كيف تقول: «هذه اليد» (mano مؤنثة) و«هذه المشكلة» (problema مذكر)؟", "answer": "esta mano / este problema", "options": ["esta mano / este problema", "este mano / esta problema", "esto mano / esto problema", "estos mano / estas problema"]},
        {"q": "كيف تشير إلى الوقت وتقول: «هذا الأسبوع» و«هذا الشهر» و«هذه السنة»؟", "answer": "esta semana / este mes / este año", "options": ["esta semana / este mes / este año", "este semana / esta mes / esta año", "esto semana / esto mes / esto año", "estas semana / estos mes / estos año"]},
        {"q": "كيف تقول: «هذا اليوم» و«هذه الليلة»؟", "answer": "este día / esta noche", "options": ["este día / esta noche", "esta día / este noche", "esto día / esto noche", "estos día / estas noche"]},
        {"q": "اختر اسم الإشارة الصحيح: «___ casas de allá son nuevas» (تلك البيوت البعيدة):", "answer": "Aquellas", "options": ["Aquellas", "Aquellos", "Estas", "Ese"]},
        {"q": "كيف تقول: «ذلك الكلام منطقي!» باستخدام الصيغة المحايدة؟", "answer": "¡Eso tiene sentido!", "options": ["¡Eso tiene sentido!", "¡Ese tiene sentido!", "¡Esa tiene sentido!", "¡Esos tiene sentido!"]},
        {"q": "ما جمع «ese carro» (تلك السيارة ← تلك السيارات)؟", "answer": "esos carros", "options": ["esos carros", "eses carros", "esas carros", "estos carro"]},
    ],
}

# ---------------------------------------------------------------------------
# 2. POSSESSIVES (صفات وضمائر الملكية الكاملة)
# ---------------------------------------------------------------------------
POSSESSIVES_DATA: Dict = {
    "intro_ar": (
        "في الإسبانية يوجد نوعان للملكية يجب أن تتقنهما معاً:\n"
        "1) **صفات الملكية قبل الاسم** (مثل: `mi hermano` أخويا، `su hermana` أخته/أختها، `nuestra casa` بيتنا) — تتبع **الشيء المملوك** في الإفراد والجمع (ومع `nuestro` تتبعه في التذكير والتأنيث أيضاً!).\n"
        "2) **ضمائر الملكية بعد الاسم أو وحدها** (بمعنى: **بتاعي / بتاعتي / بتاعته / بتاعتها / بتاعتنا / بتاعتهم** — مثل: `Este celular es mío` الموبايل ده بتاعي، `La casa es nuestra` البيت ده بتاعنا)."
    ),
    "before_noun_table": [
        {"owner_ar": "أنا (بتاعي / بتوعي)", "sing": "mi", "plur": "mis", "ex_es": "Mi hermano trabaja aquí y mis hermanas estudian.", "ex_ar": "أخويا بيشتغل هنا وأخواتي البنات بيدرسوا."},
        {"owner_ar": "أنتَ / أنتِ (بتاعك / بتوعك)", "sing": "tu", "plur": "tus", "ex_es": "¿Dónde está tu carro y dónde están tus llaves?", "ex_ar": "فين عربيتك وفين مفاتيحك؟"},
        {"owner_ar": "هو (بتاعه) / هي (بتاعتها) / حضرتك (بتاع حضرتك)", "sing": "su", "plur": "sus", "ex_es": "Él vive con su hermano, y ella habla con su hermana.", "ex_ar": "هو عايش مع أخوه، وهي بتتكلم مع أختها."},
        {"owner_ar": "نحن — للمملوك المذكر (بتاعنا)", "sing": "nuestro", "plur": "nuestros", "ex_es": "Nuestro jefe es amable y nuestros clientes están felices.", "ex_ar": "مديرنا لطيف وعملاؤنا مبسوطين."},
        {"owner_ar": "نحن — للمملوك المؤنث (بتاعتنا)", "sing": "nuestra", "plur": "nuestras", "ex_es": "Nuestra oficina es grande y nuestras metas son claras.", "ex_ar": "مكتبنا كبير وأهدافنا واضحة."},
        {"owner_ar": "أنتم / هم / هن (بتاعكم / بتاعهم / بتاعتهن)", "sing": "su", "plur": "sus", "ex_es": "Ellos vendieron su casa y guardaron sus cosas.", "ex_ar": "هم باعوا بيتهم وشالوا حاجاتهم."},
    ],
    "after_noun_table": [
        {"owner_ar": "بتاعي / بتاعتي / بتوعي", "m_s": "mío", "f_s": "mía", "m_p": "míos", "f_p": "mías", "ex_es": "Este escritorio es mío y esta silla es mía.", "ex_ar": "المكتب ده بتاعي والكرسي ده بتاعي (مؤنث)."},
        {"owner_ar": "بتاعك / بتاعتك / بتوعك", "m_s": "tuyo", "f_s": "tuya", "m_p": "tuyos", "f_p": "tuyas", "ex_es": "¿Este cargador es tuyo o la bolsa es tuya?", "ex_ar": "هل الشاحن ده بتاعك ولا الشنطة دي بتاعتك؟"},
        {"owner_ar": "بتاعه / بتاعتها / بتاع حضرتك", "m_s": "suyo", "f_s": "suya", "m_p": "suyos", "f_p": "suyas", "ex_es": "La propiedad es suya, señor, y los documentos son suyos.", "ex_ar": "العقار بتاع حضرتك يا فندم، والمستندات بتاعتك."},
        {"owner_ar": "بتاعنا / بتاعتنا / بتوعنا", "m_s": "nuestro", "f_s": "nuestra", "m_p": "nuestros", "f_p": "nuestras", "ex_es": "El proyecto es nuestro y la decisión es nuestra.", "ex_ar": "المشروع بتاعنا والقرار بتاعنا."},
        {"owner_ar": "بتاعكم / بتاعهم / بتاعتهم", "m_s": "suyo", "f_s": "suya", "m_p": "suyos", "f_p": "suyas", "ex_es": "Esos carros son suyos (de ellos).", "ex_ar": "العربيات دي بتاعتهم."},
    ],
    "family_clarification_examples": [
        {"es": "su hermano → el hermano de él", "ar": "أخوه (للتوضيح بالضبط نقول el hermano de él)"},
        {"es": "su hermano → el hermano de ella", "ar": "أخوها (لاحظ أن su لا تتغير، أو نوضح بـ el hermano de ella)"},
        {"es": "su hermana → la hermana de él", "ar": "أخته"},
        {"es": "su hermana → la hermana de ella", "ar": "أختها"},
        {"es": "sus padres → los padres de ellos", "ar": "والديهم / أهلهم"},
        {"es": "su casa → la casa de usted", "ar": "بيت حضرتك"},
        {"es": "un amigo mío / una amiga mía", "ar": "صديق لي (واحد صاحبي) / صديقة لي"},
        {"es": "Mis lentes están aquí; ¿dónde están los tuyos?", "ar": "نظارتي هنا؛ فين بتاعتك (los tuyos)؟"},
    ],
    "quiz": [
        {"q": "كيف تقول: «أخوها» أو «أخوه» قبل الاسم؟", "answer": "su hermano", "options": ["su hermano", "sus hermano", "suya hermano", "tu hermano"]},
        {"q": "كيف تقول بوضوح تام: «أختها» عند احتمال اللبس؟", "answer": "la hermana de ella", "options": ["la hermana de ella", "el hermana de ella", "su hermano de ella", "la hermana de él"]},
        {"q": "كيف تقول: «بيتنا» (casa مؤنث مفرد)؟", "answer": "nuestra casa", "options": ["nuestra casa", "nuestro casa", "nuestras casa", "su casa"]},
        {"q": "كيف تقول: «الموبايل ده بتاعي» (celular مذكر مفرد)؟", "answer": "Este celular es mío.", "options": ["Este celular es mío.", "Este celular es mi.", "Este celular es mía.", "Este celular es míos."]},
        {"q": "كيف تقول: «الشنطة دي بتاعتها / بتاعة حضرتك» (bolsa مؤنث مفرد)؟", "answer": "Esta bolsa es suya.", "options": ["Esta bolsa es suya.", "Esta bolsa es su.", "Esta bolsa es suyo.", "Esta bolsa es tuyo."]},
        {"q": "اختر الملكية الصحيحة: «___ llaves están en la mesa» (مفاتيحي — جمع):", "answer": "Mis", "options": ["Mis", "Mi", "Míos", "Mía"]},
        {"q": "اختر الملكية الصحيحة: «___ compañeros de trabajo» (زملاؤنا في الشغل — مذكر جمع):", "answer": "Nuestros", "options": ["Nuestros", "Nuestras", "Nuestro", "Nuestra"]},
        {"q": "كيف تقول: «أحد أصدقائي / واحد صاحبي»؟", "answer": "un amigo mío", "options": ["un amigo mío", "un mi amigo", "un amigo mi", "un amigo mía"]},
        {"q": "انتبه للنبرة! ما الفرق بين «tu» و «tú»؟", "answer": "tu = ملكك (بدون نبرة) | tú = أنتَ (بنبرة)", "options": ["tu = ملكك (بدون نبرة) | tú = أنتَ (بنبرة)", "tu = أنتَ | tú = ملكك", "لا يوجد فرق بينهما", "tu للجمع فقط"]},
        {"q": "كيف تقول: «المفاتيح دي بتاعتك؟» (las llaves مؤنث جمع)؟", "answer": "¿Estas llaves son tuyas?", "options": ["¿Estas llaves son tuyas?", "¿Estas llaves son tus?", "¿Estas llaves son tuyo?", "¿Estas llaves son tuyos?"]},
    ],
}

# ---------------------------------------------------------------------------
# 2B. DEDICATED SECTION: TU vs TÚ vs TE vs TI (& ME/MI/MÍ, SU/SE/LE/LO, NOS/NUESTRO)
# ---------------------------------------------------------------------------
TU_TE_PRONOUNS_DATA: Dict = {
    "intro_ar": (
        "من أكثر الكلمات التي تلخبط المتعلمين في الإسبانية هي الكلمات المتشابهة في النطق مثل **`tu`** و **`tú`** و **`te`** و **`ti`**. "
        "هنا فصّلنا كل عائلة في قسم مستقل لوحدها بقاعدة ذهبية فورية تجعلك تختار الكلمة الصح في جزء من الثانية!"
    ),
    "golden_shortcut_ar": (
        "⚡ **الخلاصة الفورية لعدم الخلط بين (tu / te / tú / ti) أبداً:**\n"
        "• جاء بعدها **اسم شيء أو شخص**؟ ← **`tu / tus`** (بتاعك: `tu carro` عربيتك، `tu hermano` أخوك، `tus llaves` مفاتيحك).\n"
        "• جاء بعدها **فعل** (أنت المفعول به: أكلمك، أبعتلك، أساعدك)؟ ← **`te`** (`te llamo` بكلمك، `te mando` ببعتلك، `te veo` بشوفك).\n"
        "• أنت **الفاعل** الذي يقوم بالفعل (أنتَ / أنتِ)؟ ← **`tú`** (عليها نبرة: `Tú hablas muy bien` أنت تتحدث جيداً).\n"
        "• جاء قبلها **حرف جر** (`para, por, sin, de, a`)؟ ← **`ti`** (`para ti` عشانك، ومع `con` تصبح **`contigo`** معك!)."
    ),
    "families": [
        {
            "id": 1,
            "badge_ar": "القسم الأول (الأهم)",
            "title_ar": "1. عائلة المخاطب المفرد: الفرق بين (tu • tú • te • ti • tuyo)",
            "subtitle_ar": "متى أقول تو (tu / tú) ومتى أقول تي (te / ti)؟ كل واحدة منفصلة بوظيفتها:",
            "rows": [
                {
                    "word_es": "tu / tus",
                    "role_ar": "صفة ملكية (قبل الاسم فقط) = بتاعك / ـك",
                    "rule_ar": "لازم ييجي بعدها اسم (مفرد مع tu، وجمع مع tus). لا نضع عليها نبرة أبداً!",
                    "ex_es": "Tu casa es bonita y tus hermanos son muy amables.",
                    "ex_ar": "بيتك جميل وإخواتك لطاف جداً.",
                },
                {
                    "word_es": "tú",
                    "role_ar": "ضمير فاعل (بنبرة على الـ ú) = أنتَ / أنتِ",
                    "rule_ar": "تُستخدم عندما تكون أنت الشخص الذي يقوم بالفعل أو في السؤال المباشر عنك.",
                    "ex_es": "Tú tienes toda la razón. ¿Tú trabajas aquí?",
                    "ex_ar": "أنت عندك كل الحق. هل أنت بتشتغل هنا؟",
                },
                {
                    "word_es": "te",
                    "role_ar": "ضمير مفعول به / منعكس (مع الأفعال فقط!) = ـك / لك / نفسك",
                    "rule_ar": "تأتي قبل الفعل المتصرف (أو متصلة بآخر المصدر/الأمر). لا تأتي قبل الأسماء أبداً!",
                    "ex_es": "Te llamo más tarde y te envío el archivo a tu correo.",
                    "ex_ar": "هكلمك بعدين وهبعت لك الملف على إيميلك. (لاحظ: te envío قبل الفعل + tu correo قبل الاسم في نفس الجملة!)",
                },
                {
                    "word_es": "ti (contigo)",
                    "role_ar": "ضمير مجرور (بعد حروف الجر فقط) = لك / عشانك / من غيرك",
                    "rule_ar": "تأتي بعد حروف الجر مثل para, por, sin, a, de. ومع حرف الجر con تندمج وتصبح contigo (معك).",
                    "ex_es": "Compré este café para ti y quiero hablar contigo.",
                    "ex_ar": "اشتريت القهوة دي عشانك وعايز أتكلم معاك.",
                },
                {
                    "word_es": "tuyo / tuya / tuyos / tuyas",
                    "role_ar": "ضمير ملكية مستقل (بعد الاسم أو بدون اسم) = بتاعك / بتاعتك",
                    "rule_ar": "تتبع الشيء المملوك في التذكير والتأنيث والجمع وتأتي بعد فعل ser أو في آخر الجملة.",
                    "ex_es": "¿Este cargador es tuyo o esta mochila es tuya?",
                    "ex_ar": "هل الشاحن ده بتاعك ولا الشنطة دي بتاعتك؟",
                },
            ],
        },
        {
            "id": 2,
            "badge_ar": "القسم الثاني",
            "title_ar": "2. عائلة المتكلم (أنا): الفرق بين (mi • mí • me • yo • mío)",
            "subtitle_ar": "نفس النظام بالضبط مع المتكلم (بتاعي vs أنا vs ـني/لي):",
            "rows": [
                {
                    "word_es": "mi / mis",
                    "role_ar": "صفة ملكية (قبل الاسم فقط — بدون نبرة) = بتاعي / ـي",
                    "rule_ar": "قبل الاسم المفرد mi وقبل الاسم الجمع mis.",
                    "ex_es": "Mi escritorio está limpio y mis lentes están aquí.",
                    "ex_ar": "مكتبي نظيف ونظارتي هنا.",
                },
                {
                    "word_es": "yo",
                    "role_ar": "ضمير فاعل = أنا",
                    "rule_ar": "الشخص الذي يقوم بالفعل.",
                    "ex_es": "Yo vivo cerca de la oficina.",
                    "ex_ar": "أنا ساكن قريب من المكتب.",
                },
                {
                    "word_es": "me",
                    "role_ar": "ضمير مفعول به / منعكس (مع الأفعال فقط) = ـني / لي / نفسي",
                    "rule_ar": "قبل الفعل المتصرف مثل: كلمني، بعت لي، يعجبني.",
                    "ex_es": "Mi gerente me envió un mensaje y me preguntó por el trato.",
                    "ex_ar": "مديري بعت لي رسالة وسألني عن الصفقة.",
                },
                {
                    "word_es": "mí (conmigo)",
                    "role_ar": "ضمير بعد حروف الجر (بنبرة على الـ í!) = لي / عشاني / بالنسبة لي",
                    "rule_ar": "بعد para, por, sin, a, de. ومع con تصبح conmigo (معايا).",
                    "ex_es": "Para mí es muy fácil. ¿Vienes conmigo?",
                    "ex_ar": "بالنسبة لي الموضوع سهل جداً. هتيجي معايا؟",
                },
            ],
        },
        {
            "id": 3,
            "badge_ar": "القسم الثالث",
            "title_ar": "3. عائلة الغائب وحضرتك (Usted): الفرق بين (su • se • le • lo / la)",
            "subtitle_ar": "مهمة جداً في مكالمات العقارات والتحدث الرسمي بصيغة حضرتك (Usted):",
            "rows": [
                {
                    "word_es": "su / sus",
                    "role_ar": "صفة ملكية (قبل الاسم فقط) = بتاعه / بتاعتها / بتاع حضرتك / بتاعهم",
                    "rule_ar": "تأتي قبل الاسم فقط مثل عقار حضرتك أو رقمك.",
                    "ex_es": "Le llamo por su propiedad y quiero confirmar sus datos.",
                    "ex_ar": "بتصل بحضرتك بخصوص عقارك وعايز أأكد بياناتك.",
                },
                {
                    "word_es": "le / les",
                    "role_ar": "ضمير مفعول غير مباشر (مع الأفعال) = له / لها / لحضرتك / لهم",
                    "rule_ar": "نستخدمها مع الأفعال الموجهة للشخص (أكلم حضرتك، أبعت لحضرتك، أسأل حضرتك).",
                    "ex_es": "¿Le puedo hacer una pregunta rápida? Mañana les doy seguimiento.",
                    "ex_ar": "ممكن أسأل حضرتك سؤال سريع؟ بكرة هتابع معاهم.",
                },
                {
                    "word_es": "lo / la / los / las",
                    "role_ar": "ضمير مفعول مباشر (مع الأفعال) = ـه / ـها / ـهم (للأشياء والأشخاص)",
                    "rule_ar": "تعود على الشيء أو الشخص الذي وقع عليه الفعل مباشرة (شفته، بعتها، راجعته).",
                    "ex_es": "El contrato ya lo revisé y la casa la vimos ayer.",
                    "ex_ar": "العقد راجعته خلاص، والبيت شفناه إمبارح.",
                },
                {
                    "word_es": "se",
                    "role_ar": "ضمير منعكس (نفسه / حضرتك) أو بديل لـ le قبل lo/la",
                    "rule_ar": "مع الأفعال المنعكسة (`se llama`, `se muda`) أو عندما يجتمع ضميران (`Se lo envié` = بعثته لحضرتك!).",
                    "ex_es": "El documento ya se lo envié a su correo electrónico.",
                    "ex_ar": "المستند بعثته لحضرتك خلاص على إيميلك!",
                },
            ],
        },
        {
            "id": 4,
            "badge_ar": "القسم الرابع",
            "title_ar": "4. عائلة الجمع (نحن): الفرق بين (nuestro • nosotros • nos)",
            "subtitle_ar": "متى أقول بتاعنا (nuestro) ومتى أقول ـنا/لنا (nos)؟",
            "rows": [
                {
                    "word_es": "nuestro / nuestra / nuestros / nuestras",
                    "role_ar": "ملكية (بتاعنا / بتاعتنا) — قبل الاسم أو بعده",
                    "rule_ar": "تتغير حسب الشيء المملوك (مذكر/مؤنث ومفرد/جمع).",
                    "ex_es": "Nuestra compañía compra en efectivo y nuestro equipo es rápido.",
                    "ex_ar": "شركتنا بتشتري كاش وفريقنا سريع.",
                },
                {
                    "word_es": "nosotros / nosotras",
                    "role_ar": "ضمير فاعل (أو بعد حروف الجر) = نحن / إحنا",
                    "rule_ar": "تُستخدم كفاعل أو بعد حروف الجر (`para nosotros` بالنسبة لنا، `con nosotros` معانا).",
                    "ex_es": "Nosotros cubrimos los gastos; trabaje con nosotros.",
                    "ex_ar": "إحنا بنغطي المصاريف؛ اشتغل معانا.",
                },
                {
                    "word_es": "nos",
                    "role_ar": "ضمير مفعول / منعكس (مع الأفعال فقط) = ـنا / لنا / بعضنا",
                    "rule_ar": "قبل الفعل المتصرف فقط!",
                    "ex_es": "El vendedor nos llamó hoy y nos vemos mañana en la junta.",
                    "ex_ar": "البائع كلمنا النهارده، ونتقابل بكرة في الاجتماع.",
                },
            ],
        },
    ],
    "side_by_side_pairs": [
        {"es": "Te llamo a tu celular.", "ar": "هكلمك (te قبل الفعل) على موبايلك (tu قبل الاسم)."},
        {"es": "Tú tienes tu libro y yo te doy el mío.", "ar": "أنتَ (tú فاعل) معاك كتابك (tu ملكية) وأنا بدّيك (te مفعول) بتاعي (mío)."},
        {"es": "Este regalo es para ti, no es para mí.", "ar": "الهدية دي عشانك أنت (para ti)، مش عشاني أنا (para mí)."},
        {"es": "Mi jefe me pidió enviarle el reporte a su correo.", "ar": "مديري (mi) طلب مني (me) أبعت له (le) التقرير على إيميله (su)."},
    ],
    "quiz": [
        {"q": "اختر الكلمة الصحيحة: «هكلمك بكرة» (قبل الفعل llamo) — ___ llamo mañana.", "answer": "Te", "options": ["Te", "Tu", "Tú", "Ti"]},
        {"q": "اختر الكلمة الصحيحة: «فين عربيتك؟» (قبل الاسم carro) — ¿Dónde está ___ carro?", "answer": "tu", "options": ["tu", "te", "tú", "ti"]},
        {"q": "اختر الكلمة الصحيحة: «أنتَ تتكلم الإسبانية كويس جداً» (ضمير فاعل) — ___ hablas español muy bien.", "answer": "Tú", "options": ["Tú", "Tu", "Te", "Ti"]},
        {"q": "اختر الكلمة الصحيحة: «اشتريت القهوة دي عشانك» (بعد حرف الجر para) — Compré este café para ___.", "answer": "ti", "options": ["ti", "te", "tú", "tu"]},
        {"q": "أكمل الجملة بالترتيب الصحيح: «هبعت لك الملف على إيميلك» — ___ envío el archivo a ___ correo.", "answer": "Te / tu", "options": ["Te / tu", "Tu / te", "Tú / ti", "Ti / tú"]},
        {"q": "اختر الكلمة الصحيحة: «عايز أتكلم معاك» — Quiero hablar ___.", "answer": "contigo", "options": ["contigo", "con ti", "con te", "con tu"]},
        {"q": "اختر الكلمة الصحيحة: «مديري بعت لي رسالة» (قبل الفعل envió) — ___ jefe ___ envió un mensaje.", "answer": "Mi / me", "options": ["Mi / me", "Me / mi", "Mí / me", "Yo / mi"]},
        {"q": "اختر الكلمة الصحيحة: «بالنسبة لي الموضوع واضح» (بعد حرف الجر para) — Para ___ está muy claro.", "answer": "mí", "options": ["mí", "mi", "me", "yo"]},
        {"q": "اختر الكلمة الصحيحة مع حضرتك (Usted): «بتصل بحضرتك بخصوص عقارك» — ___ llamo por ___ propiedad.", "answer": "Le / su", "options": ["Le / su", "Su / le", "Se / te", "Te / su"]},
        {"q": "اختر الكلمة الصحيحة: «العميل كلمنا النهارده في شركتنا» — El cliente ___ llamó hoy en ___ empresa.", "answer": "nos / nuestra", "options": ["nos / nuestra", "nuestro / nos", "nosotros / nos", "nos / nosotros"]},
        {"q": "اختر الكلمة الصحيحة: «نسيت مفاتيحك على مكتبك» (اسم جمع + اسم مفرد) — Dejaste ___ llaves en ___ escritorio.", "answer": "tus / tu", "options": ["tus / tu", "tes / te", "tú / tus", "tu / tus"]},
        {"q": "كيف تقول: «العقد بعثته لحضرتك على إيميلك»؟", "answer": "El contrato ya se lo envié a su correo.", "options": ["El contrato ya se lo envié a su correo.", "El contrato ya su lo envié a se correo.", "El contrato te tu envié.", "El contrato ti envié a tú correo."]},
    ],
}

# ---------------------------------------------------------------------------
# 3. SER vs ESTAR (الدليل الكامل لفعلين الكينونة)
# ---------------------------------------------------------------------------
SER_ESTAR_DATA: Dict = {
    "intro_ar": (
        "كلا الفعلين **`SER`** و **`ESTAR`** معناهما بالعربي **(يكون)** أو الجملة الاسمية (أنا مصري، أنا في البيت، القهوة سخنة). "
        "القاعدة الذهبية المبسطة:\n"
        "• استخدم **`SER`** لما يخص **الهوية والماهية الثابتة والوقت والمهنة والأصل والملكية** (تذكّر كلمة **DOCTOR**).\n"
        "• استخدم **`ESTAR`** لما يخص **المكان والموقع الفعلي، الحالة المؤقتة، المشاعر، والفعل المستمر** (تذكّر كلمة **PLACE**)."
    ),
    "conjugation_compare": [
        {"pron": "Yo (أنا)", "ser": "soy", "estar": "estoy"},
        {"pron": "Tú (أنتَ/أنتِ)", "ser": "eres", "estar": "estás"},
        {"pron": "Él / Ella / Usted (هو/هي/حضرتك)", "ser": "es", "estar": "está"},
        {"pron": "Nosotros (نحن)", "ser": "somos", "estar": "estamos"},
        {"pron": "Ustedes (أنتم)", "ser": "son", "estar": "están"},
        {"pron": "Ellos / Ellas (هم/هن)", "ser": "son", "estar": "están"},
    ],
    "ser_cases": [
        {"case_ar": "1. الهوية والتعريف بالنفس والناس (Identity)", "ex_es": "Hola, soy Ahmed y él es mi hermano.", "ex_ar": "أهلاً، أنا أحمد وهذا أخي."},
        {"case_ar": "2. المهنة والوظيفة والدور (Occupation)", "ex_es": "Soy inversionista de bienes raíces y ella es doctora.", "ex_ar": "أنا مستثمر عقارات وهي طبيبة."},
        {"case_ar": "3. الجنسية والأصل ومادة الصنع (Origin & Material)", "ex_es": "Soy de Egipto y esta mesa es de madera.", "ex_ar": "أنا من مصر وهذه الطاولة مصنوعة من الخشب."},
        {"case_ar": "4. الصفات الثابتة والشخصية والشكل (Characteristics)", "ex_es": "La oficina es grande y el gerente es muy amable.", "ex_ar": "المكتب كبير والمدير لطيف جداً."},
        {"case_ar": "5. الساعة والأيام والتواريخ (Time & Dates)", "ex_es": "Hoy es lunes y son las tres de la tarde.", "ex_ar": "اليوم هو الاثنين والساعة الثالثة عصراً."},
        {"case_ar": "6. الملكية والسعر الإجمالي (Possession & Price)", "ex_es": "Este celular es mío. ¿Cuánto es en total?", "ex_ar": "هذا الموبايل بتاعي. الحساب كام الإجمالي؟"},
        {"case_ar": "7. مكان إقامة حدث أو اجتماع (Event Location!)", "ex_es": "La reunión es en la sala principal.", "ex_ar": "الاجتماع (حدث) يُقام في القاعة الرئيسية."},
    ],
    "estar_cases": [
        {"case_ar": "1. الموقع والمكان الفعلي لأي شخص أو شيء (Position / Location)", "ex_es": "Estoy en la oficina y el hospital está en esta calle.", "ex_ar": "أنا في المكتب والمستشفى موجود في هذا الشارع. (حتى لو المبنى ثابت في مكانه نستخدم Estar للموقع!)"},
        {"case_ar": "2. المشاعر والمزاج اليومي (Emotions & Mood)", "ex_es": "Hoy estoy muy contento y tranquilo.", "ex_ar": "النهارده أنا مبسوط ومرتاح جداً."},
        {"case_ar": "3. الحالة الصحية والجسدية المؤقتة (Health & Condition)", "ex_es": "Mi jefe está ocupado ahorita y yo estoy un poco cansado.", "ex_ar": "مديري مشغول دلوقتي وأنا تعبان شوية."},
        {"case_ar": "4. حالة الأشياء الحالية (مفتوح، مقفول، سخن، فاضي، مكسور)", "ex_es": "El café está caliente y la ventana está abierta.", "ex_ar": "القهوة سخنة والشباك مفتوح."},
        {"case_ar": "5. المضارع المستمر — أي فعل يحدث الآن (Action in Progress)", "ex_es": "Estoy enviando un correo y estamos revisando el contrato.", "ex_ar": "أنا ببعت إيميل دلوقتي وبنراجع العقد."},
    ],
    "meaning_changers": [
        {"adj": "listo / lista", "with_ser": "es listo = ذكي / نبيه", "with_estar": "está listo = جاهز / مستعد", "ex_es": "Juan es muy listo, y ya está listo para salir."},
        {"adj": "aburrido / aburrida", "with_ser": "es aburrido = شخص أو فيلم مملّ", "with_estar": "está aburrido = حاسس بالملل (زهقان)", "ex_es": "La película es aburrida y estoy aburrido."},
        {"adj": "bueno / buena", "with_ser": "es bueno = طيب القلب / ذو جودة عالية", "with_estar": "está bueno = طعمه لذيذ (للأكل)!", "ex_es": "Este café está muy bueno."},
        {"adj": "malo / mala", "with_ser": "es malo = سيئ / شرير", "with_estar": "está malo = مريض أو أكل فاسد", "ex_es": "Hoy no vino porque está malo del estómago."},
        {"adj": "rico / rica", "with_ser": "es rico = غني (معاه فلوس)", "with_estar": "está rico = لذيذ جداً (للأكل والشرب)", "ex_es": "La comida está muy rica."},
        {"adj": "seguro / segura", "with_ser": "es seguro = مكان آمن", "with_estar": "estoy seguro = أنا متأكد", "ex_es": "Este barrio es seguro, estoy totalmente seguro."},
    ],
    "quiz": [
        {"q": "اختر الفعل الصحيح: «أنا في الشغل دلوقتي» — Yo ___ en el trabajo ahorita.", "answer": "estoy", "options": ["estoy", "soy", "eres", "están"]},
        {"q": "اختر الفعل الصحيح: «أنا مهندس / أعمل في العقارات» — Yo ___ especialista en bienes raíces.", "answer": "soy", "options": ["soy", "estoy", "es", "está"]},
        {"q": "اختر الفعل الصحيح: «المستشفى موجود في الشارع ده» — El hospital ___ en esta calle.", "answer": "está", "options": ["está", "es", "son", "estoy"]},
        {"q": "اختر الفعل الصحيح: «القهوة سخنة جداً» — El café ___ muy caliente.", "answer": "está", "options": ["está", "es", "soy", "están"]},
        {"q": "اختر الفعل الصحيح: «أنا جاهز للمكالمة» — Ya ___ listo para la llamada.", "answer": "estoy", "options": ["estoy", "soy", "está", "es"]},
        {"q": "ماذا تعني جملة «Mi hermano es muy listo»؟", "answer": "أخي ذكي جداً", "options": ["أخي ذكي جداً", "أخي جاهز الآن", "أخي مشغول", "أخي متعب"]},
        {"q": "اختر الفعل الصحيح: «النهارده التلات والساعة خمسة» — Hoy ___ martes y ___ las cinco.", "answer": "es / son", "options": ["es / son", "está / están", "es / están", "está / son"]},
        {"q": "اختر الفعل الصحيح: «الموبايل ده بتاعي» — Este celular ___ mío.", "answer": "es", "options": ["es", "está", "soy", "son"]},
        {"q": "اختر الفعل الصحيح: «هل أنت فاضي دلوقتي؟» — ¿___ libre ahorita?", "answer": "Estás", "options": ["Estás", "Eres", "Está", "Es"]},
        {"q": "اختر الفعل الصحيح: «إحنا بنبعت الإيميل حالاً» — Nosotros ___ enviando el correo.", "answer": "estamos", "options": ["estamos", "somos", "están", "son"]},
        {"q": "اختر الفعل الصحيح: «الأكل طعمه لذيذ جداً!» — ¡La comida ___ muy rica!", "answer": "está", "options": ["está", "es", "son", "estoy"]},
        {"q": "اختر الفعل الصحيح: «الاجتماع هيتعمل في مكتب المدير» (مكان إقامة حدث) — La junta ___ en la oficina del gerente.", "answer": "es", "options": ["es", "estoy", "estamos", "eres"]},
    ],
}

# ---------------------------------------------------------------------------
# 4. PREPOSITIONS & SPATIAL / DIRECTION WORDS (حروف الجر والاتجاهات والمكان)
# ---------------------------------------------------------------------------
PREPOSITIONS_SPATIAL_DATA: Dict = {
    "prepositions": [
        {"es": "a (a + el = al)", "en": "to / at", "ar": "إلى / لـ / في الساعة...", "rule_ar": "للحركة تجاه مكان (`voy a la oficina`، `voy al hospital`) أو لتحديد موعد الساعة (`a las cinco`).", "ex_es": "Voy al trabajo a las ocho de la mañana.", "ex_ar": "رايح للشغل الساعة ثمانية الصبح."},
        {"es": "de (de + el = del)", "en": "from / of / 's", "ar": "مِن / بتاع (للملكية والإضافة)", "rule_ar": "للخروج من مكان (`vengo del banco`) أو الملكية (`el carro de Juan` عربية خوان).", "ex_es": "Vengo de la casa de mi hermano.", "ex_ar": "أنا جاي من بيت أخويا."},
        {"es": "en", "en": "in / on / by (transport)", "ar": "في / على (سطح) / بواسطة مواصلات", "rule_ar": "تغطي `in` و `on` معاً، وتُستخدم مع وسائل المواصلات (`en carro`, `en tren`, `en taxi`)!", "ex_es": "Las llaves están en la mesa y voy en taxi.", "ex_ar": "المفاتيح على الترابيزة وأنا رايح بتاكسي."},
        {"es": "con (conmigo / contigo)", "en": "with (with me / with you)", "ar": "مع (معي = conmigo / معك = contigo)", "rule_ar": "انتبه: لا نقول con yo ولا con tú؛ نقول `conmigo` (معي) و `contigo` (معك)!", "ex_es": "¿Quieres tomar un café conmigo hoy?", "ex_ar": "تحب تشرب قهوة معايا النهارده؟"},
        {"es": "sin", "en": "without", "ar": "بدون / من غير", "rule_ar": "تأتي قبل الاسم أو الفعل في المصدر (`sin azúcar`، `sin pagar comisión`).", "ex_es": "Prefiero el café sin azúcar, por favor.", "ex_ar": "أفضل القهوة من غير سكر لو سمحت."},
        {"es": "para", "en": "for / in order to / bound for", "ar": "عشان (لهدف) / لشخص مستفيد / لموعد نهائي / متجه إلى", "rule_ar": "استخدم **para** للهدف والوجهة والمستلم النهائي والموعد النهائي (Deadline).", "ex_es": "Este reporte es para el gerente para mañana.", "ex_ar": "التقرير ده للمدير ومطلوب لبكرة."},
        {"es": "por", "en": "because of / through / by / price", "ar": "بسبب / عن طريق (إيميل/تليفون) / مقابل فلوس / لمدة", "rule_ar": "استخدم **por** للسبب، وسيلة التواصل (`por correo`, `por teléfono`), وتبادل السعر (`pagué 5 dólares por el café`)!", "ex_es": "Te envié el contrato por correo electrónico.", "ex_ar": "بعثت لك العقد عن طريق الإيميل."},
        {"es": "hasta", "en": "until / up to", "ar": "حتى / لغاية (للوقت أو المكان)", "rule_ar": "لتحديد نهاية الوقت أو المسافة (`hasta mañana`, `hasta la esquina`).", "ex_es": "Trabajo desde las nueve hasta las seis.", "ex_ar": "بشتغل من الساعة تسعة لغاية الساعة ستة."},
        {"es": "desde", "en": "from / since", "ar": "بدايةً من / منذ", "rule_ar": "نقطة بداية المكان أو الزمن (`desde ayer` من إمبارح، `trabajo desde casa` بشتغل من البيت).", "ex_es": "Hoy estoy trabajando desde mi casa.", "ex_ar": "النهارده أنا بشتغل من بيتي."},
        {"es": "sobre / acerca de", "en": "about / on top of", "ar": "بخصوص / عن / فوق", "rule_ar": "تُستخدم بمعنى (بخصوص موضوع) أو (فوق سطح).", "ex_es": "Quiero hablar contigo sobre el nuevo proyecto.", "ex_ar": "عايز أتكلم معاك بخصوص المشروع الجديد."},
    ],
    "spatial_words": [
        {"es": "arriba / encima de", "en": "up / above / on top of", "ar": "فوق / أعلى من", "ex_es": "Los lentes están encima del escritorio.", "ex_ar": "النظارة فوق المكتب."},
        {"es": "abajo / debajo de", "en": "down / under / underneath", "ar": "تحت / أسفل", "ex_es": "Los zapatos están debajo de la cama.", "ex_ar": "الجزمة تحت السرير."},
        {"es": "al lado de / junto a", "en": "next to / beside", "ar": "بجانب / بالجنب من", "ex_es": "La farmacia está al lado del hospital.", "ex_ar": "الصيدلية جنب المستشفى."},
        {"es": "enfrente de / delante de", "en": "in front of / across from", "ar": "قدام / أمام / في مواجهة", "ex_es": "Te espero enfrente de la oficina.", "ex_ar": "هستناك قدام المكتب."},
        {"es": "detrás de / atrás de", "en": "behind / in back of", "ar": "ورا / خلف", "ex_es": "El estacionamiento está atrás del edificio.", "ex_ar": "الجراج ورا المبنى."},
        {"es": "entre", "en": "between / among", "ar": "بين", "ex_es": "El banco está entre el hotel y el café.", "ex_ar": "البنك بين الفندق والكافيه."},
        {"es": "adentro / dentro de", "en": "inside", "ar": "جوه / داخل", "ex_es": "La medicina está dentro del cajón.", "ex_ar": "الدواء جوه الدرج."},
        {"es": "afuera / fuera de", "en": "outside", "ar": "بره / خارج", "ex_es": "El taxi está esperando afuera de la casa.", "ex_ar": "التاكسي مستني بره البيت."},
        {"es": "aquí / acá", "en": "right here", "ar": "هنا", "ex_es": "Ven para acá, aquí hay una silla libre.", "ex_ar": "تعال هنا، هنا فيه كرسي فاضي."},
        {"es": "ahí", "en": "there (near you)", "ar": "هناك (قريب)", "ex_es": "Pon tu mochila ahí en la esquina.", "ex_ar": "حط شنطتك هناك في الزاوية."},
        {"es": "allá / allí", "en": "over there (far)", "ar": "هناك (بعيد)", "ex_es": "Mi hermano vive allá por el centro.", "ex_ar": "أخويا ساكن هناك ناحية وسط البلد."},
        {"es": "cerca de", "en": "near / close to", "ar": "قريب من", "ex_es": "¿Hay un cajero automático cerca de aquí?", "ex_ar": "هل فيه ماكينة صراف آلي قريبة من هنا؟"},
        {"es": "lejos de", "en": "far from", "ar": "بعيد عن", "ex_es": "La oficina no está lejos de la estación del tren.", "ex_ar": "المكتب مش بعيد عن محطة القطار."},
        {"es": "a la derecha / a la izquierda", "en": "to the right / to the left", "ar": "على اليمين / على الشمال", "ex_es": "El baño está al final del pasillo a la derecha.", "ex_ar": "الحمام في آخر الطرقة على اليمين."},
        {"es": "todo derecho / recto", "en": "straight ahead", "ar": "على طول / دغري", "ex_es": "Sigue todo derecho dos cuadras por esta calle.", "ex_ar": "امشِ على طول شارعين في الشارع ده."},
    ],
    "quiz": [
        {"q": "كيف تدمج «a + el» في الإسبانية؟ (رايح للمستشفى: Voy ___ hospital)", "answer": "al", "options": ["al", "a el", "del", "en el"]},
        {"q": "كيف تدمج «de + el» في الإسبانية؟ (جاي من الشغل: Vengo ___ trabajo)", "answer": "del", "options": ["del", "de el", "al", "por el"]},
        {"q": "كيف تقول بالإسبانية: «معايا / معي»؟", "answer": "conmigo", "options": ["conmigo", "con yo", "con mí", "contigo"]},
        {"q": "كيف تقول: «بعثت لك الملف بالإيميل» (عن طريق الإيميل)؟", "answer": "por correo electrónico", "options": ["por correo electrónico", "para correo electrónico", "a correo electrónico", "de correo electrónico"]},
        {"q": "ما معنى «debajo de la mesa»؟", "answer": "تحت الترابيزة", "options": ["تحت الترابيزة", "فوق الترابيزة", "قدام الترابيزة", "بعيد عن الترابيزة"]},
        {"q": "كيف تقول: «الصيدلية جنب المستشفى»؟", "answer": "La farmacia está al lado del hospital.", "options": ["La farmacia está al lado del hospital.", "La farmacia está debajo del hospital.", "La farmacia es dentro del hospital.", "La farmacia está lejos a hospital."]},
        {"q": "كيف تقول: «هستناك قدام المكتب»؟", "answer": "Te espero enfrente de la oficina.", "options": ["Te espero enfrente de la oficina.", "Te espero detrás de la oficina.", "Te espero debajo de la oficina.", "Te espero entre la oficina."]},
        {"q": "كيف تقول: «أنا رايح بالقطار / بالتاكسي»؟", "answer": "Voy en tren / en taxi.", "options": ["Voy en tren / en taxi.", "Voy con tren / con taxi.", "Voy sobre tren.", "Voy al taxi."]},
        {"q": "ما الكلمة الصحيحة لـ «ورا / خلف المبنى»؟", "answer": "atrás del edificio / detrás del edificio", "options": ["atrás del edificio / detrás del edificio", "encima del edificio", "adentro del edificio", "enfrente del edificio"]},
        {"q": "اختر الحرف الصحيح للسعر: «دفعت 4 دولارات مقابل هذه القهوة» — Pagué cuatro dólares ___ este café.", "answer": "por", "options": ["por", "para", "en", "de"]},
    ],
}

# ---------------------------------------------------------------------------
# 5. SENTENCE CONNECTORS & BUILDING BLOCKS (البديهيات وأدوات الربط ومعادلة الجملة)
# ---------------------------------------------------------------------------
CONNECTORS_BASICS_DATA: Dict = {
    "sentence_rules_ar": [
        {
            "title_ar": "1. أدوات التعريف والتنكير (الـ / بدون الـ)",
            "body_ar": "المعرفة (الـ): **`el`** (مذكر مفرد: `el libro`)، **`la`** (مؤنث مفرد: `la mesa`)، **`los`** (مذكر جمع: `los libros`)، **`las`** (مؤنث جمع: `las mesas`). النكرة: **`un / una / unos / unas`** (`un café` قهوة واحدة). استثناء مفيد جداً: كلمة **`el agua`** مؤنثة لكن تأخذ `el` في المفرد لسهولة النطق، وتوصف بمؤنث: `el agua fría` (المياه الباردة)!",
        },
        {
            "title_ar": "2. ترتيب الصفة والموصوف (الصفة بعد الاسم!)",
            "body_ar": "عكس الإنجليزي ومثل العربي تماماً! نقول الاسم أولاً ثم الصفة وتطابقه في التذكير والتأنيث والجمع: `un carro nuevo` (عربية جديدة)، `una casa bonita` (بيت جميل)، `dos pantallas grandes` (شاشتان كبيرتان).",
        },
        {
            "title_ar": "3. النفي بأبسط قاعدة في العالم (`no` قبل الفعل مباشرة)",
            "body_ar": "لتحويل أي جملة في الإسبانية إلى نفي، ضع **`no`** قبل الفعل المتصرف مباشرة فقط: `Tengo tiempo` ← `No tengo tiempo` (ما عنديش وقت)، `Lo veo` ← `No lo veo` (مش شايفه).",
        },
        {
            "title_ar": "4. معادلة الجملة الكاملة السليمة من أولها لآخرها",
            "body_ar": "**[أداة ربط / ظرف زمان]** + **(الفاعل — اختياري لأن تصريف الفعل يكفي)** + **[no للنفي]** + **[الفعل المتصرف]** + **[المفعول / حرف الجر + المكان]**. مثال: `Mañana voy a enviar el reporte desde la oficina.` (بكرة هبعت التقرير من المكتب).",
        },
    ],
    "connectors": [
        {"es": "y (تتحول إلى e قبل صوت i)", "ar": "وَ (حرف العطف)", "ex_es": "Compré pan y café, y hablé con Juan e Ignacio.", "ex_ar": "اشتريت عيش وقهوة، واتكلمت مع خوان وإغناسيو."},
        {"es": "o (تتحول إلى u قبل صوت o)", "ar": "أو", "ex_es": "¿Pagas en efectivo o con tarjeta?", "ex_ar": "هتدفع كاش ولا بالكارت؟"},
        {"es": "pero", "ar": "لكن / بس", "ex_es": "Quiero salir contigo, pero tengo mucho trabajo hoy.", "ex_ar": "عايز أخرج معاك، بس عندي شغل كتير النهارده."},
        {"es": "porque", "ar": "لأن / علشان (في الإجابة)", "ex_es": "No fui a la oficina porque estaba enfermo.", "ex_ar": "ما رحتش المكتب لأني كنت تعبان. (مهم: ¿Por qué? منفصلة للسؤال، و porque متصلة للإجابة!)"},
        {"es": "por eso / así que", "ar": "عشان كده / لذلك", "ex_es": "Había mucho tráfico, por eso llegué cinco minutos tarde.", "ex_ar": "كان فيه زحمة جامدة، عشان كده وصلت متأخر 5 دقائق."},
        {"es": "entonces", "ar": "طيب / إذن / وبعدين", "ex_es": "Entonces, ¿nos vemos mañana en el trabajo?", "ex_ar": "طيب إذن، نتقابل بكرة في الشغل؟"},
        {"es": "también", "ar": "كمان / أيضاً (في الإثبات)", "ex_es": "Yo también necesito comprar unos lentes nuevos.", "ex_ar": "أنا كمان محتاج أشتري نظارة جديدة."},
        {"es": "tampoco", "ar": "ولا أنا كمان / ولا حتى (في النفي)", "ex_es": "Yo tampoco tengo efectivo ahorita.", "ex_ar": "ولا أنا كمان معايا كاش دلوقتي."},
        {"es": "además", "ar": "بالإضافة إلى ذلك / وكمان", "ex_es": "La casa está cerca del tren; además, el precio es bueno.", "ex_ar": "البيت قريب من القطار؛ وكمان السعر كويس."},
        {"es": "aunque", "ar": "بالرغم من / حتى لو", "ex_es": "Voy a terminar el reporte hoy aunque sea tarde.", "ex_ar": "هخلص التقرير النهارده حتى لو الوقت متأخر."},
        {"es": "si (بدون نبرة!)", "ar": "لو / إذا (أما sí بنبرة فمعناها نَعَم)", "ex_es": "Si tienes tiempo libre, llámame por favor.", "ex_ar": "لو عندك وقت فاضي، كلمني لو سمحت."},
        {"es": "cuando", "ar": "لما / عندما", "ex_es": "Avísame cuando llegues a tu casa.", "ex_ar": "بلغني لما توصل بيتك."},
        {"es": "antes de / después de", "ar": "قبل ما... / بعد ما...", "ex_es": "Tomo mi café antes de encender la computadora.", "ex_ar": "بشرب قهوتي قبل ما أشغل الكمبيوتر."},
        {"es": "mientras", "ar": "بينما / وإحنا بنعمل كذا", "ex_es": "Revisé mis correos mientras iba en el tren.", "ex_ar": "راجعت إيميلاتي وأنا راكب القطار."},
        {"es": "en realidad / la verdad", "ar": "في الحقيقة / بصراحة", "ex_es": "La verdad, prefiero trabajar desde casa los viernes.", "ex_ar": "بصراحة، بفضل أشتغل من البيت يوم الجمعة."},
    ],
    "quiz": [
        {"q": "ما الترتيب الصحيح لقول «شاشة كبيرة» بالإسبانية؟", "answer": "una pantalla grande", "options": ["una pantalla grande", "una grande pantalla", "un pantalla grande", "grande una pantalla"]},
        {"q": "ما الفرق بين «¿Por qué?» و «porque»؟", "answer": "¿Por qué? = لماذا؟ (للسؤال) | porque = لأن (للإجابة)", "options": ["¿Por qué? = لماذا؟ (للسؤال) | porque = لأن (للإجابة)", "الاثنان للسؤال فقط", "porque للسؤال", "لا فرق بينهما"]},
        {"q": "كيف تقول: «ولا أنا كمان معايا كاش» (نفي)؟", "answer": "Yo tampoco tengo efectivo.", "options": ["Yo tampoco tengo efectivo.", "Yo también no efectivo.", "Yo pero tengo efectivo.", "No yo también efectivo."]},
        {"q": "ما الفرق بين «sí» (بنبرة) و «si» (بدون نبرة)؟", "answer": "sí = نعم | si = لو / إذا", "options": ["sí = نعم | si = لو / إذا", "sí = لو | si = نعم", "كلاهما بمعنى نعم", "si للجمع"]},
        {"q": "اختر أداة الربط الصحيحة: «كان فيه زحمة، ___ وصلت متأخر» (عشان كده):", "answer": "por eso", "options": ["por eso", "aunque", "tampoco", "sin"]},
        {"q": "كيف تنفي جملة «Tengo tiempo hoy»؟", "answer": "No tengo tiempo hoy.", "options": ["No tengo tiempo hoy.", "Tengo no tiempo hoy.", "Sin tengo tiempo hoy.", "Tampoco tiempo tengo."]},
        {"q": "ما الصياغة الصحيحة لـ «مياه باردة»؟", "answer": "el agua fría", "options": ["el agua fría", "el agua frío", "la agua frío", "los agua fría"]},
        {"q": "اختر أداة الربط الصحيحة: «بشرب قهوتي ___ أبدأ الشغل» (قبل ما):", "answer": "antes de", "options": ["antes de", "después que", "tampoco", "entre"]},
    ],
}

# ---------------------------------------------------------------------------
# 6. COLORS & DESCRIBING OBJECTS (الألوان مع المذكر والمؤنث: ده لونه كذا ودي لونها كذا)
# ---------------------------------------------------------------------------
COLORS_GENDER_DATA: Dict = {
    "intro_ar": (
        "في الإسبانية، عندما تقول **«ده لونه كذا»** أو **«دي لونها كذا»**، اللون يعمل كصفة فيأتي **بعد الاسم** أو بعد فعل **`es / son`** ويتطابق مع الشيء الذي تصفه!\n"
        "تنقسم الألوان إلى مجموعتين سهلتين جداً:\n"
        "1) **ألوان تنتهي بحرف `-o`**: تتحول إلى **`-a`** مع المؤنث، وتُجمع بـ **`-os / -as`** (مثل: `blanco → blanca`).\n"
        "2) **ألوان لا تنتهي بـ `-o`** (مثل `azul`, `verde`, `gris`, `café`): **تبقى كما هي للمذكر والمؤنث!** وتُجمع فقط بـ `-s` أو `-es`."
    ),
    "changing_colors": [
        {"ar": "أبيض / بيضاء", "m_s": "blanco", "f_s": "blanca", "m_p": "blancos", "f_p": "blancas", "ex_es": "Este carro es blanco y esta casa es blanca.", "ex_ar": "هذه السيارة (مذكر) لونها أبيض، وهذا البيت (مؤنث) لونه أبيض."},
        {"ar": "أسود / سوداء", "m_s": "negro", "f_s": "negra", "m_p": "negros", "f_p": "negras", "ex_es": "Este pantalón es negro y esta chamarra es negra.", "ex_ar": "هذا البنطلون أسود، وهذا الجاكيت (مؤنث) لونه أسود."},
        {"ar": "أحمر / حمراء", "m_s": "rojo", "f_s": "roja", "m_p": "rojos", "f_p": "rojas", "ex_es": "Ese edificio tiene techo rojo y puertas rojas.", "ex_ar": "ذلك المبنى سقفه أحمر وأبوابه حمراء."},
        {"ar": "أصفر / صفراء", "m_s": "amarillo", "f_s": "amarilla", "m_p": "amarillos", "f_p": "amarillas", "ex_es": "Este taxi es amarillo y esa flor es amarilla.", "ex_ar": "هذا التاكسي أصفر وتلك الوردة صفراء."},
        {"ar": "بنفسجي", "m_s": "morado", "f_s": "morada", "m_p": "morados", "f_p": "moradas", "ex_es": "Esta camisa es morada.", "ex_ar": "هذا القميص لونه بنفسجي."},
        {"ar": "ذهبي / فضي", "m_s": "dorado / plateado", "f_s": "dorada / plateada", "m_p": "dorados / plateados", "f_p": "doradas / plateadas", "ex_es": "Este reloj es dorado y esa laptop es plateada.", "ex_ar": "هذه الساعة ذهبية وتلك اللابتوب فضية."},
    ],
    "neutral_colors": [
        {"ar": "أزرق / زرقاء", "sing": "azul", "plur": "azules", "ex_es": "Este suéter es azul y esta silla también es azul.", "ex_ar": "هذا البلوفر أزرق وهذا الكرسي (مؤنث) أيضاً أزرق!"},
        {"ar": "أخضر / خضراء", "sing": "verde", "plur": "verdes", "ex_es": "El jardín es verde y las hojas son verdes.", "ex_ar": "الحديقة خضراء والأوراق خضراء."},
        {"ar": "رمادي / رصاصي", "sing": "gris", "plur": "grises", "ex_es": "La pared es gris y estos sillones son grises.", "ex_ar": "الحيطة رمادي وهذه الكنبات رمادية."},
        {"ar": "بني (في المكسيك: café)", "sing": "café (marrón)", "plur": "cafés", "ex_es": "Estos zapatos son cafés y la mesa es café.", "ex_ar": "هذه الجزمة بني والترابيزة بني."},
        {"ar": "برتقالي / روز (وردي) / بيج", "sing": "naranja / rosa / beige", "plur": "naranjas / rosas / beige", "ex_es": "Pintaron la recámara de color beige claro.", "ex_ar": "دهنوا أوضة النوم باللون البيج الفاتح."},
    ],
    "color_patterns": [
        {"es": "¿De qué color es esto? / ¿De qué color es tu carro?", "ar": "ده لونه إيه؟ / عربيتك لونها إيه؟"},
        {"es": "Este es negro y esta es blanca.", "ar": "ده (مذكر) لونه أسود، ودي (مؤنث) لونها أبيض."},
        {"es": "azul claro / azul oscuro (أو azul marino = كحلي)", "ar": "أزرق فاتح (claro) / أزرق غامق (oscuro) / كحلي (azul marino)."},
        {"es": "Esta puerta es de color gris oscuro.", "ar": "حيلة ذكية: لو قلت «es de color...» يظل اللون بعدها مذكر مفرد دائماً مهما كان الشيء!"},
    ],
    "quiz": [
        {"q": "كيف تقول: «هذا البيت لونه أبيض» (casa مؤنثة!)؟", "answer": "Esta casa es blanca.", "options": ["Esta casa es blanca.", "Este casa es blanco.", "Esta casa es blanco.", "Esto casa es blancas."]},
        {"q": "كيف تقول: «هذه السيارة لونها أسود» (carro مذكر!)؟", "answer": "Este carro es negro.", "options": ["Este carro es negro.", "Esta carro es negra.", "Este carro es negra.", "Estos carro es negro."]},
        {"q": "كيف تقول: «هذا القميص لونه أزرق» (camisa مؤنثة — انتبه للون azul!)؟", "answer": "Esta camisa es azul.", "options": ["Esta camisa es azul.", "Esta camisa es azula.", "Este camisa es azulo.", "Estas camisa son azules."]},
        {"q": "كيف تسأل بالإسبانية: «ده لونه إيه؟»؟", "answer": "¿De qué color es esto?", "options": ["¿De qué color es esto?", "¿Qué color está este?", "¿Cómo color es esta?", "¿Cuál blanco es esto?"]},
        {"q": "ما اللون الشائع في المكسيك لقول «بني»؟ (هذه الجزمة لونها بني)", "answer": "Estos zapatos son cafés.", "options": ["Estos zapatos son cafés.", "Estos zapatos son cafos.", "Estas zapatos son café.", "Este zapatos es café."]},
        {"q": "كيف تقول: «أزرق غامق / كحلي» و«أخضر فاتح»؟", "answer": "azul oscuro / verde claro", "options": ["azul oscuro / verde claro", "oscuro azul / claro verde", "azul negro / verde blanco", "azula oscura / verda clara"]},
        {"q": "اختر الوصف الصحيح للجمع المؤنث: «هذه الحوائط بيضاء» (las paredes مؤنث جمع):", "answer": "Estas paredes son blancas.", "options": ["Estas paredes son blancas.", "Estos paredes son blancos.", "Estas paredes son blanco.", "Esta paredes es blanca."]},
        {"q": "كيف تقول: «ده لونه أحمر ودي لونها صفراء»؟", "answer": "Este es rojo y esta es amarilla.", "options": ["Este es rojo y esta es amarilla.", "Esta es rojo y este es amarillo.", "Esto es roja y esto es amarillo.", "Este está roja y esta está amarillo."]},
    ],
}

# ---------------------------------------------------------------------------
# 7. DAYS, WEEKS, MONTHS, YEARS & CLOCK TIME (الأيام، الأسابيع، الشهور، السنين، والساعة)
# ---------------------------------------------------------------------------
CALENDAR_TIME_DATA: Dict = {
    "intro_ar": (
        "كل أساسيات الزمن والتقويم والساعة التي تحتاجها يومياً في المعيشة والشغل والمواعيد:\n"
        "• **قاعدة الأيام الذهبية:** أيام الأسبوع كلها **مذكرة** وتكتب بحرف صغير، ولا نقول `en lunes` أبداً! بل نقول **`el lunes`** (يوم الاثنين) و **`los lunes`** (كل يوم اثنين) و **`este lunes`** (الاثنين ده).\n"
        "• **قاعدة الشهور والسنين:** مع الشهور والسنين نستخدم **`en`**: `en mayo` (في شهر مايو)، `en dos mil veintisiete` (في سنة 2027).\n"
        "• **قاعدة الساعة:** الساعة الواحدة مفرد (**`Es la una`**)، ومن الساعة 2 إلى 12 جمع (**`Son las dos / Son las cinco`**)."
    ),
    "days_of_week": [
        {"es": "el lunes (este lunes / los lunes)", "ar": "الاثنين (هذا الاثنين / كل يوم اثنين)"},
        {"es": "el martes", "ar": "الثلاثاء"},
        {"es": "el miércoles", "ar": "الأربعاء"},
        {"es": "el jueves", "ar": "الخميس"},
        {"es": "el viernes", "ar": "الجمعة"},
        {"es": "el sábado", "ar": "السبت"},
        {"es": "el domingo (el fin de semana)", "ar": "الأحد (عطلة نهاية الأسبوع)"},
    ],
    "months_and_seasons": [
        {"es": "enero • febrero • marzo", "ar": "يناير • فبراير • مارس (الربع الأول)"},
        {"es": "abril • mayo • junio", "ar": "أبريل • مايو • يونيو (الربع الثاني)"},
        {"es": "julio • agosto • septiembre", "ar": "يوليو • أغسطس • سبتمبر (الربع الثالث)"},
        {"es": "octubre • noviembre • diciembre", "ar": "أكتوبر • نوفمبر • ديسمبر (الربع الرابع)"},
        {"es": "la primavera • el verano • el otoño • el invierno", "ar": "الربيع • الصيف • الخريف • الشتاء (الفصول الأربعة)"},
    ],
    "weeks_years_dates": [
        {"es": "esta semana / la semana pasada / la próxima semana", "ar": "هذا الأسبوع / الأسبوع اللي فات / الأسبوع الجاي"},
        {"es": "hace dos semanas / en tres semanas", "ar": "من أسبوعين / كمان ثلاث أسابيع"},
        {"es": "este mes / este año (dos mil veintiséis — 2026)", "ar": "هذا الشهر / هذه السنة (ألفين وستة وعشرين)"},
        {"es": "el próximo año (dos mil veintisiete — 2027)", "ar": "السنة الجاية (ألفين وسبعة وعشرين)"},
        {"es": "Hoy es primero de mayo.", "ar": "النهارده أول مايو (اليوم الأول يُسمى primero، وباقي الأيام بالأرقام العادية!)."},
        {"es": "Mi cita es el quince de octubre a las cuatro.", "ar": "موعدي يوم 15 أكتوبر الساعة أربعة."},
    ],
    "clock_expressions": [
        {"es": "¿Qué hora es? — Es la una en punto.", "ar": "الساعة كام؟ — الساعة واحدة بالضبط (مفرد مع الواحدة فقط!)."},
        {"es": "Son las tres y media de la tarde.", "ar": "الساعة ثلاثة ونصف عصراً."},
        {"es": "Son las ocho y cuarto (ocho y quince) de la mañana.", "ar": "الساعة ثمانية وربع صباحاً."},
        {"es": "Faltan quince para las seis / Son las seis menos cuarto.", "ar": "الساعة ستة إلا ربع (في المكسيك وأمريكا يقولون كثيراً: Faltan quince para las...)."},
        {"es": "¿A qué hora es la reunión? — A las diez de la mañana.", "ar": "الساعة كام الاجتماع؟ — في الساعة العاشرة صباحاً (`a las...`)."},
        {"es": "al mediodía / a la medianoche", "ar": "في وقت الظهر (12 ظهراً) / في منتصف الليل (12 ليلاً)."},
    ],
    "quiz": [
        {"q": "كيف تقول: «نتقابل يوم الاثنين» (انتبه: لا نستخدم en مع الأيام!)؟", "answer": "Nos vemos el lunes.", "options": ["Nos vemos el lunes.", "Nos vemos en lunes.", "Nos vemos la lunes.", "Nos vemos a lunes."]},
        {"q": "كيف تقول: «كل يوم جمعة بشتغل من البيت»؟", "answer": "Los viernes trabajo desde casa.", "options": ["Los viernes trabajo desde casa.", "Las viernes trabajo desde casa.", "En viernes trabajo desde casa.", "Un viernes trabajo."]},
        {"q": "كيف تقول: «الساعة واحدة ونص»؟", "answer": "Es la una y media.", "options": ["Es la una y media.", "Son las una y media.", "Está la una y media.", "Es el uno y medio."]},
        {"q": "كيف تقول: «الساعة أربعة بالضبط بعد الضهر»؟", "answer": "Son las cuatro en punto de la tarde.", "options": ["Son las cuatro en punto de la tarde.", "Es la cuatro en punto de la tarde.", "Están las cuatro de la tarde.", "Son los cuatros en punto."]},
        {"q": "كيف تقول باللهجة المكسيكية الطبيعية: «الساعة خمسة إلا ربع»؟", "answer": "Faltan quince para las cinco.", "options": ["Faltan quince para las cinco.", "Sobran quince con cinco.", "Son las cinco más cuarto.", "Es la cinco sin quince."]},
        {"q": "كيف تقول: «في شهر أغسطس سنة 2027»؟", "answer": "en agosto de dos mil veintisiete", "options": ["en agosto de dos mil veintisiete", "el agosto a dos mil veintisiete", "por agosto con veinte siete", "a agosto del dos cientos siete"]},
        {"q": "كيف تقول: «أول يوم في شهر يناير»؟", "answer": "el primero de enero", "options": ["el primero de enero", "el uno día en enero", "la primera enero", "en uno enero"]},
        {"q": "كيف تشير للأسبوع والشهر والسنة الحالية بأسماء الإشارة الصحيحة؟", "answer": "esta semana, este mes y este año", "options": ["esta semana, este mes y este año", "este semana, esta mes y esta año", "esto semana, esto mes y esto año", "estas semana, estos mes y estos año"]},
    ],
}


def get_grammar_essentials_bundle() -> Dict:
    return {
        "demonstratives": DEMONSTRATIVES_DATA,
        "possessives": POSSESSIVES_DATA,
        "tu_te_pronouns": TU_TE_PRONOUNS_DATA,
        "ser_estar": SER_ESTAR_DATA,
        "prepositions_spatial": PREPOSITIONS_SPATIAL_DATA,
        "connectors_basics": CONNECTORS_BASICS_DATA,
        "colors_gender": COLORS_GENDER_DATA,
        "calendar_time": CALENDAR_TIME_DATA,
    }


if __name__ == "__main__":
    b = get_grammar_essentials_bundle()
    assert len(b["demonstratives"]["distance_groups"]) == 3
    assert len(b["demonstratives"]["gender_guide"]) == 3
    assert len(b["possessives"]["before_noun_table"]) == 6
    assert len(b["possessives"]["after_noun_table"]) == 5
    assert len(b["tu_te_pronouns"]["families"]) == 4
    assert len(b["tu_te_pronouns"]["quiz"]) == 12
    assert len(b["ser_estar"]["meaning_changers"]) == 6
    assert len(b["prepositions_spatial"]["prepositions"]) == 10
    assert len(b["prepositions_spatial"]["spatial_words"]) == 15
    assert len(b["connectors_basics"]["connectors"]) == 15
    assert len(b["colors_gender"]["changing_colors"]) == 6
    assert len(b["calendar_time"]["days_of_week"]) == 7
    print("VERIFIED GRAMMAR ESSENTIALS BUNDLE (8 PILLARS) OK!")
