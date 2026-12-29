# -*- coding: utf-8 -*-
"""
Spanish Filler Words & Fluency Bridges Hub (كلمات ملء الفراغ وجسور الطلاقة التلقائية — Muletillas de Fluidez)
Designed to eliminate awkward pauses and help you sound comfortable, natural, and fluent while assembling your Spanish sentences:
  1. Buying Time to Think & Finding the Right Words (Good question, Let me put it in the right words, Off the top of my head...)
  2. Expressing Thoughts, Opinions & Hopes (I would say, I'm thinking about, I was really hoping to, Let me just say this...)
  3. Mid-Sentence Cushions & Vague Extenders (Like, Stuff like that, I mean, Kind of, Basically...)
  4. Active Listening & Clarifying Meaning (So you mean..., I get what you're saying, let me tell you something...)
  5. Authentic Mexican Conversational Openers (Lo que pasa es que..., Fíjate que..., ¿Me explico?...)
  6. 8 Ready-to-Use "5-Second Thinking Chains" (سلاسل إنقاذ الصمت لتجميع الجملة بهدوء وثقة)
"""

from typing import Dict, List

FILLER_CATEGORIES: List[Dict] = [
    {
        "cat_num": 1,
        "ico": "⏳",
        "title_ar": "1. شراء وقت للتفكير وترتيب الكلام قبل التحدث",
        "title_en": "Buying Time to Think & Finding the Right Words",
        "items": [
            (
                "¡Buena pregunta! / Es una muy buena pregunta...",
                "Good question! That's a really good question...",
                "سؤال حلو! ده سؤال ممتاز بصراحة... (تمنحك 3 ثوانٍ كاملة للتفكير بثقة)",
                "¡Es una muy buena pregunta! Déjame revisar los números un segundo.",
                "ده سؤال ممتاز جداً! خليني أراجع الأرقام ثانية.",
            ),
            (
                "Déjame ver cómo te lo explico... / ¿Cómo te diré?",
                "Let me put the right words before I speak / How can I put this?",
                "خليني أشوف أوصلهالك إزاي... / أقولك إزاي...",
                "Mmm, déjame ver cómo te lo explico de forma sencilla...",
                "ممم، خليني أشوف أوصلهالك إزاي بطريقة بسيطة...",
            ),
            (
                "Déjame buscar las palabras correctas...",
                "Let me find the right words...",
                "خليني أرتب الكلام الصح قبل ما أتكلم...",
                "Espérame, déjame buscar las palabras correctas en español.",
                "استنى عليّا، خليني أختار الكلمات الصح بالإسباني.",
            ),
            (
                "Mmm... a ver, déjame pensar un segundo...",
                "Hmm... let's see, let me think for a second...",
                "ممم... طب خليني أفكر ثانية...",
                "A ver, déjame pensar un segundo qué día tengo libre.",
                "طب خليني أفكر ثانية أي يوم فاضي عندي.",
            ),
            (
                "Lo primero que se me viene a la mente es...",
                "The first thing on top of my mind is...",
                "أول حاجة تيجي في بالي دلوقتي هي...",
                "Lo primero que se me viene a la mente es hablar con el gerente.",
                "أول حاجة جاية في بالي هي إننا نتكلم مع المدير.",
            ),
            (
                "Así de momento / Así de entrada...",
                "Off the top of my head / Right off the bat...",
                "كده مبدئياً / من غير ما أراجع دلوقتي...",
                "Así de momento, yo calcularía unos treinta días.",
                "مبدئياً كده على السريع، أقدّر حوالي ثلاثين يوم.",
            ),
            (
                "Bueno, pues mira... / Pues fíjate...",
                "Well, look... / Well, let's see...",
                "طيب بص بقى... (أشهر افتتاحية مكسيكية طبيعية لكسر الصمت)",
                "Bueno, pues mira, tenemos dos opciones muy buenas.",
                "طيب بص بقى، إحنا قدامنا خيارين ممتازين جداً.",
            ),
            (
                "¿Cómo se llama esto? / ¿Cómo se dice...?",
                "What's this called? / How do you say...?",
                "اسمها إيه دي؟ / بتتقال إزاي...؟ (طبيعية جداً حتى بين المتحدثين الأصليين!)",
                "Necesito arreglar... ¿cómo se llama?... el calentador de agua.",
                "محتاج أصلح... اسمه إيه ده؟... سخان المياه.",
            ),
        ],
    },
    {
        "cat_num": 2,
        "ico": "💭",
        "title_ar": "2. التعبير عن الرأي والتفكير (I would say / I'm thinking / Let me say)",
        "title_en": "Expressing Thoughts, Hopes & Framing Your Point",
        "items": [
            (
                "Yo diría que...",
                "I would say that...",
                "أقدر أقول إن... / في تقديري إن...",
                "Yo diría que este es el mejor momento para vender.",
                "أقدر أقول إن ده أفضل وقت للبيع.",
            ),
            (
                "Estoy pensando en... / Lo que estoy pensando es que...",
                "I'm thinking about... / What I'm thinking is that...",
                "أنا بفكر في... / اللي بفكر فيه دلوقتي هو إن...",
                "Lo que estoy pensando es que podemos llamarle mañana temprano.",
                "اللي بفكر فيه هو إننا ممكن نكلمه بكرة بدري.",
            ),
            (
                "La verdad esperaba poder... / Tenía la esperanza de...",
                "I was really hoping to...",
                "بصراحة كنت أتمنى أقدر... / كنت عشمَان إني...",
                "La verdad esperaba poder cerrar este trato antes del viernes.",
                "بصراحة كنت أتمنى أقدر أقفل الصفقة دي قبل يوم الجمعة.",
            ),
            (
                "Déjame decirte algo... (مع Usted: Permítame comentarle algo...)",
                "Let me just say this / Let me tell you something...",
                "خليني بس أقولك حاجة... (ومع العملاء رسمياً: اسمح لي أوضح لحضرتك حاجة...)",
                "Déjame decirte algo importante antes de tomar la decisión.",
                "خليني بس أقولك حاجة مهمة قبل ما ناخد القرار.",
            ),
            (
                "Solo quiero mencionar una cosa...",
                "Let me just say one thing...",
                "عايز بس أوضح نقطة واحدة...",
                "Solo quiero mencionar una cosa rápida sobre el precio.",
                "عايز بس أوضح نقطة واحدة سريعة بخصوص السعر.",
            ),
            (
                "Para serte totalmente sincero... / Si te soy honesto...",
                "To be completely honest with you...",
                "عشان أكون صريح معاك تماماً...",
                "Para serte totalmente sincero, necesito revisarlo con calma.",
                "عشان أكون صريح معاك تماماً، محتاج أراجعه بهدوء.",
            ),
            (
                "Por lo que veo... / Hasta donde yo sé...",
                "From what I can see... / As far as I know...",
                "من اللي أنا شايفه... / على حد علمي...",
                "Hasta donde yo sé, la propiedad no tiene ninguna deuda.",
                "على حد علمي، العقار ماعليهوش أي ديون.",
            ),
            (
                "Siento que... / Me da la impresión de que...",
                "I feel like... / I get the impression that...",
                "حاسس إن... / عندي انطباع إن...",
                "Me da la impresión de que el dueño sí quiere negociar.",
                "عندي انطباع إن المالك فعلاً عايز يتفاوض.",
            ),
        ],
    },
    {
        "cat_num": 3,
        "ico": "🧩",
        "title_ar": "3. فواصل وسط الكلام (Like, Stuff like that, I mean, Kind of)",
        "title_en": "Mid-Sentence Fillers & Vague Extenders",
        "items": [
            (
                "O sea... / Es decir...",
                "I mean... / In other words...",
                "يعني قصدي... (أهم كلمة وصل في الإسبانية على الإطلاق لتوضيح كلامك وشراء وقت!)",
                "No es caro, o sea, vale totalmente lo que cuesta.",
                "هو مش غالي، يعني قصدي يستاهل تمنه تماماً.",
            ),
            (
                "Digamos que... / Por así decirlo...",
                "Let's say... / So to speak...",
                "خلينا نقول مثلاً... / إن صح التعبير...",
                "La casa ocupa, digamos, unos detalles de pintura y piso.",
                "البيت محتاج، خلينا نقول، شوية دهان وأرضيات.",
            ),
            (
                "Como... / Como que... / Tipo...",
                "Like... / Kind of like...",
                "زي... / تحس كأنه... (طبيعية جداً وسط الجملة مثل Like في الإنجليزي)",
                "Sentí como que el vendedor tenía un poco de prisa.",
                "حسيت كده كأن البائع كان مستعجل شوية.",
            ),
            (
                "...y cosas así / ...y todo ese tipo de cosas.",
                "...and stuff like that / ...and things like this.",
                "...وحاجات زي كده / وكل الكلام اللي شبه ده (تنهي بها الجملة بذكاء لو نسيت باقي المفردات!)",
                "Compramos muebles, pantallas, sillas y todo ese tipo de cosas.",
                "اشترينا أثاث وشاشات وكراسي وحاجات زي كده.",
            ),
            (
                "...y todo eso / ...y demás.",
                "...and all that stuff / ...and so on.",
                "...وكل الكلام ده / وما إلى ذلك.",
                "Nosotros nos encargamos del papeleo, los gastos y todo eso.",
                "إحنا بنتكفل بالأوراق والمصاريف وكل الكلام ده.",
            ),
            (
                "Más o menos...",
                "More or less / Kind of / Roughly...",
                "تقريباً / إلى حد ما...",
                "Tardamos más o menos unos veinte minutos en llegar.",
                "بناخد تقريباً حوالي عشرين دقيقة عشان نوصل.",
            ),
            (
                "Básicamente... / En pocas palabras...",
                "Basically... / In short...",
                "ببساطة / باختصار...",
                "Básicamente, usted elige la fecha de cierre que prefiera.",
                "ببساطة، حضرتك بتختار تاريخ الإغلاق اللي تفضله.",
            ),
            (
                "De hecho... / En realidad...",
                "Actually... / In fact...",
                "في الحقيقة / بل في الواقع...",
                "De hecho, justo estaba pensando en llamarte ahorita.",
                "في الحقيقة، أنا كنت لسه بفكر أكلمك دلوقتي حالاً.",
            ),
            (
                "Total que... / En fin... / Para no hacerte el cuento largo...",
                "Anyway... / Long story short...",
                "المهم يعني... / عشان ما أطولش عليك الحكاية...",
                "Para no hacerte el cuento largo, al final sí aceptaron la oferta.",
                "عشان ما أطولش عليك، في الآخر وافقوا فعلاً على العرض.",
            ),
        ],
    },
    {
        "cat_num": 4,
        "ico": "🎯",
        "title_ar": "4. تأكيد الفهم والرد الذكي (So you mean / فاهم كلامك بس خليني أقولك...)",
        "title_en": "Active Listening, Empathy & Reframing",
        "items": [
            (
                "Entiendo lo que dices, pero déjame decirte algo...",
                "I get what you're saying, let me tell you something...",
                "فاهم اللي أنت بتقوله، بس خليني أقولك حاجة...",
                "Entiendo lo que dices, pero déjame decirte algo que te va a ayudar.",
                "فاهم اللي بتقوله، بس خليني أقولك حاجة هتفيدك جداً.",
            ),
            (
                "Entiendo perfectamente su punto, pero permítame comentarle algo...",
                "I completely understand your point, Sir/Ma'am, let me just mention this...",
                "فاهم وجهة نظر حضرتك تماماً، بس اسمح لي أوضح لحضرتك حاجة... (صيغة Usted الذهبية للمكالمات!)",
                "Entiendo perfectamente su punto, señor, pero permítame comentarle cómo trabajamos.",
                "فاهم وجهة نظر حضرتك تماماً يا فندم، بس اسمح لي أوضح لك إحنا بنشتغل إزاي.",
            ),
            (
                "O sea, ¿quieres decir que...? / ¿Te refieres a que...?",
                "So you mean that...? / Are you referring to...?",
                "يعني قصدك إن...؟ / تقصد بكلامك إن...؟",
                "O sea, ¿quieres decir que prefieres esperar al próximo mes?",
                "يعني قصدك إنك تفضل تستنى للشهر الجاي؟",
            ),
            (
                "Entonces, si le entiendo bien, ¿usted busca...?",
                "So if I understand you correctly, you're looking for...?",
                "طيب لو فاهم حضرتك صح، حضرتك بتدور على...؟ (رسمية للملاك والعملاء)",
                "Entonces, si le entiendo bien, ¿usted busca cerrar sin hacer reparaciones?",
                "طيب لو فاهم حضرتك صح، حضرتك عايز تقفل البيعة بدون عمل تصليحات؟",
            ),
            (
                "¿Me explico? / ¿Sí me doy a entender?",
                "Do you know what I mean? / Am I making sense?",
                "فاهم قصدي؟ / قدرت أوصل الفكرة؟ (مهم جداً: أرقى وأشيك في المكسيك من ¿Me entiendes?!)",
                "Queremos que todo sea rápido y seguro para usted, ¿sí me explico?",
                "عايزين كل حاجة تكون سريعة وآمنة لحضرتك، واصلة الفكرة؟",
            ),
            (
                "Claro, te escucho, tiene todo el sentido...",
                "Right, I hear you, makes total sense...",
                "طبعاً، سامعك وفاهمك، منطقي جداً...",
                "Claro, tiene todo el sentido lo que me estás contando.",
                "طبعاً، منطقي جداً الكلام اللي بتحكيهولي.",
            ),
            (
                "A ver, nada más para confirmar que entendí bien...",
                "Hold on, just to make sure I got that right...",
                "طب ثانية، بس عشان أتأكد إني فهمت صح... (ممتازة لو فاتتك كلمة من المتحدث!)",
                "A ver, nada más para confirmar que entendí bien, ¿dijo en treinta días?",
                "طب ثانية، بس عشان أأكد إني فهمت صح، حضرتك قلت خلال ثلاثين يوم؟",
            ),
        ],
    },
    {
        "cat_num": 5,
        "ico": "🇲🇽",
        "title_ar": "5. جسور الطلاقة المكسيكية اليومية (تجعلك تبدو مرتاحاً وطبيعياً 100%)",
        "title_en": "Authentic Mexican Fluency Bridges",
        "items": [
            (
                "Lo que pasa es que... / El detalle es que...",
                "The thing is (that)...",
                "الموضوع وما فيه إن... / الفكرة كلها إن... (الجملة رقم #1 في المكسيك لتمهيد أي سبب!)",
                "Lo que pasa es que ahorita estoy saliendo de una reunión.",
                "الموضوع وما فيه إني لسه خارج دلوقتي من اجتماع.",
            ),
            (
                "Fíjate que... (مع Usted: Fíjese que...)",
                "You know what / Funny thing is / Look...",
                "عايز أقولك على حاجة / تصدق إن... (تفتح بها أي سالفة أو معلومة بطلاقة عالية)",
                "Fíjate que ayer estuve platicando justo de ese tema.",
                "عايز أقولك إني إمبارح كنت لسه بتكلم في نفس الموضوع ده.",
            ),
            (
                "La verdad es que... / Sinceramente...",
                "The truth is that... / Honestly...",
                "الحقيقة إن... / بصراحة...",
                "La verdad es que esta zona nos interesa muchísimo.",
                "الحقيقة إن المنطقة دي تهمنا جداً.",
            ),
            (
                "Aquí lo importante es que...",
                "The main thing here is that...",
                "المهم في الموضوع هنا هو إن...",
                "Aquí lo importante es que usted se sienta cómodo con el proceso.",
                "المهم هنا إن حضرتك تكون مرتاح تماماً للإجراءات.",
            ),
            (
                "Ahora que lo mencionas... / Por cierto...",
                "Now that you mention it... / By the way...",
                "بمناسبة إنك ذكرت ده... / على فكرة بالمناسبة...",
                "Ahora que lo mencionas, también quería preguntarte sobre el horario.",
                "بمناسبة إنك جبت السيرة، كنت عايز أسألك كمان عن المواعيد.",
            ),
            (
                "Imagínate... / Aunque no lo creas...",
                "Just imagine... / Believe it or not...",
                "تخيل بقى... / صدق أو لا تصدق...",
                "Aunque no lo creas, resolvimos todo el trámite en dos días.",
                "صدق أو لا تصدق، خلصنا الإجراءات كلها في يومين.",
            ),
        ],
    },
]

