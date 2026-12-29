# -*- coding: utf-8 -*-
"""
Top 100 Everyday Spanish & Mexican Spanish Phrasal Verbs & Verbal Expressions
(Perífrasis verbales, verbos con preposición y locuciones verbales mexicanas)
Divided into 5 units of 20 items each for learning, flashcards, and unit quizzes.
"""

from typing import Dict, List

RAW_PHRASALS = [
    # Unit 1 (1-20): الأساسيات اليومية الأكثر تكراراً
    ("tener que + inf.", "يجب أن / لازم يعمل كذا", False, "Tengo que terminar mi trabajo hoy.", "لازم أخلص شغلي النهارده."),
    ("ir a + inf.", "سوف / ناوي يعمل كذا (المستقبل اليومي)", True, "Voy a salir con mis amigos esta noche.", "هخرج مع أصحابي الليلة دي."),
    ("acabar de + inf.", "فعل الشيء للتو (لسه مخلّص)", False, "Acabo de llegar a la casa.", "أنا لسه واصل البيت حالاً."),
    ("volver a + inf.", "يعيد فعل الشيء مرة ثانية", False, "No vuelvas a decir eso, por favor.", "ما ترجعش تقول كده تاني لو سمحت."),
    ("dejar de + inf.", "يتوقف عن / يبطّل فعل شيء", False, "Mi hermano dejó de fumar el año pasado.", "أخويا بطّل تدخين السنة اللي فاتت."),
    ("ponerse a + inf.", "يبدأ فجأة في فعل شيء", False, "Se puso a llover muy fuerte.", "الدنيا بدأت تمطر بقوة فجأة."),
    ("estar a punto de + inf.", "على وشك أن يفعل شيئاً", False, "Estoy a punto de salir del trabajo.", "أنا على وشك أخرج من الشغل."),
    ("tener ganas de + inf.", "لديه رغبة في / نفسه يعمل كذا", True, "Tengo muchas ganas de comer tacos.", "نفسي جداً آكل تاكو."),
    ("darse cuenta (de)", "يدرك / يأخذ باله من", False, "No me di cuenta de la hora.", "ما أخدتش بالي من الوقت."),
    ("echarle ganas", "يشد حيله / يجتهد بحماس (تعبير مكسيكي شهير)", True, "¡Échale muchas ganas a tu nuevo proyecto!", "شد حيلك جامد في مشروعك الجديد!"),
    ("ponerse las pilas", "يركّز ويشد حيله / ينشط (مكسيكي يومي)", True, "Nos tenemos que poner las pilas para el examen.", "لازم نشد حيلنا ونركز عشان الامتحان."),
    ("llevarse bien (con)", "ينسجم / يتفاهم جيداً مع", False, "Me llevo muy bien con mis compañeros.", "بنسجم جداً مع زمايلي."),
    ("llevarse mal (con)", "لا يتفاهم / على خلاف مع", False, "Ellos se llevan mal desde hace tiempo.", "هم مش متفاهمين مع بعض من زمان."),
    ("caer bien", "يدخل القلب / يكون خفيف الظل (مكسيكي شائع)", True, "Tu primo me cayó muy bien.", "ابن عمك دخل قلبي جداً (دمه خفيف)."),
    ("caer mal", "يُستثقل دمه / يسبب تعباً للمعدة", True, "Esa comida me cayó mal anoche.", "الأكلة دي تعبت معدتي إمبارح بالليل."),
    ("hacer falta", "ينقص / يلزم / يفتقد", True, "Me hace mucha falta descansar un poco.", "محتاج جداً أرتاح شوية."),
    ("hacer caso", "يسمع الكلام / ينتبه لـ", False, "No le hagas caso a los chismes.", "ما تديش بال للإشاعات."),
    ("valer la pena", "يستحق العناء أو التجربة", False, "Vale mucho la pena visitar Oaxaca.", "زيارة واهاكا تستاهل فعلاً."),
    ("dar igual", "لا يفرق معه / سيّان", False, "A mí me da igual, tú decide.", "مش فارقة معايا، قرر أنت."),
    ("echar a perder", "يفسد / يبوّظ / يتلف (شائع في المكسيك)", True, "La leche se echó a perder por el calor.", "اللبن باظ بسبب الحر."),

    # Unit 2 (21-40): التواصل والعلاقات والمشاعر
    ("fijarse en", "ينتبه إلى / يلاحظ بدقة", True, "Fíjate bien en los detalles del contrato.", "ركز كويس في تفاصيل العقد."),
    ("acordarse de", "يتذكر شيئاً أو شخصاً", False, "¿Te acuerdas de nuestro maestro de español?", "فاكر أستاذ الإسباني بتاعنا؟"),
    ("olvidarse de", "ينسى شيئاً", False, "Me olvidé de pagar el recibo de la luz.", "نسيت أدفع فاتورة الكهرباء."),
    ("enamorarse de", "يقع في حب", False, "Se enamoró de ella a primera vista.", "وقع في حبها من أول نظرة."),
    ("casarse con", "يتزوج من", False, "Mi hermana se va a casar con Juan.", "أختي هتتجوز خوان."),
    ("soñar con", "يحلم بـ", False, "Anoche soñé con un viaje a la playa.", "إمبارح حلمت برحلة للشاطئ."),
    ("contar con", "يعتمد على / يحسب حساب", False, "Puedes contar conmigo para lo que necesites.", "تقدر تعتمد عليّا في أي حاجة تحتاجها."),
    ("confiar en", "يثق في", False, "Confío totalmente en tu palabra.", "أنا واثق تماماً في كلمتك."),
    ("depender de", "يعتمد على / يتوقف على", False, "Todo depende del tráfico en la ciudad.", "كل حاجة متوقفة على الزحمة في المدينة."),
    ("quejarse de", "يشتكي من", False, "Siempre se queja del clima.", "دايماً بيشتكي من الجو."),
    ("burlarse de", "يسخر من / يتريق على", False, "No está bien burlarse de los demás.", "مش صح السخرية من الآخرين."),
    ("preocuparse por", "يقلق بشأن / يهتم بـ", False, "No te preocupes por nada, todo saldrá bien.", "ما تقلقش من أي حاجة، كله هيبقى تمام."),
    ("preguntar por", "يسأل عن شخص أو شيء", False, "En la oficina preguntaron por ti.", "سألوا عليك في المكتب."),
    ("disculparse por", "يعتذر عن", False, "Me disculpé por llegar diez minutos tarde.", "اعتذرت عن تأخري عشر دقائق."),
    ("dar las gracias", "يشكر / يقدّم الشكر", False, "Te quiero dar las gracias por tu apoyo.", "عايز أشكرك على دعمك."),
    ("echar una mano", "يمد يد العون / يساعد", True, "¿Me echas una mano con estas cajas?", "ممكن تساعدني في الصناديق دي؟"),
    ("pasarla bien / padre", "يقضي وقتاً ممتعاً (مكسيكي شائع جداً)", True, "La pasamos súper padre en la fiesta.", "قضينا وقت تحفة جداً في الحفلة."),
    ("pasarla mal", "يمر بوقت صعب أو سيئ", True, "La pasé muy mal con la gripe.", "عدّيت بوقت صعب قوي بسبب الإنفلونزا."),
    ("llevar tiempo + gerundio", "يمضي عليه وقت وهو يفعل كذا (بقالي...)", True, "Llevo dos años viviendo en México.", "بقالي سنتين عايش في المكسيك."),
    ("quedar en + inf.", "يتفق على فعل شيء", True, "Quedamos en vernos a las seis de la tarde.", "اتفقنا نتقابل الساعة ستة المغرب."),

    # Unit 3 (41-60): الحركة والعمل والحياة اليومية
    ("quedarse sin", "ينفد منه / يبقى بدون", False, "Me quedé sin batería en el celular.", "بطارية موبايلي خلصت خالص."),
    ("quedarse dormido", "يروح عليه النوم / يغفو", False, "Me quedé dormido y llegué tarde.", "راحت عليّا نومة ووصلت متأخر."),
    ("darse prisa", "يسرع / يستعجل", False, "Date prisa o vamos a perder el vuelo.", "استعجل وإلا هنفوّت الرحلة."),
    ("ir de compras", "يذهب للتسوق", False, "El sábado vamos a ir de compras al centro.", "يوم السبت هنروح نتسوق في وسط البلد."),
    ("salir adelante", "يتجاوز الصعاب وينجح", True, "Con esfuerzo siempre salimos adelante.", "بالاجتهاد دايماً بننجح ونتخطى الصعاب."),
    ("encargarse de", "يتولى مسؤولية / يتكفل بـ", False, "Yo me encargo de comprar la cena.", "أنا هتولى شراء العشاء."),
    ("tratar de + inf.", "يحاول أن", False, "Trato de practicar español todos los días.", "بحاول أمارس الإسباني كل يوم."),
    ("tratarse de", "يتعلق الأمر بـ", False, "¿De qué se trata esa película?", "الفيلم ده بيتكلم عن إيه؟"),
    ("estar de acuerdo", "يتفق في الرأي / يوافق", False, "Estoy totalmente de acuerdo contigo.", "أنا متفق معاك تماماً."),
    ("ponerse de acuerdo", "يتفقوا مع بعض على قرار", True, "Hay que ponernos de acuerdo para el viaje.", "لازم نتفق مع بعض بخصوص السفرة."),
    ("cambiar de opinión", "يغيّر رأيه", False, "Al final cambió de opinión y sí vino.", "في الآخر غيّر رأيه وجه فعلاً."),
    ("tener razón", "يكون على حق (معاه حق)", False, "Tienes toda la razón en lo que dices.", "معاك كل الحق في اللي بتقوله."),
    ("no tener nada que ver", "لا علاقة له بالأمر إطلاقاً", True, "Eso no tiene nada que ver con el problema.", "ده مالوش أي علاقة بالمشكلة."),
    ("hacer la lucha", "يبذل أقصى جهده / يحاول (مكسيكي)", True, "Le estamos haciendo la lucha todos los días.", "بنعمل اللي علينا وبنجتهد كل يوم."),
    ("sacar provecho", "يستفيد من / يستغل إيجابياً", False, "Sácale provecho a este curso.", "استفيد أقصى استفادة من الكورس ده."),
    ("tomar en cuenta", "يأخذ في الاعتبار", True, "Voy a tomar en cuenta tu consejo.", "هآخد نصيحتك في الاعتبار."),
    ("llevar a cabo", "ينفذ / ينجز", False, "Llevaron a cabo el plan sin problemas.", "نفذوا الخطة من غير مشاكل."),
    ("dar de alta", "يسجّل رسمياً / يخرّج مريضاً بعد الشفاء", False, "El doctor ya lo dio de alta del hospital.", "الدكتور كتب له خروج من المستشفى."),
    ("dar de baja", "يلغي اشتراكاً أو قيداً", False, "Me di de baja de ese servicio.", "لغيت اشتراكي في الخدمة دي."),
    ("pedir prestado", "يستعير / يستلف", False, "Le pedí prestado su coche a mi hermano.", "استلفت العربية من أخويا."),

    # Unit 4 (61-80): تراكيب مكسيكية وإسبانية للمحادثة الطبيعية
    ("dar la vuelta", "يلفّ / يأخذ جولة / ينعطف", True, "Vamos a dar la vuelta al parque.", "يلا نروح نتمشى ونآخد لفة في الحديقة."),
    ("darse la vuelta", "يلتفت للخلف / يستدير", False, "Se dio la vuelta cuando escuchó su nombre.", "التفت لما سمع اسمه."),
    ("hacer cola / hacer fila", "يقف في الطابور (في المكسيك: hacer fila)", True, "Tuvimos que hacer fila casi una hora.", "اضطرينا نقف في الطابور ساعة تقريباً."),
    ("echar de menos", "يشتاق إلى / يفتقد", False, "Echo de menos la comida de mi mamá.", "مفتقد أكل والدتي."),
    ("tener cuidado", "ينتبه / يحترس", False, "¡Ten mucho cuidado al cruzar la calle!", "خلّي بالك كويس وأنت بتعدي الشارع!"),
    ("tener suerte", "يكون محظوظاً", False, "Tuvimos mucha suerte de encontrar boletos.", "كنا محظوظين جداً إننا لقينا تذاكر."),
    ("tener prisa", "يكون مستعجلاً", False, "Perdón, no puedo platicar porque tengo prisa.", "معلش مش هقدر أدردش لأني مستعجل."),
    ("tener hambre", "يكون جائعاً", False, "¿Ya tienes hambre o esperamos un rato?", "جعت خلاص ولا نستنى شوية؟"),
    ("tener sed", "يكون عطشاناً", False, "Hace mucho calor y tengo mucha sed.", "الجو حر جداً وأنا عطشان قوي."),
    ("tener sueño", "يشعر بالنعاس", False, "Me voy a acostar porque tengo sueño.", "هروح أنام لأني نعسان."),
    ("tener frío / calor", "يشعر بالبرد / بالحر", False, "Cierra la ventana si tienes frío.", "اقفل الشباك لو حاسس ببرد."),
    ("tener miedo (de)", "يخاف من", False, "El niño tiene miedo de la oscuridad.", "الطفل بيخاف من الضلمة."),
    ("hacer una pregunta", "يطرح سؤالاً (يسأل)", False, "¿Te puedo hacer una pregunta rápida?", "ممكن أسألك سؤال سريع؟"),
    ("tomar una decisión", "يتخذ قراراً", False, "Necesito tomar una decisión antes del viernes.", "محتاج آخذ قرار قبل يوم الجمعة."),
    ("ponerse nervioso", "يتوتر", False, "Siempre me pongo nervioso en las entrevistas.", "دايماً بتوتر في المقابلات الشخصية."),
    ("ponerse triste / feliz", "يحزن / يفرح", False, "Se puso muy feliz cuando vio el regalo.", "فرحت جداً لما شافت الهدية."),
    ("volverse loco", "يُجنّ / يفقد صوابه (مجازياً)", False, "Con tanto tráfico uno se vuelve loco.", "مع الزحمة دي كلها الواحد بيتجنن."),
    ("quedarse callado", "يلتزم الصمت / يسكت", False, "Mejor me quedé callado para no pelear.", "فضلت ساكت أحسن عشان ما نتخانقش."),
    ("andar buscando", "يدوّر على / يبحث حالياً عن (مكسيكي شائع)", True, "Ando buscando un departamento para rentar.", "بدور اليومين دول على شقة للإيجار."),
    ("seguir + gerundio", "يستمر في فعل الشيء (ما زال يفعل)", False, "Sigo trabajando en la misma empresa.", "لسه شغال في نفس الشركة."),

    # Unit 5 (81-100): تعبيرات متقدمة ويومية لا غنى عنها
    ("ir + gerundio", "يفعل الشيء تدريجياً (شوية بشوية)", False, "Poco a poco voy entendiendo mejor el español.", "واحدة واحدة بقيت بفهم الإسباني أحسن."),
    ("acabar + gerundio", "ينتهي به المطاف فاعلاً كذا", False, "Acabamos cenando tacos a medianoche.", "انتهى بينا الحال نتعشى تاكو نص الليل."),
    ("enterarse de", "يعلم بـ / يوصله خبر عن", False, "¿Ya te enteraste de lo que pasó ayer?", "عرفت خلاص اللي حصل إمبارح؟"),
    ("arrepentirse de", "يندم على", False, "No me arrepiento de haber venido a México.", "مش ندمان إني جيت المكسيك."),
    ("atreverse a + inf.", "يجرؤ على", False, "Por fin se atrevió a hablar en público.", "أخيراً تجرأ يتكلم قدام الناس."),
    ("acostumbrarse a", "يتعود على", False, "Ya me acostumbré a comer picante.", "اتعودت خلاص على أكل الشطة."),
    ("dedicarse a", "يعمل في مجال / يتفرغ لـ", False, "¿A qué te dedicas actualmente?", "بتشتغل إيه حالياً؟"),
    ("negarse a + inf.", "يرفض القيام بـ", False, "Se negó a firmar ese documento.", "رفض يوقّع المستند ده."),
    ("esforzarse por", "يجتهد من أجل", False, "Me esfuerzo por aprender diez palabras diarias.", "بجتهد عشان أتعلم عشر كلمات يومياً."),
    ("despedirse de", "يودّع شخصاً", False, "No te vayas sin despedirte de tus abuelos.", "ما تمشيش من غير ما تودع جدك وجدتك."),
    ("reírse de", "يضحك على", False, "Todos nos reímos mucho de su chiste.", "كلنا ضحكنا جامد على نكتته."),
    ("alegrarse de", "يسعد بـ / يفرح لـ", False, "Me alegro mucho de verte tan bien.", "فرحان جداً إني شايفك بخير كده."),
    ("hartarse de / estar harto", "يزهق تماماً / يطفح به الكيل", True, "Ya estoy harto del ruido de la calle.", "زهقت خالص من دوشة الشارع."),
    ("echar un vistazo", "يلقي نظرة سريعة", False, "Échale un vistazo a este reporte, por favor.", "بص بصة سريعة على التقرير ده لو سمحت."),
    ("salirse con la suya", "ينفّذ اللي في دماغه رغم الاعتراض", False, "El niño lloró hasta que se salió con la suya.", "الطفل عيّط لحد ما مشّى اللي في دماغه."),
    ("meter la pata", "يغلط غلطة محرجة / يعكّ الدنيا", True, "Creo que metí la pata con mi comentario.", "أظن إني عكيت الدنيا بتعليقي."),
    ("tomar el pelo", "يمزح / يستخف بـ / يشتغل شخصاً", False, "¿Hablas en serio o me estás tomando el pelo?", "بتتكلم جد ولا بتشتغلني؟"),
    ("dar por hecho", "يعتبر الأمر محسوماً ومفروغاً منه", False, "Doy por hecho que vendrás a mi boda.", "معتبر إنه أكيد هتيجي فرحي."),
    ("ponerse en contacto", "يتواصل مع", False, "Mañana me pongo en contacto contigo.", "بكرة هتواصل معاك."),
    ("quedar bien / mal", "يترك انطباعاً جيداً / يحرج نفسه أو يخذل شخصاً", True, "Quiero quedar bien con mis suegros.", "عايز أسيب انطباع حلو عند حمايا وحماتي."),
]


def get_all_phrasals() -> List[Dict]:
    assert len(RAW_PHRASALS) == 100, f"Expected 100 phrasals, got {len(RAW_PHRASALS)}"
    seen = set()
    items: List[Dict] = []
    for idx, (es, ar, is_mx, ex_es, ex_ar) in enumerate(RAW_PHRASALS, start=1):
        key = es.strip().lower()
        assert key not in seen, f"Duplicate phrasal verb: {es}"
        seen.add(key)
        items.append(
            {
                "id": idx,
                "unit": (idx - 1) // 20 + 1,
                "es": es,
                "ar": ar,
                "is_mx": is_mx,
                "ex_es": ex_es,
                "ex_ar": ex_ar,
            }
        )
    return items


if __name__ == "__main__":
    p = get_all_phrasals()
    print(f"VERIFIED {len(p)} PHRASAL VERBS across 5 units!")
