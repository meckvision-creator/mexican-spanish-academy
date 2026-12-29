# -*- coding: utf-8 -*-
"""
1) The 6 Essential Spanish Tenses Explained Thoroughly in Arabic with Conjugation Rules,
   Signal Words, Mexican Spanish Tips, Real Examples, and Practice Quizzes:
     1. المضارع البسيط (Presente)
     2. المضارع المستمر (Presente Continuo)
     3. الماضي البسيط (Pretérito Indefinido)
     4. المستقبل (Futuro Simple + Ir a + Infinitivo)
     5. المضارع التام (Pretérito Perfecto)
     6. الماضي التام (Pluscuamperfecto)

2) Top 15 Lingo-Style Conversational Sentence Patterns (قوالب المحادثة الذهبية)
   including 'Cuando termine el trabajo, voy a...', 'Si yo fuera tú...', etc.
"""

from typing import Dict, List

TENSES_LESSONS: List[Dict] = [
    {
        "id": "presente",
        "num": 1,
        "title_ar": "1. المضارع البسيط",
        "title_es": "El Presente de Indicativo",
        "tagline_ar": "زمن الحقائق والعادات اليومية والمحادثة المباشرة",
        "summary_ar": (
            "يُستخدم المضارع البسيط في الإسبانية للتعبير عن العادات اليومية، والحقائق العامة، "
            "وما يحدث في الفترة الحالية، بل ويُستخدم أيضاً في المحادثة المكسيكية للتعبير عن مستقبل قريب مؤكد (مثل: Mañana trabajo = بكرة عندي شغل)."
        ),
        "when_to_use_ar": [
            "العادات والروتين اليومي: Todos los días desayuno a las ocho (كل يوم بفطر الساعة 8).",
            "الحقائق والمعلومات الثابتة: Vivo en México y hablo español (أعيش في المكسيك وأتحدث الإسبانية).",
            "الحالة الراهنة والمشاعر: Tengo hambre / Estoy muy contento (أنا جعان / أنا مبسوط جداً).",
            "المواعيد القريبة المؤكدة: Mañana salimos temprano (بكرة خارجين بدري).",
        ],
        "formula_ar": "احذف نهاية المصدر (-ar أو -er أو -ir) وأضف نهاية الضمير المناسبة:",
        "endings_table": [
            {"pronoun": "Yo (أنا)", "ar": "-o (hablo)", "er": "-o (como)", "ir": "-o (vivo)"},
            {"pronoun": "Tú (أنتَ/أنتِ)", "ar": "-as (hablas)", "er": "-es (comes)", "ir": "-es (vives)"},
            {"pronoun": "Él / Ella / Usted (هو/هي/حضرتك)", "ar": "-a (habla)", "er": "-e (come)", "ir": "-e (vive)"},
            {"pronoun": "Nosotros/as (نحن)", "ar": "-amos (hablamos)", "er": "-emos (comemos)", "ir": "-imos (vivimos)"},
            {"pronoun": "Ustedes / Ellos/as (أنتم/هم)", "ar": "-an (hablan)", "er": "-en (comen)", "ir": "-en (viven)"},
        ],
        "irregulars_note_ar": (
            "انتبه إلى 3 مجموعات شائعة في المضارع: (1) أفعال شاذة في Yo فقط مثل: tengo, hago, pongo, salgo, digo, conozco, sé, veo, doy. "
            "(2) أفعال يتغير جذرها في جميع الضمائر ما عدا Nosotros مثل: quiero (e→ie), puedo (o→ue), pido (e→i). "
            "(3) أفعال شاذة بالكامل مثل: ser (soy, eres, es...), estar (estoy, estás...), ir (voy, vas, va...)."
        ),
        "markers": [
            ("hoy", "اليوم"),
            ("ahora / ahorita", "الآن / دلوقتي (مكسيكي)"),
            ("siempre", "دائماً"),
            ("todos los días", "كل يوم"),
            ("a veces", "أحياناً"),
            ("normalmente", "عادةً"),
        ],
        "mx_tip_ar": "في المكسيك كلمة (Ahorita) شائعة جداً مع المضارع، وقد تعني «حالاً دلوقتي» أو «بعد شوية صغيرين» حسب نبرة الصوت!",
        "examples": [
            {"es": "Yo platico con mi familia todas las noches.", "ar": "أنا بدردش مع عيلتي كل ليلة."},
            {"es": "¿A qué hora abren las tiendas aquí?", "ar": "الساعة كام بتفتح المحلات هنا؟"},
            {"es": "Mi hermano maneja muy bien en la ciudad.", "ar": "أخويا بيسوق كويس جداً في المدينة."},
            {"es": "Nosotros trabajamos de lunes a viernes.", "ar": "إحنا بنشتغل من الاتنين للجمعة."},
            {"es": "Ustedes hablan español muy claro.", "ar": "أنتم بتتكلموا إسباني واضح جداً."},
            {"es": "No entiendo esta palabra, ¿qué significa?", "ar": "مش فاهم الكلمة دي، معناها إيه؟"},
        ],
        "quiz": [
            {"q": "ما التصريف الصحيح للفعل (Comer) مع الضمير (Nosotros) في المضارع؟", "options": ["comemos", "comimos", "comen", "como"], "answer": "comemos"},
            {"q": "اختر التصريف الصحيح: Yo ___ (tener) mucho trabajo hoy.", "options": ["tengo", "tienes", "teno", "tuve"], "answer": "tengo"},
            {"q": "ما تصريف الفعل المكسيكي (Platicar) مع (Ustedes) في المضارع؟", "options": ["platican", "platicamos", "platicas", "platiqué"], "answer": "platican"},
            {"q": "اختر التصريف الصحيح لفعل تغيّر الجذر: Ella ___ (querer) aprender español.", "options": ["quiere", "queres", "quero", "quieren"], "answer": "quiere"},
        ],
    },
    {
        "id": "continuo",
        "num": 2,
        "title_ar": "2. المضارع المستمر",
        "title_es": "El Presente Continuo (Estar + Gerundio)",
        "tagline_ar": "ما يحدث في هذه اللحظة بالضبط أمام عينيك",
        "summary_ar": (
            "يُستخدم المضارع المستمر للتأكيد على أن الحدث يجري الآن وفي هذه اللحظة تحديداً (أنا بآكل دلوقتي، هو نايم دلوقتي). "
            "ملاحظة مهمة: في الإسبانية لا نستخدم المضارع المستمر للمستقبل كما في الإنجليزية، بل نستخدمه فقط لما يحدث الآن!"
        ),
        "when_to_use_ar": [
            "حدث يقع في نفس لحظة الكلام: Estoy cocinando la cena ahorita (أنا بطبخ العشاء دلوقتي).",
            "حدث مستمر مؤقتاً في هذه الفترة: Este mes estoy leyendo un libro muy bueno (الشهر ده بقرأ كتاب حلو قوي).",
        ],
        "formula_ar": "تصريف الفعل المساعد Estar في المضارع + صيغة الـ Gerundio (-ando لأفعال -ar، و -iendo لأفعال -er/-ir):",
        "endings_table": [
            {"pronoun": "Yo", "ar": "estoy hablando", "er": "estoy comiendo", "ir": "estoy escribiendo"},
            {"pronoun": "Tú", "ar": "estás hablando", "er": "estás comiendo", "ir": "estás escribiendo"},
            {"pronoun": "Él / Ella / Usted", "ar": "está hablando", "er": "está comiendo", "ir": "está escribiendo"},
            {"pronoun": "Nosotros/as", "ar": "estamos hablando", "er": "estamos comiendo", "ir": "estamos escribiendo"},
            {"pronoun": "Ustedes / Ellos/as", "ar": "están hablando", "er": "están comiendo", "ir": "están escribiendo"},
        ],
        "irregulars_note_ar": (
            "أهم صيغ الـ Gerundio غير القياسية التي يجب حفظها: "
            "dormir → durmiendo (نائم)، morir → muriendo، pedir → pidiendo، servir → sirviendo، seguir → siguiendo، "
            "decir → diciendo، venir → viniendo، poder → pudiendo، leer → leyendo، oír → oyendo، ir → yendo، reír → riendo. "
            "ومع الأفعال الانعكاسية يمكنك وضع الضمير قبل estar (مثل: Me estoy bañando) أو في آخر الـ gerundio (مثل: Estoy bañándome)."
        ),
        "markers": [
            ("en este momento", "في هذه اللحظة"),
            ("ahorita mismo", "دلوقتي حالاً (مكسيكي)"),
            ("justo ahora", "الآن بالضبط"),
            ("todavía", "ما زال / لسه"),
        ],
        "mx_tip_ar": "في المكسيك يُستخدم أيضاً الفعل (Andar + Gerundio) بشكل ودي جداً بمعنى «قاعد بعمل كذا / بدوّر على كذا»، مثل: Ando buscando trabajo (بدور على شغل).",
        "examples": [
            {"es": "Espérame tantito, estoy manejando.", "ar": "استناني شوية صغيرة، أنا بسوق دلوقتي."},
            {"es": "¿Qué estás haciendo ahorita?", "ar": "بتعمل إيه دلوقتي؟"},
            {"es": "Los niños están durmiendo en su cuarto.", "ar": "الأطفال نايمين في أوضتهم دلوقتي."},
            {"es": "Estamos esperando el autobús en la esquina.", "ar": "إحنا مستنيين الأتوبيس على الناصية."},
            {"es": "Me estoy arreglando para salir a cenar.", "ar": "بتجهز دلوقتي عشان أخرج أتعشى."},
            {"es": "Ella está leyendo un mensaje en su celular.", "ar": "هي بتقرأ رسالة على موبايلها حالياً."},
        ],
        "quiz": [
            {"q": "كيف نقول «أنا آكل الآن» بالمضارع المستمر؟", "options": ["Estoy comiendo", "Estoy comando", "Soy comiendo", "Como estando"], "answer": "Estoy comiendo"},
            {"q": "ما صيغة المضارع المستمر الصحيحة للفعل (Dormir) مع (Él)؟", "options": ["está durmiendo", "está dormiendo", "es durmiendo", "están durmiendo"], "answer": "está durmiendo"},
            {"q": "أكمل الجملة: Nosotros ___ (leer) el menú.", "options": ["estamos leyendo", "estamos leiendo", "están leyendo", "somos leyendo"], "answer": "estamos leyendo"},
            {"q": "ما صيغة المضارع المستمر للفعل الانعكاسي (Bañarse) مع (Yo)؟", "options": ["me estoy bañando", "me estoy bañiendo", "te estás bañando", "se está bañando"], "answer": "me estoy bañando"},
        ],
    },
    {
        "id": "preterito",
        "num": 3,
        "title_ar": "3. الماضي البسيط",
        "title_es": "El Pretérito Indefinido",
        "tagline_ar": "الزمن رقم 1 في المكسيك لحكاية كل ما حدث وانتهى في الماضي",
        "summary_ar": (
            "الماضي البسيط (Pretérito) هو الملك المتوّج للماضي في اللهجة المكسيكية! على عكس إسبانيا التي تكثر من (he comido) لأحداث اليوم، "
            "يستخدم المكسيكيون الماضي البسيط (comí, fui, platiqué) لكل حدث تم وانتهى سواء قبل خمس دقائق أو قبل عشر سنوات."
        ),
        "when_to_use_ar": [
            "أحداث تمت وانتهت في وقت محدد: Ayer cené con mis amigos (إمبارح اتعشيت مع أصحابي).",
            "سلسلة أحداث متتابعة في الماضي: Me levanté, me bañé y salí a trabajar (صحيت، استحميت، وخرجت للشغل).",
            "حدث وقع مرة محددة أو استغرق مدة وانتهى: Viví tres años en Guadalajara (عشت 3 سنين في غوادالاخارا - وانتهى ذلك).",
        ],
        "formula_ar": "لاحظ أن أفعال (-er) و (-ir) تشترك في نفس النهايات تماماً في الماضي البسيط! وانتبه لعلامات النبرة (التيلدي) على Yo و Él:",
        "endings_table": [
            {"pronoun": "Yo", "ar": "-é (hablé)", "er": "-í (comí)", "ir": "-í (viví)"},
            {"pronoun": "Tú", "ar": "-aste (hablaste)", "er": "-iste (comiste)", "ir": "-iste (viviste)"},
            {"pronoun": "Él / Ella / Usted", "ar": "-ó (habló)", "er": "-ió (comió)", "ir": "-ió (vivió)"},
            {"pronoun": "Nosotros/as", "ar": "-amos (hablamos)", "er": "-imos (comimos)", "ir": "-imos (vivimos)"},
            {"pronoun": "Ustedes / Ellos/as", "ar": "-aron (hablaron)", "er": "-ieron (comieron)", "ir": "-ieron (vivieron)"},
        ],
        "irregulars_note_ar": (
            "سر إتقان شواذ الماضي البسيط هو حفظ «الجذور الخاصة» التي تأخذ كلها نفس النهايات بدون أي تيلدي (-e, -iste, -o, -imos, -ieron): "
            "tener→tuv- (tuve, tuvo)، estar→estuv-، poder→pud-، poner→pus-، saber→sup-، hacer→hic-/hizo، querer→quis-، venir→vin-، "
            "decir→dij- (dijeron)، traer→traj- (trajeron). بالإضافة إلى الثنائي الشهير: ser و ir يشتركان في نفس الماضي: (fui, fuiste, fue, fuimos, fueron)!"
        ),
        "markers": [
            ("ayer", "أمس / إمبارح"),
            ("anoche", "ليلة أمس"),
            ("hace dos días", "منذ يومين"),
            ("la semana pasada", "الأسبوع الماضي"),
            ("el año pasado", "السنة الماضية"),
            ("esta mañana", "هذا الصباح"),
        ],
        "mx_tip_ar": "في المكسيك لا تقل أبداً (comistes) أو (fuistes) بإضافة حرف s في آخر تصريف Tú؛ الصواب الفصيح والأنيق هو (comiste) و (fuiste). وملاحظة سريعة: للوصف في الماضي أو العادات القديمة («كنت ألعب كل يوم») يُستخدم زمن الماضي الناقص Imperfecto (jugaba, comía, era).",
        "examples": [
            {"es": "Ayer platiqué mucho con mi jefe.", "ar": "إمبارح اتكلمت كتير مع مديري (لاحظ c→qu مع Yo)."},
            {"es": "Anoche fuimos al cine y vimos una película muy buena.", "ar": "إمبارح بالليل رحنا السينما وشفنا فيلم حلو قوي."},
            {"es": "¿A qué hora llegaste a tu casa?", "ar": "الساعة كام وصلت بيتك؟"},
            {"es": "No pude contestarte porque tuve una junta.", "ar": "ما قدرتش أرد عليك لأن كان عندي اجتماع."},
            {"es": "Ella me dijo toda la verdad.", "ar": "هي قالت لي الحقيقة كلها."},
            {"es": "Ellos pagaron la cuenta en efectivo.", "ar": "هم دفعوا الحساب كاش."},
        ],
        "quiz": [
            {"q": "ما تصريف الفعل (Ir = يذهب) مع الضمير (Yo) في الماضي البسيط؟", "options": ["fui", "fue", "iba", "iré"], "answer": "fui"},
            {"q": "ما تصريف الفعل (Hacer) مع (Él) في الماضي البسيط؟", "options": ["hizo", "hice", "hació", "hicieron"], "answer": "hizo"},
            {"q": "انتبه للتعديل الإملائي: Yo ___ (llegar) temprano hoy.", "options": ["llegué", "llegé", "llego", "llegaste"], "answer": "llegué"},
            {"q": "أكمل الجملة: Ustedes ___ (comer) en ese restaurante ayer.", "options": ["comieron", "comimos", "comiste", "comerán"], "answer": "comieron"},
        ],
    },
    {
        "id": "futuro",
        "num": 4,
        "title_ar": "4. المستقبل (البسيط والقريب)",
        "title_es": "El Futuro Simple (y Futuro Próximo: Ir + a + Inf.)",
        "tagline_ar": "أسهل أزمنة الإسبانية للتخطيط والوعود والتوقعات",
        "summary_ar": (
            "في الإسبانية المكسيكية لديك طريقتان رائعتان للمستقبل: "
            "(1) المستقبل القريب اليومي (Voy a + الفعل بالمصدر) للخطط والنوايا اليومية (Voy a estudiar = هذاكر)، "
            "و(2) المستقبل البسيط (Futuro Simple: estudiaré) للوعود، والتوقعات، والكلام الرسمي، والاحتمالات!"
        ),
        "when_to_use_ar": [
            "الوعود والقرارات المؤكدة: Te prometo que llegaré a tiempo (أوعدك إني هوصل في الميعاد).",
            "التنبؤات والتوقعات المستقبلية: El próximo año viajaré por todo México (السنة الجاية هسافر في أنحاء المكسيك).",
            "التخمين في الحاضر (استخدام ذكي جداً!): ¿Dónde estará Juan? - Estará en el tráfico (يا ترى خوان فين؟ - تلاقيه في الزحمة).",
        ],
        "formula_ar": "أسهل قاعدة في اللغة الإسبانية! لا نحذف شيئاً من الفعل القياسي، بل نبقي المصدر كاملاً (-ar / -er / -ir) ونضيف نفس النهايات الموحدة:",
        "endings_table": [
            {"pronoun": "Yo", "ar": "hablaré", "er": "comeré", "ir": "viviré"},
            {"pronoun": "Tú", "ar": "hablarás", "er": "comerás", "ir": "vivirás"},
            {"pronoun": "Él / Ella / Usted", "ar": "hablará", "er": "comerá", "ir": "vivirá"},
            {"pronoun": "Nosotros/as", "ar": "hablaremos", "er": "comeremos", "ir": "viviremos"},
            {"pronoun": "Ustedes / Ellos/as", "ar": "hablarán", "er": "comerán", "ir": "vivirán"},
        ],
        "irregulars_note_ar": (
            "يوجد 12 فعلاً فقط يتغير جذرها في المستقبل ثم تأخذ نفس النهايات (-é, -ás, -á, -emos, -án): "
            "tener→tendré، poner→pondré، salir→saldré، venir→vendré، valer→valdré، "
            "poder→podré، saber→sabré، caber→cabré، haber→habré، querer→querré، "
            "hacer→haré، decir→diré!"
        ),
        "markers": [
            ("mañana", "غداً / بكرة"),
            ("pasado mañana", "بعد بكرة"),
            ("la próxima semana", "الأسبوع القادم"),
            ("el mes que viene", "الشهر الجاي"),
            ("pronto", "قريباً"),
            ("algún día", "يوماً ما"),
        ],
        "mx_tip_ar": "في الحديث اليومي في المكسيك، جملة (Voy a comer) شائعة أكثر من (Comeré) عند الكلام عن خطط اليوم، لكن كلاهما مفهوم ومستخدم يومياً، خاصةً في الوعود والكتابة!",
        "examples": [
            {"es": "Mañana te marcaré temprano para confirmar.", "ar": "بكرة هتصل بيك بدري عشان أأكد."},
            {"es": "¿Qué harás este fin de semana?", "ar": "هتعمل إيه في إجازة نهاية الأسبوع دي؟"},
            {"es": "Nosotros tendremos lista la presentación el lunes.", "ar": "إحنا هنكون مجهزين العرض يوم الاتنين."},
            {"es": "Ellos no podrán venir a la reunión.", "ar": "هم مش هيقدروا ييجوا الاجتماع."},
            {"es": "Algún día hablaré español como un mexicano.", "ar": "في يوم من الأيام هتكلم إسباني زي المكسيكيين."},
            {"es": "Te diré la respuesta en cuanto sepa algo.", "ar": "هقول لك الإجابة أول ما أعرف حاجة."},
        ],
        "quiz": [
            {"q": "ما تصريف الفعل (Tener) مع (Yo) في المستقبل البسيط؟", "options": ["tendré", "teneré", "tuvé", "tengo"], "answer": "tendré"},
            {"q": "ما تصريف الفعل (Hacer) مع (Tú) في المستقبل؟", "options": ["harás", "hacerás", "hiciste", "hará"], "answer": "harás"},
            {"q": "أكمل الجملة: Nosotros ___ (vivir) en Monterrey el próximo año.", "options": ["viviremos", "vivimos", "vivirán", "viviré"], "answer": "viviremos"},
            {"q": "ما تصريف الفعل (Decir) مع (Ellos) في المستقبل؟", "options": ["dirán", "decirán", "dijeron", "dicen"], "answer": "dirán"},
        ],
    },
    {
        "id": "perfecto",
        "num": 5,
        "title_ar": "5. المضارع التام",
        "title_es": "El Pretérito Perfecto Compuesto (Haber + Participio)",
        "tagline_ar": "زمن الخبرات الحياتية والأحداث الممتدة حتى اللحظة الحالية",
        "summary_ar": (
            "يعادل (Have / Has + P.P) في الإنجليزية. في اللهجة المكسيكية له وظيفة دقيقة ومميزة جداً: "
            "يُستخدم للتحدث عن **خبرات حياتك حتى الآن** («هل سبق أن زرت كذا؟»، «عمري ما جربت كذا»)، "
            "أو عن أمر بدأ في الماضي وما زال مستمراً أو مفتوحاً حتى لحظتنا هذه (مثل: Últimamente he trabajado mucho = الفترة الأخيرة اشتغلت كتير)."
        ),
        "when_to_use_ar": [
            "الخبرات والتجارب الحياتية (سبق لي / لم يسبق لي): ¿Alguna vez has probado el mole? (عمرك جربت أكلة المولي؟).",
            "فترات زمنية ما زالت مفتوحة ومستمرة للآن: Este año hemos ahorrado bastante (السنة دي وفرنا مبلغ كويس - والسنة لم تنتهِ بعد).",
            "شيء لم يحدث حتى هذه اللحظة مع (todavía no): Todavía no ha llegado el paquete (لسه الطرد ما وصلش لحد دلوقتي).",
        ],
        "formula_ar": "تصريف الفعل المساعد Haber في المضارع (he, has, ha, hemos, han) + اسم المفعول الثابت (Participio: -ado لأفعال -ar، و -ido لأفعال -er/-ir):",
        "endings_table": [
            {"pronoun": "Yo", "ar": "he hablado", "er": "he comido", "ir": "he vivido"},
            {"pronoun": "Tú", "ar": "has hablado", "er": "has comido", "ir": "has vivido"},
            {"pronoun": "Él / Ella / Usted", "ar": "ha hablado", "er": "ha comido", "ir": "ha vivido"},
            {"pronoun": "Nosotros/as", "ar": "hemos hablado", "er": "hemos comido", "ir": "hemos vivido"},
            {"pronoun": "Ustedes / Ellos/as", "ar": "han hablado", "er": "han comido", "ir": "han vivido"},
        ],
        "irregulars_note_ar": (
            "احفظ أشهر 10 أسماء مفعول شاذة (Participios Irregulares) لأنك ستستخدمها هنا وفي الماضي التام أيضاً: "
            "hacer → hecho (فَعَل)، decir → dicho (قال)، ver → visto (رأى)، escribir → escrito (كتب)، "
            "abrir → abierto (فتح)، poner → puesto (وضع)، volver → vuelto (عاد)، romper → roto (كسر)، "
            "morir → muerto (مات)، descubrir → descubierto (اكتشف). ملاحظة: اسم المفعول بعد haber لا يتغير أبداً لا بتأنيث ولا بجمع!"
        ),
        "markers": [
            ("alguna vez", "في أي وقت سبق / عمرك..."),
            ("nunca", "أبداً / عمري ما..."),
            ("ya", "بالفعل / خلاص"),
            ("todavía no", "ليس بعد / لسه"),
            ("últimamente", "في الآونة الأخيرة"),
            ("este mes / este año", "هذا الشهر / هذه السنة"),
        ],
        "mx_tip_ar": "انتبه لهذا الفرق الذهبي: لو سألت مكسيكياً عن فطوره هذا الصباح سيقول بالماضي البسيط (¿Ya desayunaste?)، لكن لو سألته عن تجربة في حياته سيقول بالمضارع التام (¿Has ido a Chiapas? = عمرك رحت تشياباس؟)!",
        "examples": [
            {"es": "¿Alguna vez has visitado las pirámides de Teotihuacán?", "ar": "هل سبق لك زيارة أهرامات تيوتيهواكان؟"},
            {"es": "Nunca he comido chapulines, pero quiero probarlos.", "ar": "عمري ما أكلت الجراد المحمص، بس عايز أجربه."},
            {"es": "Últimamente he estado muy ocupado en el trabajo.", "ar": "الفترة الأخيرة كنت مشغول جداً في الشغل."},
            {"es": "Todavía no hemos hecho la reservación.", "ar": "لسه ما عملناش الحجز لحد دلوقتي."},
            {"es": "¿Qué has dicho? No te escuché bien.", "ar": "قلت إيه؟ ما سمعتكش كويس."},
            {"es": "Ella ha escrito tres libros muy interesantes.", "ar": "هي كتبت ثلاثة كتب شيقة جداً."},
        ],
        "quiz": [
            {"q": "ما اسم المفعول الشاذ الصحيح للفعل (Hacer)؟: Yo ya lo he ___.", "options": ["hecho", "hacido", "hizo", "haciendo"], "answer": "hecho"},
            {"q": "أكمل الجملة: ¿Alguna vez tú ___ (ver) esa película?", "options": ["has visto", "ha visto", "has vido", "he visto"], "answer": "has visto"},
            {"q": "ما التركيب الصحيح لـ «نحن لم نكتب بعد»؟", "options": ["Todavía no hemos escrito", "Todavía no habemos escribido", "Todavía no han escrito", "Todavía no hemos escribido"], "answer": "Todavía no hemos escrito"},
            {"q": "اختر الفعل المساعد الصحيح مع (Ustedes): Ustedes ___ trabajado mucho.", "options": ["han", "hemos", "ha", "has"], "answer": "han"},
        ],
    },
    {
        "id": "pluscuamperfecto",
        "num": 6,
        "title_ar": "6. الماضي التام",
        "title_es": "El Pretérito Pluscuamperfecto (Había + Participio)",
        "tagline_ar": "ماضٍ قبل الماضي: «كنتُ قد فعلتُ كذا قبل أن يحدث كذا»",
        "summary_ar": (
            "يعادل (Had + P.P) في الإنجليزية، ومعناه بالعربية واضح جداً: **«كنت قد فعلت كذا»** قبل نقطة أخرى في الماضي. "
            "مثلاً: «لما وصلت المحطة، القطار كان قد غادر بالفعل» — المغادرة حدثت أولاً (ماضي تام: había salido) قبل الوصول (ماضي بسيط: llegué)."
        ),
        "when_to_use_ar": [
            "حدث سبق حدثاً آخر في الماضي: Cuando llegué a la fiesta, Juan ya se había ido (لما وصلت الحفلة، خوان كان مشي خلاص).",
            "تجربة لم تكن قد حدثت أبداً قبل لحظة معينة في الماضي: Antes de ir a México, nunca había probado tacos reales (قبل ما أروح المكسيك، ما كنتش جربت تاكو أصلي أبداً).",
        ],
        "formula_ar": "تصريف الفعل المساعد Haber في الماضي المستمر (había, habías, había, habíamos, habían) + نفس اسم المفعول (Participio: -ado / -ido أو الشواذ كـ hecho, visto, dicho):",
        "endings_table": [
            {"pronoun": "Yo", "ar": "había hablado", "er": "había comido", "ir": "había vivido"},
            {"pronoun": "Tú", "ar": "habías hablado", "er": "habías comido", "ir": "habías vivido"},
            {"pronoun": "Él / Ella / Usted", "ar": "había hablado", "er": "había comido", "ir": "había vivido"},
            {"pronoun": "Nosotros/as", "ar": "habíamos hablado", "er": "habíamos comido", "ir": "habíamos vivido"},
            {"pronoun": "Ustedes / Ellos/as", "ar": "habían hablado", "er": "habían comido", "ir": "habían vivido"},
        ],
        "irregulars_note_ar": (
            "خبر سار! لا توجد أي شواذ جديدة هنا إطلاقاً! فهو يستخدم نفس أسماء المفعول تماماً مثل المضارع التام "
            "(abierto, dicho, escrito, hecho, muerto, puesto, roto, visto, vuelto). لاحظ أيضاً أن Yo و Él/Ella/Usted لهما نفس الصيغة: había."
        ),
        "markers": [
            ("cuando + ماضي بسيط... ya...", "عندما حدث كذا... كان قد... بالفعل"),
            ("antes de...", "قبل كذا..."),
            ("todavía no había...", "لم يكن قد... بعد"),
            ("nunca antes había...", "لم يسبق من قبل ذلك أن..."),
        ],
        "mx_tip_ar": "يُستخدم كثيراً في المكسيك أيضاً للاعتذار اللطيف عندما لا تنتبه لشيء: ¡Perdón, no te había visto! (معلش سامحني، ما كنتش شفتك!).",
        "examples": [
            {"es": "Cuando llegué a la casa, ellos ya habían cenado.", "ar": "لما وصلت البيت، هم كانوا اتعشوا خلاص."},
            {"es": "¡Disculpa! No había escuchado mi celular.", "ar": "معذرة! ما كنتش سمعت موبايلي."},
            {"es": "Antes de este curso, nunca había estudiado español.", "ar": "قبل الكورس ده، عمري ما كنت درست إسباني."},
            {"es": "Ella me contó que ya había abierto su propio negocio.", "ar": "هي حكت لي إنها كانت فتحت مشروعها الخاص خلاص."},
            {"es": "Nosotros no habíamos pensado en esa solución.", "ar": "إحنا ما كناش فكرنا في الحل ده."},
            {"es": "¿Ya habías estado en Ciudad de México antes?", "ar": "هل كنت زرت مكسيكو سيتي قبل كده؟"},
        ],
        "quiz": [
            {"q": "أكمل الجملة: Cuando llegué, el avión ya ___ (salir).", "options": ["había salido", "ha salido", "habían salido", "salió había"], "answer": "había salido"},
            {"q": "كيف نقول «ما كنتش شفتك» بالماضي التام؟", "options": ["No te había visto", "No te he vido", "No te había vido", "No te habías visto"], "answer": "No te había visto"},
            {"q": "اختر التصريف الصحيح: Nosotros nunca ___ (comer) ahí antes.", "options": ["habíamos comido", "hemos comido", "habían comido", "había comido"], "answer": "habíamos comido"},
            {"q": "ما الصيغة الصحيحة مع (Ellos) للفعل (Romper) في الماضي التام؟", "options": ["habían roto", "habían rompido", "han roto", "había roto"], "answer": "habían roto"},
        ],
    },
]