# 8 Ready-to-Use "5-Second Thinking Chains" showing how to combine 2-3 fillers smoothly while assembling your sentence!
FLUENCY_CHAINS: List[Dict] = [
    {
        "id": 1,
        "situation_ar": "لما حد يسألك سؤال مفاجئ ومحتاج 4 ثوانٍ ترتب إجابتك",
        "en_equiv": "Good question! Hmm, let's see... off the top of my head, I would say that...",
        "chain_es": "¡Muy buena pregunta! ... Mmm, a ver... así de momento, yo diría que la mejor opción es esperar al lunes.",
        "chain_ar": "سؤال ممتاز جداً! ... ممم، طب خليني أشوف... مبدئياً كده، أقدر أقول إن أفضل خيار هو نستنى ليوم الاثنين.",
    },
    {
        "id": 2,
        "situation_ar": "لما تكون فاهم كلام اللي قدامك بس عايز تدخل بوجهة نظرك بهدوء",
        "en_equiv": "I totally get what you're saying, let me just tell you one thing: the thing is that...",
        "chain_es": "Entiendo perfectamente lo que dices, claro... pero déjame decirte algo: lo que pasa es que necesitamos confirmarlo hoy.",
        "chain_ar": "فاهم تماماً اللي بتقوله طبعاً... بس خليني أقولك حاجة: الموضوع وما فيه إننا محتاجين نأكده النهارده.",
    },
    {
        "id": 3,
        "situation_ar": "في مكالمة عقارات (صيغة Usted المهذبة) لما المالك يعترض أو يسأل عن السعر",
        "en_equiv": "That's a great question, Sir. To be completely honest, let me put it this way...",
        "chain_es": "Es una excelente pregunta, señor. Mire, para serle sincero, permítame explicarle rápido cómo calculamos la oferta.",
        "chain_ar": "سؤال ممتاز يا فندم. بص حضرتك، عشان أكون صريح معاك، اسمح لي أشرح لك بسرعة إزاي بنحسب العرض.",
    },
    {
        "id": 4,
        "situation_ar": "لما كلمة تهرب من دماغك في نص الكلام وعايز تكمل من غير ما تقف!",
        "en_equiv": "We take care of the contracts, the... how do you say... title paperwork, and stuff like that.",
        "chain_es": "Nosotros nos encargamos de los contratos, de... a ver, ¿cómo te diré?... todo el papeleo del título y cosas así.",
        "chain_ar": "إحنا بنتكفل بالعقود، وبـ... طب أقولك إزاي... كل أوراق الملكية وحاجات زي كده.",
    },
    {
        "id": 5,
        "situation_ar": "لما تحب تتأكد إنك فهمت كلام المتحدث الإسباني صح (So you mean...)",
        "en_equiv": "Okay, makes sense... so if I understand you right, what you mean is that...",
        "chain_es": "Claro, tiene todo el sentido... Entonces, nada más para estar seguro, ¿a lo que se refiere es que prefiere vender en un mes?",
        "chain_ar": "طبعاً منطقي جداً... طيب بس عشان أكون متأكد، اللي حضرتك تقصده هو إنك تفضل تبيع خلال شهر؟",
    },
    {
        "id": 6,
        "situation_ar": "لما تعبّر عن حاجة كنت بتفكر فيها أو بتتمناها (I was hoping / thinking)",
        "en_equiv": "Look, what I'm thinking is... I was really hoping to finish this today, you know what I mean?",
        "chain_es": "Mira, lo que estoy pensando es que... la verdad esperaba poder terminar esto hoy mismo, ¿sí me explico?",
        "chain_ar": "بص، اللي بفكر فيه هو إن... بصراحة كنت أتمنى أقدر أخلص ده النهارده، واصلة الفكرة؟",
    },
    {
        "id": 7,
        "situation_ar": "لما تحكي موقف طويل في الشغل وعايز تلخصه بسرعة (Long story short / Basically)",
        "en_equiv": "Anyway, long story short... basically the client agreed and all that!",
        "chain_es": "Total que, para no hacerte el cuento largo... básicamente el cliente aceptó el precio y todo eso.",
        "chain_ar": "المهم يعني، عشان ما أطولش عليك... ببساطة العميل وافق على السعر وكل الكلام ده.",
    },
    {
        "id": 8,
        "situation_ar": "لما ييجي في بالك أول فكرة سريعة في اجتماع مع مديرك (Top of my mind)",
        "en_equiv": "Hmm, let me think... the first thing on top of my mind is sending them a quick text.",
        "chain_es": "Mmm, déjame pensar un segundo... Lo primero que se me viene a la mente es mandarles un mensaje de texto ahorita.",
        "chain_ar": "ممم، خليني أفكر ثانية... أول حاجة جاية في بالي هي إننا نبعت لهم رسالة نصية دلوقتي.",
    },
]


def get_fillers_fluency_bundle() -> Dict:
    flat_items = []
    fid = 0
    for cat in FILLER_CATEGORIES:
        for es, en, ar, ex_es, ex_ar in cat["items"]:
            fid += 1
            flat_items.append(
                {
                    "id": fid,
                    "cat_num": cat["cat_num"],
                    "ico": cat["ico"],
                    "cat_ar": cat["title_ar"],
                    "cat_en": cat["title_en"],
                    "es": es,
                    "en": en,
                    "ar": ar,
                    "ex_es": ex_es,
                    "ex_ar": ex_ar,
                }
            )
    return {
        "categories": [
            {
                "num": c["cat_num"],
                "ico": c["ico"],
                "title_ar": c["title_ar"],
                "title_en": c["title_en"],
                "count": len(c["items"]),
            }
            for c in FILLER_CATEGORIES
        ],
        "items": flat_items,
        "chains": FLUENCY_CHAINS,
    }


if __name__ == "__main__":
    b = get_fillers_fluency_bundle()
    assert len(b["categories"]) == 5
    assert len(b["chains"]) == 8
    print(f"VERIFIED FILLERS & FLUENCY MODULE: {len(b['items'])} fillers across {len(b['categories'])} categories + {len(b['chains'])} thinking chains!")