SENTENCE_PATTERNS: List[Dict] = [
    {
        "id": 1,
        "title_es": "Cuando termine (el trabajo / de...), voy a + [verbo]",
        "title_ar": "لما أخلص (الشغل / كذا)، هعمل كذا...",
        "rule_ar": (
            "من أشهر قوالب المحادثة في الإسبانية (طريقة Lingo)! السر النحوي الذهبي هنا: عندما نتكلم عن حدث **في المستقبل** بعد كلمة (Cuando = لما/عندما)، "
            "لا نضع الفعل بعدها في المضارع العادي (termino) ولا في المستقبل (terminaré)، بل نستخدم صيغة المنصوب البسيطة (termine = أخلص / llegue = أوصل / salga = أخرج)، "
            "ثم في الجزء الثاني نضع (voy a + الفعل بالمصدر) بكل بساطة!"
        ),
        "variations": [
            {"es": "Cuando termine el trabajo, voy a salir con mis amigos.", "ar": "لما أخلص الشغل، هخرج مع أصحابي."},
            {"es": "Cuando termine el trabajo, voy a hacer la tarea.", "ar": "لما أخلص الشغل، هعمل الواجب."},
            {"es": "Cuando termine el trabajo, voy a ir al gimnasio.", "ar": "لما أخلص الشغل، هروح الجيم."},
            {"es": "Cuando termine el trabajo, voy a descansar en mi casa.", "ar": "لما أخلص الشغل، هرتاح في بيتي."},
            {"es": "Cuando termine el trabajo, te voy a marcar.", "ar": "لما أخلص الشغل، هتصل بيك."},
            {"es": "Cuando termine de comer, voy a lavar los platos.", "ar": "لما أخلص أكل، هغسل الأطباق."},
            {"es": "Cuando termine de estudiar, voy a ver una película.", "ar": "لما أخلص مذاكرة، هشوف فيلم."},
            {"es": "Cuando llegue a la casa, te voy a mandar un mensaje.", "ar": "لما أوصل البيت، هبعت لك رسالة."},
        ],
    },
    {
        "id": 2,
        "title_es": "Si yo fuera tú, + [verbo en -ía]",
        "title_ar": "لو كنت مكانك (If I were you)، كنت عملت كذا...",
        "rule_ar": (
            "القالب الأشهر لإعطاء النصيحة مثل (If I were you, I would...)! نحفظ البداية ثابتة كما هي: (Si yo fuera tú = لو كنت مكانك)، "
            "ثم نأخذ أي فعل بالمصدر ونضيف له نهاية الشرط (-ía) مباشرةً (hablaría, compraría, iría، ومع الشواذ نفس جذر المستقبل: tendría, haría, diría, saldría)!"
        ),
        "variations": [
            {"es": "Si yo fuera tú, hablaría directamente con él.", "ar": "لو كنت مكانك، كنت اتكلمت معاه مباشرة."},
            {"es": "Si yo fuera tú, no compraría ese coche tan caro.", "ar": "لو كنت مكانك، ما كنتش اشتريت العربية الغالية دي."},
            {"es": "Si yo fuera tú, ahorraría un poco más de dinero.", "ar": "لو كنت مكانك، كنت وفرت فلوس أكتر شوية."},
            {"es": "Si yo fuera tú, aceptaría ese nuevo trabajo.", "ar": "لو كنت مكانك، كنت قبلت الشغل الجديد ده."},
            {"es": "Si yo fuera tú, le pediría una disculpa.", "ar": "لو كنت مكانك، كنت اعتذرت له."},
            {"es": "Si yo fuera tú, iría al doctor hoy mismo.", "ar": "لو كنت مكانك، كنت رحت للدكتور النهارده فوراً."},
            {"es": "Si yo fuera tú, no me preocuparía tanto.", "ar": "لو كنت مكانك، ما كنتش قلقت للدرجة دي."},
            {"es": "Si yo fuera tú, aprovecharía esta oportunidad.", "ar": "لو كنت مكانك، كنت استغليت الفرصة دي."},
        ],
    },
    {
        "id": 3,
        "title_es": "Tengo ganas de + [verbo]",
        "title_ar": "نفسي أعمل كذا / عندي رغبة في كذا...",
        "rule_ar": (
            "من أكثر القوالب اليومية في المكسيك للتعبير عما تشتهيه أو ترغب بفعله الآن. فقط ضع (Tengo ganas de) ثم أي فعل في المصدر بدون تصريف! "
            "وللنفي نقول: (No tengo ganas de... = ماليش نفس أعمل كذا)."
        ),
        "variations": [
            {"es": "Tengo ganas de comer unos tacos al pastor.", "ar": "نفسي آكل تاكو أل باستور."},
            {"es": "Tengo ganas de salir a caminar un rato.", "ar": "نفسي أخرج أتمشى شوية."},
            {"es": "Tengo ganas de viajar a la playa este mes.", "ar": "نفسي أسافر للشاطئ الشهر ده."},
            {"es": "Hoy no tengo ganas de cocinar nada.", "ar": "النهارده ماليش نفس أطبخ أي حاجة."},
            {"es": "Tengo muchas ganas de aprender a manejar.", "ar": "عندي رغبة كبيرة أتعلم السواقة."},
            {"es": "Tengo ganas de tomar un café bien caliente.", "ar": "نفسي أشرب قهوة سخنة مظبوطة."},
            {"es": "¿Tienes ganas de ir al cine esta noche?", "ar": "لك نفس تروح السينما الليلة دي؟"},
            {"es": "Tengo ganas de platicar contigo con calma.", "ar": "نفسي أدردش معاك بهدوء."},
        ],
    },
    {
        "id": 4,
        "title_es": "Acabo de + [verbo]",
        "title_ar": "لسه مخلّص / لسه عامل كذا حالاً...",
        "rule_ar": (
            "بدلاً من التفكير في أزمنة معقدة لقول «فعلت كذا للتو»، يستخدم المكسيكيون دائماً (Acabo de + الفعل بالمصدر)! "
            "ومع الضمائر الأخرى: Acabas de (أنت لسه...)، Acaba de (هو/هي لسه...)، Acabamos de (إحنا لسه...)."
        ),
        "variations": [
            {"es": "Acabo de llegar a mi casa hace cinco minutos.", "ar": "أنا لسه واصل بيتي من خمس دقايق."},
            {"es": "Gracias, pero acabo de desayunar.", "ar": "شكراً، بس أنا لسه فاطر حالاً."},
            {"es": "Acabo de ver tu mensaje en WhatsApp.", "ar": "لسه شايف رسالتك على واتساب حالاً."},
            {"es": "Acabo de hablar con el gerente del banco.", "ar": "لسه متكلم مع مدير البنك حالاً."},
            {"es": "Acabamos de comprar los boletos del avión.", "ar": "إحنا لسه شارين تذاكر الطيران."},
            {"es": "Mi hermano acaba de salir para la oficina.", "ar": "أخويا لسه خارج رايح المكتب."},
            {"es": "¿Acabas de despertar o ya estabas despierto?", "ar": "أنت لسه صاحي ولا كنت صاحي من الأول؟"},
            {"es": "Acabo de terminar todo lo que tenía pendiente.", "ar": "لسه مخلص كل اللي كان ورايا."},
        ],
    },
    {
        "id": 5,
        "title_es": "Llevo + [tiempo] + [gerundio: -ando / -iendo]",
        "title_ar": "بقالي (مدة) بعمل كذا...",
        "rule_ar": (
            "قالب مكسيكي وإسباني عبقري! عندما تريد قول «بقالي ساعتين مستني» أو «بقالي 3 شهور بتعلم إسباني»، "
            "استخدم: (Llevo + المدة + الفعل بصيغة Gerundio). وللنفي («بقالي كتير ما عملتش كذا»): (Llevo + مدة + sin + الفعل بالمصدر)!"
        ),
        "variations": [
            {"es": "Llevo dos horas esperando en el tráfico.", "ar": "بقالي ساعتين مستني في الزحمة."},
            {"es": "Llevo un mes estudiando español mexicano.", "ar": "بقالي شهر بذاكر إسباني مكسيكي."},
            {"es": "Llevo tres años trabajando en esta empresa.", "ar": "بقالي ثلاث سنين شغال في الشركة دي."},
            {"es": "Llevo toda la mañana buscando mis llaves.", "ar": "بقالي طول الصبح بدور على مفاتيحي."},
            {"es": "¿Cuánto tiempo llevas viviendo aquí?", "ar": "بقالك قد إيه عايش هنا؟"},
            {"es": "Llevamos media hora haciendo fila.", "ar": "بقالنا نص ساعة واقفين في الطابور."},
            {"es": "Llevo dos días sin dormir bien.", "ar": "بقالي يومين من غير ما أنام كويس."},
            {"es": "Llevo mucho tiempo sin verte.", "ar": "بقالي كتير ما شفتكش."},
        ],
    },
    {
        "id": 6,
        "title_es": "Tengo que + [verbo]  /  Hay que + [verbo]",
        "title_ar": "لازم أعمل كذا... / لازم نعمل كذا...",
        "rule_ar": (
            "(Tengo que + فعل) تعني «أنا لازم أعمل كذا» (التزام شخصي)، بينما (Hay que + فعل) تعني «لازم يتعمل كذا / الواحد لازم يعمل كذا» بشكل عام أو جماعي، وهي شائعة جداً في المكسيك!"
        ),
        "variations": [
            {"es": "Tengo que levantarme muy temprano mañana.", "ar": "لازم أصحى بدري جداً بكرة."},
            {"es": "Tengo que pasar al cajero a retirar dinero.", "ar": "لازم أعدي على الصراف الآلي أسحب فلوس."},
            {"es": "Tienes que probar esta salsa, está riquísima.", "ar": "لازم تجرب الصلصة دي، طعمها خطير."},
            {"es": "Tenemos que apurarnos porque ya es tarde.", "ar": "لازم نستعجل لأن الوقت اتأخر خلاص."},
            {"es": "Hay que echarle muchas ganas al estudio.", "ar": "لازم نشد حيلنا جامد في المذاكرة."},
            {"es": "Hay que reservar mesa antes de ir.", "ar": "لازم نحجز ترابيزة قبل ما نروح."},
            {"es": "No tienes que pagar nada ahora.", "ar": "مش لازم تدفع أي حاجة دلوقتي."},
            {"es": "Tengo que cargar mi celular antes de salir.", "ar": "لازم أشحن موبايلي قبل ما أخرج."},
        ],
    },
    {
        "id": 7,
        "title_es": "Estoy a punto de + [verbo]",
        "title_ar": "أنا على وشك إني أعمل كذا (خلاص فاضل ثواني)...",
        "rule_ar": (
            "تستخدم هذا القالب عندما تكون على بعد لحظات من القيام بالشيء. فقط ضع (Estoy a punto de) + المصدر!"
        ),
        "variations": [
            {"es": "Estoy a punto de llegar, ya estoy en tu calle.", "ar": "أنا على وشك أوصل، بقيت في شارعك خلاص."},
            {"es": "Estoy a punto de entrar a una junta.", "ar": "أنا على وشك أدخل اجتماع."},
            {"es": "Estamos a punto de cenar, ¿gustas acompañarnos?", "ar": "إحنا على وشك نتعشى، تحب تشاركنا؟"},
            {"es": "La película está a punto de empezar.", "ar": "الفيلم على وشك يبدأ."},
            {"es": "Estaba a punto de marcarte por teléfono.", "ar": "كنت لسه على وشك أتصل بيك."},
            {"es": "El avión está a punto de despegar.", "ar": "الطيارة على وشك تقلع."},
        ],
    },
    {
        "id": 8,
        "title_es": "Me gustaría + [verbo]",
        "title_ar": "أودّ أن / ياريت أعمل كذا (الطلب المهذب والأمنيات)...",
        "rule_ar": (
            "أرقى وألطف طريقة للطلب في المطاعم والفنادق والعمل أو للتعبير عن أمنياتك بدلاً من (Quiero) المباشرة. ضع بعدها أي فعل في المصدر!"
        ),
        "variations": [
            {"es": "Me gustaría reservar una mesa para cuatro personas.", "ar": "أودّ حجز طاولة لأربعة أشخاص."},
            {"es": "Me gustaría hablar español con mucha fluidez.", "ar": "أتمنى أتكلم إسباني بطلاقة كبيرة."},
            {"es": "Me gustaría conocer todo México algún día.", "ar": "أودّ أتعرف على المكسيك كلها في يوم من الأيام."},
            {"es": "¿Te gustaría tomar un café conmigo mañana?", "ar": "تحب تشرب قهوة معايا بكرة؟"},
            {"es": "Nos gustaría pedir la cuenta, por favor.", "ar": "نودّ طلب الحساب من فضلك."},
            {"es": "Me gustaría saber cuánto cuesta este tour.", "ar": "أودّ أعرف الجولة السياحية دي بكام."},
        ],
    },
    {
        "id": 9,
        "title_es": "Antes de + [verbo]... / Después de + [verbo]...",
        "title_ar": "قبل ما أعمل كذا... / بعد ما أعمل كذا...",
        "rule_ar": (
            "ميزة رائعة في الإسبانية: بعد (Antes de = قبل أن) و (Después de = بعد أن) نضع الفعل مباشرةً **في المصدر بدون أي تصريف** طالما الفاعل واحد!"
        ),
        "variations": [
            {"es": "Antes de salir, siempre reviso mis llaves y mi cartera.", "ar": "قبل ما أخرج، دايماً براجع مفاتيحي ومحفظتي."},
            {"es": "Antes de dormir, me gusta leer veinte minutos.", "ar": "قبل ما أنام، بحب أقرأ عشرين دقيقة."},
            {"es": "Después de comer, vamos a tomar un postre.", "ar": "بعد ما ناكل، هناخد تحلية."},
            {"es": "Después de hacer ejercicio, me baño con agua tibia.", "ar": "بعد ما أتمرن، بستحمى بمية دافية."},
            {"es": "Lávate bien las manos antes de cocinar.", "ar": "اغسل إيديك كويس قبل ما تطبخ."},
            {"es": "Después de trabajar todo el día, solo quiero descansar.", "ar": "بعد الشغل طول اليوم، عايز بس أرتاح."},
        ],
    },
    {
        "id": 10,
        "title_es": "En cuanto + [subjuntivo: llegue / sepa / pueda], te aviso",
        "title_ar": "أول ما (أوصل / أعرف / أقدر)، هبلّغك...",
        "rule_ar": (
            "تماماً مثل (Cuando termine)، عبارة (En cuanto = أول ما / بمجرد أن) يتبعها المنصوب (llegue, sepa, tenga, salga, pueda) عندما نتحدث عن المستقبل، وهي شائعة يومياً في المكسيك!"
        ),
        "variations": [
            {"es": "En cuanto llegue al aeropuerto, te aviso.", "ar": "أول ما أوصل المطار، هبلّغك."},
            {"es": "En cuanto sepa algo nuevo, te marco de inmediato.", "ar": "أول ما أعرف أي جديد، هتصل بيك فوراً."},
            {"es": "En cuanto tenga tiempo libre, paso a visitarte.", "ar": "أول ما يكون عندي وقت فاضي، هعدي أزورك."},
            {"es": "En cuanto salga de la oficina, paso al súper.", "ar": "أول ما أخرج من المكتب، هعدي على السوبرماركت."},
            {"es": "En cuanto puedas, mándame la ubicación.", "ar": "أول ما تقدر، ابعت لي اللوكيشن."},
            {"es": "En cuanto me paguen, te devuelvo tu dinero.", "ar": "أول ما أقبض، هرجع لك فلوسك."},
        ],
    },
    {
        "id": 11,
        "title_es": "¿Qué tal si + [presente] + ...?",
        "title_ar": "إيه رأيك لو نعمل كذا؟ (اقتراح ودّي سريع)",
        "rule_ar": (
            "أسهل وأجمل قالب لاقتراح فكرة على صديق أو زميل! ضع (¿Qué tal si) ثم الفعل في المضارع البسيط العادي مع (nosotros)!"
        ),
        "variations": [
            {"es": "¿Qué tal si pedimos pizza para cenar?", "ar": "إيه رأيك لو نطلب بيتزا للعشاء؟"},
            {"es": "¿Qué tal si nos vemos el sábado en el centro?", "ar": "إيه رأيك لو نتقابل يوم السبت في وسط البلد؟"},
            {"es": "¿Qué tal si descansamos diez minutos?", "ar": "إيه رأيك لو نرتاح عشر دقايق؟"},
            {"es": "¿Qué tal si vamos al cine después de trabajar?", "ar": "إيه رأيك لو نروح السينما بعد الشغل؟"},
            {"es": "¿Qué tal si empezamos de una vez?", "ar": "إيه رأيك لو نبدأ دلوقتي بالمرة؟"},
            {"es": "¿Qué tal si practicamos español media hora?", "ar": "إيه رأيك لو نمارس إسباني نص ساعة؟"},
        ],
    },
    {
        "id": 12,
        "title_es": "Se me + [olvidó / cayó / perdió / hizo tarde]",
        "title_ar": "غصب عني (نسيت / وقع مني / ضاع مني / اتأخرت)...",
        "rule_ar": (
            "قالب مكسيكي أصيل يُسمى «الحدث غير المقصود»! المكسيكيون نادراً ما يقولون «أنا ضيعت المفاتيح» كأنهم تعمدوا ذلك، بل يقولون: (Se me perdieron las llaves = المفاتيح ضاعت مني)! "
            "مع الشيء المفرد (olvidó / cayó / perdió) ومع الجمع (olvidaron / cayeron / perdieron)."
        ),
        "variations": [
            {"es": "¡Perdón! Se me olvidó mi cartera en la casa.", "ar": "معلش! نسيت محفظتي في البيت غصب عني."},
            {"es": "Se me hizo tarde por el tráfico.", "ar": "الوقت اتأخر عليّا بسبب الزحمة."},
            {"es": "Se me cayó el celular y se rompió la pantalla.", "ar": "الموبايل وقع مني والشاشة اتكسرت."},
            {"es": "Se me perdieron las llaves del coche.", "ar": "مفاتيح العربية ضاعت مني."},
            {"es": "Se me acabó la batería del teléfono.", "ar": "بطارية التليفون خلصت مني."},
            {"es": "Se me antojó un helado de chocolate.", "ar": "هفتني نفسي على آيس كريم شوكولاتة (مكسيكي شهير جداً!)."},
        ],
    },
    {
        "id": 13,
        "title_es": "Por más que + [presente]..., no...",
        "title_ar": "مهما عملت كذا، برضه مش...",
        "rule_ar": (
            "قالب رائع للتعبير عن المحاولة المتكررة رغم صعوبة النتيجة: (Por más que + مضارع = مهما فعلت كذا)."
        ),
        "variations": [
            {"es": "Por más que busco, no encuentro mis lentes.", "ar": "مهما دورت، مش لاقي نضارتي."},
            {"es": "Por más que le explico, no me quiere hacer caso.", "ar": "مهما شرحت له، مش عايز يسمع كلامي."},
            {"es": "Por más que duermo, sigo teniendo sueño.", "ar": "مهما نمت، بفضل حاسس بنعاس."},
            {"es": "Por más que intento ahorrar, siempre sale un gasto.", "ar": "مهما حاولت أوفر، دايماً بيطلع مصروف."},
            {"es": "Por más que me apuro, siempre hay tráfico.", "ar": "مهما استعجلت، دايماً فيه زحمة."},
            {"es": "Por más que leo este párrafo, no lo entiendo bien.", "ar": "مهما قرأت الفقرة دي، مش فاهمها كويس."},
        ],
    },
    {
        "id": 14,
        "title_es": "No hace falta + [verbo]",
        "title_ar": "مفيش داعي / مش لازم تعمل كذا...",
        "rule_ar": (
            "تعبير لطيف ويومي جداً لطمأنة الطرف الآخر أنه لا داعي للتكلف أو القلق. ضع بعده الفعل في المصدر مباشرة!"
        ),
        "variations": [
            {"es": "No hace falta reservar, hoy está tranquilo.", "ar": "مفيش داعي نحجز، النهارده الدنيا هادية."},
            {"es": "No hace falta gastar tanto dinero.", "ar": "مفيش داعي نصرف فلوس كتير كده."},
            {"es": "No hace falta imprimir el boleto, muéstralo en el celular.", "ar": "مفيش داعي تطبع التذكرة، اعرضها على الموبايل."},
            {"es": "No hace falta explicar nada, te entiendo perfectamente.", "ar": "مفيش داعي تشرح حاجة، أنا فاهمك تماماً."},
            {"es": "No hace falta correr, todavía tenemos tiempo.", "ar": "مفيش داعي نجري، لسه معانا وقت."},
            {"es": "No hace falta traer regalo, solo ven a convivir.", "ar": "مفيش داعي تجيب هدية، بس تعال نقعد سوا."},
        ],
    },
    {
        "id": 15,
        "title_es": "Si hubiera sabido..., habría + [Participio]",
        "title_ar": "لو كنت أعرف كذا، كنت عملت كذا (في الماضي)...",
        "rule_ar": (
            "القالب المتقدم للتعبير عن موقف انتهى في الماضي («لو كنت أعرف إنك هنا، كنت جيت سلمت عليك»). "
            "احفظ المفتاح: (Si hubiera sabido = لو كنت أعرف)، يليه (habría + اسم المفعول مثل ido, traído, venido, comprado)!"
        ),
        "variations": [
            {"es": "Si hubiera sabido que venías, habría preparado café.", "ar": "لو كنت أعرف إنك جاي، كنت حضرت قهوة."},
            {"es": "Si hubiera sabido que iba a llover, habría traído paraguas.", "ar": "لو كنت أعرف إنها هتمطر، كنت جبت شمسية."},
            {"es": "Si hubiera sabido el precio, no habría entrado ahí.", "ar": "لو كنت أعرف السعر، ما كنتش دخلت هناك."},
            {"es": "Si hubiera tenido tu número, te habría marcado antes.", "ar": "لو كان معايا رقمك، كنت اتصلت بيك من الأول."},
            {"es": "Si me hubieras avisado, te habría ayudado con gusto.", "ar": "لو كنت خبرتني، كنت ساعدتك بكل سرور."},
            {"es": "Si hubiéramos salido antes, habríamos llegado a tiempo.", "ar": "لو كنا خرجنا بدري، كنا وصلنا في الميعاد."},
        ],
    },
]


if __name__ == "__main__":
    assert len(TENSES_LESSONS) == 6
    assert len(SENTENCE_PATTERNS) == 15
    print(f"VERIFIED {len(TENSES_LESSONS)} TENSES & {len(SENTENCE_PATTERNS)} PATTERNS!")
