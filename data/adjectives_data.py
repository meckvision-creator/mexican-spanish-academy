# -*- coding: utf-8 -*-
"""
Top 100 Essential Everyday Spanish & Mexican Adjectives
Includes Masculine/Feminine forms, Opposites (الحلو والوحش), Mexican highlights, and Real Examples.
Divided into 5 units of 20 adjectives each.
"""

from typing import Dict, List

RAW_ADJECTIVES = [
    # Unit 1 (1-20): الجودة والتقييم (الحلو والوحش) والأساسيات
    ("bueno", "buena", "جيد / طيّب / حلو", "malo / mala", "سيئ", "التقييم: الحلو والوحش", False, "Este restaurante es muy bueno.", "المطعم ده كويس جداً."),
    ("malo", "mala", "سيئ / وحش / شرير", "bueno / buena", "جيد", "التقييم: الحلو والوحش", False, "Hoy tuve un mal día en el tráfico.", "النهارده كان يومي وحش في الزحمة."),
    ("bonito", "bonita", "جميل / لطيف الشكل", "feo / fea", "قبيح", "التقييم: الحلو والوحش", True, "¡Qué bonita está tu casa!", "بيتك جميل قوي!"),
    ("feo", "fea", "قبيح / وحش الشكل", "bonito / bonita", "جميل", "التقييم: الحلو والوحش", False, "El clima se puso muy feo en la tarde.", "الجو بقى وحش قوي بعد الضهر."),
    ("hermoso", "hermosa", "رائع الجمال / فاتن", "horrible", "فظيع", "التقييم: الحلو والوحش", False, "La playa de Cancún es hermosa.", "شاطئ كانكون رائع الجمال."),
    ("horrible", "horrible", "فظيع / مريع", "hermoso / hermosa", "رائع الجمال", "التقييم: الحلو والوحش", False, "Había un tráfico horrible en la avenida.", "كان فيه زحمة فظيعة في الشارع الرئيسي."),
    ("padre", "padre", "رائع / جامد / تحفة (مكسيكي شهير)", "gacho / gacha", "بايخ / وحش", "التقييم: الحلو والوحش", True, "¡Qué padre está tu coche nuevo!", "عربيتك الجديدة تحفة قوي!"),
    ("chido", "chida", "حلو جداً / رايق (عامية مكسيكية محبوبة)", "gacho / gacha", "سيئ / بايخ", "التقييم: الحلو والوحش", True, "La película estuvo muy chida.", "الفيلم كان حلو وجامد جداً."),
    ("gacho", "gacha", "وحش / بايخ / قاسٍ (مكسيكي)", "chido / chida", "حلو / رائع", "التقييم: الحلو والوحش", True, "¡Qué gacho que no te invitaron!", "حاجة بايخة قوي إنهم ما عزموكش!"),
    ("excelente", "excelente", "ممتاز", "pésimo / pésima", "رديء جداً", "التقييم: الحلو والوحش", False, "Hiciste un excelente trabajo.", "عملت شغل ممتاز."),
    ("pésimo", "pésima", "رديء جداً / سيئ للغاية", "excelente", "ممتاز", "التقييم: الحلو والوحش", False, "El servicio de internet estuvo pésimo ayer.", "خدمة الإنترنت كانت سيئة للغاية إمبارح."),
    ("mejor", "mejor", "أفضل / أحسن", "peor", "أسوأ", "التقييم: الحلو والوحش", False, "Esta es la mejor taquería del barrio.", "ده أحسن محل تاكو في الحي."),
    ("peor", "peor", "أسوأ / أوحش", "mejor", "أفضل", "التقييم: الحلو والوحش", False, "Mentir siempre es peor que decir la verdad.", "الكذب دايماً أسوأ من قول الحقيقة."),
    ("importante", "importante", "مهم", "insignificante", "تافه", "التقييم: الحلو والوحش", False, "Tengo una reunión muy importante mañana.", "عندي اجتماع مهم جداً بكرة."),
    ("fácil", "fácil", "سهل", "difícil", "صعب", "التقييم: الحلو والوحش", False, "Esta receta es súper fácil de preparar.", "الوصفة دي سهلة جداً في التحضير."),
    ("difícil", "difícil", "صعب", "fácil", "سهل", "التقييم: الحلو والوحش", False, "Al principio fue difícil, pero ya aprendí.", "في الأول كان صعب، بس اتعلمت خلاص."),
    ("posible", "posible", "ممكن", "imposible", "مستحيل", "التقييم: الحلو والوحش", False, "Haré todo lo posible por ayudarte.", "هعمل كل الممكن عشان أساعدك."),
    ("imposible", "imposible", "مستحيل", "posible", "ممكن", "التقييم: الحلو والوحش", False, "Nada es imposible si le echas ganas.", "مفيش حاجة مستحيلة لو شديت حيلك."),
    ("verdadero", "verdadera", "حقيقي / صادق", "falso / falsa", "مزيف / كاذب", "التقييم: الحلو والوحش", False, "Él es un verdadero amigo.", "هو صديق حقيقي."),
    ("falso", "falsa", "مزيف / خاطئ", "verdadero / verdadera", "حقيقي", "التقييم: الحلو والوحش", False, "Esa noticia resultó ser totalmente falsa.", "الخبر ده طلع كاذب تماماً."),

    # Unit 2 (21-40): الحجم والعمر والكمية والشكل
    ("grande", "grande", "كبير", "chico / pequeño", "صغير", "الحجم والعمر والشكل", False, "Vivimos en una ciudad muy grande.", "إحنا عايشين في مدينة كبيرة جداً."),
    ("pequeño", "pequeña", "صغير", "grande", "كبير", "الحجم والعمر والشكل", False, "Rentamos un departamento pequeño pero cómodo.", "استأجرنا شقة صغيرة لكن مريحة."),
    ("chico", "chica", "صغير المقاس (الأشهر في المكسيك للمقاسات)", "grande", "كبير", "الحجم والعمر والشكل", True, "Me das un café chico, por favor.", "اديني قهوة حجم صغير لو سمحت."),
    ("alto", "alta", "طويل / مرتفع / عالٍ", "bajo / chaparro", "قصير / منخفض", "الحجم والعمر والشكل", False, "Mi hermano menor ya está muy alto.", "أخويا الصغير بقى طويل جداً خلاص."),
    ("bajo", "baja", "منخفض / قصير", "alto / alta", "مرتفع / عالٍ", "الحجم والعمر والشكل", False, "Habla en voz baja porque el bebé duerme.", "اتكلم بصوت واطي لأن البيبي نايم."),
    ("chaparro", "chaparra", "قصير القامة (كلمة مكسيكية يومية ودودة)", "alto / alta", "طويل القامة", "الحجم والعمر والشكل", True, "Mi amiga es chaparrita y muy simpática.", "صاحبتي قصيرة ودمها خفيف جداً."),
    ("largo", "larga", "طويل (للمسافة والوقت والشعر)", "corto / corta", "قصير", "الحجم والعمر والشكل", False, "Fue un viaje muy largo en autobús.", "كانت رحلة طويلة جداً بالأتوبيس."),
    ("corto", "corta", "قصير (للوقت والمسافة والملابس)", "largo / larga", "طويل", "الحجم والعمر والشكل", False, "El fin de semana se me hizo muy corto.", "إجازة نهاية الأسبوع عدّت قصيرة قوي."),
    ("ancho", "ancha", "عريض / واسع", "estrecho / angosto", "ضيق", "الحجم والعمر والشكل", False, "Esta avenida es muy ancha.", "الشارع ده عريض جداً."),
    ("angosto", "angosta", "ضيق (شائع في المكسيك للشوارع)", "ancho / ancha", "عريض", "الحجم والعمر والشكل", True, "Cuidado, esta calle es muy angosta.", "خلي بالك، الشارع ده ضيق جداً."),
    ("gordo", "gorda", "سمين / تخين", "delgado / flaco", "نحيف", "الحجم والعمر والشكل", False, "Mi gato está bien gordo porque come mucho.", "قطي تخين خالص لأنه بياكل كتير."),
    ("flaco", "flaca", "نحيف / رفيع (شائع يومياً في المكسيك)", "gordo / gorda", "سمين", "الحجم والعمر والشكل", True, "Después de correr tanto te ves más flaco.", "بعد الجري ده كله شكلك بقى أرفع."),
    ("delgado", "delgada", "رشيق / نحيف / رقيق", "grueso / gordo", "سميك / سمين", "الحجم والعمر والشكل", False, "Prefiero la masa de pizza delgada.", "بفضل عجينة البيتزا الرقيقة."),
    ("joven", "joven", "شاب / صغير السن", "viejo / mayor", "عجوز / كبير السن", "الحجم والعمر والشكل", False, "La nueva directora es bastante joven.", "المديرة الجديدة شابة إلى حد كبير."),
    ("viejo", "vieja", "قديم / كبير في السن", "nuevo / joven", "جديد / شاب", "الحجم والعمر والشكل", False, "Este edificio es muy viejo e histórico.", "المبنى ده قديم جداً وتاريخي."),
    ("mayor", "mayor", "أكبر سناً / بالغ", "menor", "أصغر سناً", "الحجم والعمر والشكل", False, "Él es mi hermano mayor.", "هو أخويا الكبير."),
    ("menor", "menor", "أصغر سناً / قاصر", "mayor", "أكبر سناً", "الحجم والعمر والشكل", False, "Mi hermana menor estudia medicina.", "أختي الصغيرة بتدرس طب."),
    ("nuevo", "nueva", "جديد", "viejo / usado", "قديم / مستعمل", "الحجم والعمر والشكل", False, "Me compré unos zapatos nuevos.", "اشتريت لنفسي جزمة جديدة."),
    ("lleno", "llena", "ممتلئ / شبعان", "vacío / vacía", "فارغ", "الحجم والعمر والشكل", False, "El restaurante estaba totalmente lleno.", "المطعم كان مليان على الآخر."),
    ("vacío", "vacía", "فارغ / فاضي", "lleno / llena", "ممتلئ", "الحجم والعمر والشكل", False, "La botella de agua ya está vacía.", "إزازة المية فضيت خلاص."),

    # Unit 3 (41-60): المشاعر والشخصية والطباع
    ("feliz", "feliz", "سعيد", "triste", "حزين", "المشاعر والشخصية", False, "Estoy muy feliz por tus buenas noticias.", "أنا سعيد جداً بأخبارك الحلوة."),
    ("contento", "contenta", "مبسوط / راضٍ", "triste / enojado", "حزين / زعلان", "المشاعر والشخصية", False, "Mis papás están muy contentos con el viaje.", "والدي ووالدتي مبسوطين قوي بالسفرة."),
    ("triste", "triste", "حزين", "feliz / alegre", "سعيد", "المشاعر والشخصية", False, "Me puse triste al despedirme de ellos.", "حزنت لما ودعتهم."),
    ("enojado", "enojada", "غاضب / زعلان (الأشهر في المكسيك)", "tranquilo / contento", "هادئ / راضٍ", "المشاعر والشخصية", True, "¿Todavía estás enojado conmigo?", "أنت لسه زعلان مني؟"),
    ("cansado", "cansada", "متعب / مرهق", "descansado / activo", "مرتاح / نشيط", "المشاعر والشخصية", False, "Llegué muy cansado después de chambear.", "وصلت تعبان جداً بعد الشغل."),
    ("ocupado", "ocupada", "مشغول", "libre / desocupado", "فاضي / متاح", "المشاعر والشخصية", False, "Ahorita estoy ocupado, te marco luego.", "دلوقتي أنا مشغول، هكلمك بعدين."),
    ("libre", "libre", "حر / فاضي / متاح", "ocupado / ocupada", "مشغول", "المشاعر والشخصية", False, "¿Tienes tiempo libre mañana en la tarde?", "عندك وقت فاضي بكرة بعد الضهر؟"),
    ("tranquilo", "tranquila", "هادئ / مطمئن", "nervioso / inquieto", "متوتر", "المشاعر والشخصية", False, "Es un barrio muy tranquilo y seguro.", "ده حي هادي وآمن جداً."),
    ("nervioso", "nerviosa", "متوتر / عصبي", "tranquilo / tranquila", "هادئ", "المشاعر والشخصية", False, "Estoy un poco nervioso por el examen.", "أنا متوتر شوية بسبب الامتحان."),
    ("preocupado", "preocupada", "قلقان / مهموم", "tranquilo / tranquila", "مطمئن", "المشاعر والشخصية", False, "Estábamos preocupados porque no contestabas.", "كنا قلقانين لأنك ما كنتش بترد."),
    ("amable", "amable", "لطيف / مهذب / ذوق", "grosero / grosera", "وقح / فظ", "المشاعر والشخصية", False, "La gente en México es muy amable.", "الناس في المكسيك لطيفة وذوق جداً."),
    ("grosero", "grosera", "وقح / قليل الذوق", "amable / educado", "مهذب", "المشاعر والشخصية", False, "El mesero fue un poco grosero con nosotros.", "الجرسون كان قليل الذوق شوية معانا."),
    ("simpático", "simpática", "ودود / خفيف الظل", "antipático / sangrón", "ثقيل الظل", "المشاعر والشخصية", False, "Tu vecina es muy simpática.", "جارتك ودودة ودمها خفيف جداً."),
    ("chistoso", "chistosa", "مضحك / فكاهي (شائع في المكسيك)", "serio / seria", "جاد", "المشاعر والشخصية", True, "Ese comediante es súper chistoso.", "الكوميديان ده مضحك جداً."),
    ("serio", "seria", "جاد / رزين", "chistoso / bromista", "مضحك / مازح", "المشاعر والشخصية", False, "Hablo en serio, es un asunto delicado.", "بتكلم بجد، ده موضوع حساس."),
    ("inteligente", "inteligente", "ذكي", "tonto / tonta", "غبي / ساذج", "المشاعر والشخصية", False, "Ella es una ingeniera muy inteligente.", "هي مهندسة ذكية جداً."),
    ("listo", "lista", "ذكي (مع ser) / جاهز ومستعد (مع estar)", "tonto / no preparado", "غبي / غير جاهز", "المشاعر والشخصية", True, "¿Ya estás listo para irnos?", "جهزت خلاص عشان نمشي؟"),
    ("flojo", "floja", "كسول (شائع في المكسيك) / واسع أو مفكوك", "trabajador / apretado", "نشيط / مشدود", "المشاعر والشخصية", True, "Hoy ando medio flojo y no quiero salir.", "النهارده حاسس بكسل شوية ومش عايز أخرج."),
    ("trabajador", "trabajadora", "مجتهد في العمل / نشيط", "flojo / perezoso", "كسول", "المشاعر والشخصية", False, "Es un joven muy honesto y trabajador.", "ده شاب أمين ومجتهد جداً في شغله."),
    ("valiente", "valiente", "شجاع", "cobarde", "جبان", "المشاعر والشخصية", False, "Tomaste una decisión muy valiente.", "أخدت قرار شجاع جداً."),

    # Unit 4 (61-80): السعر والسرعة والحالة والنظافة
    ("caro", "cara", "غالي الثمن", "barato / barata", "رخيص", "السعر والسرعة والحالة", False, "Ese hotel es demasiado caro para mí.", "الفندق ده غالي زيادة عن اللزوم بالنسبة لي."),
    ("barato", "barata", "رخيص الثمن", "caro / cara", "غالي", "السعر والسرعة والحالة", False, "En el mercado la fruta es muy barata.", "الفاكهة في السوق رخيصة جداً."),
    ("rico", "rica", "لذيذ الطعم (مكسيكي شائع) / ثري وغني", "feo / pobre", "سيئ الطعم / فقير", "السعر والسرعة والحالة", True, "¡Qué ricos están estos tamales!", "التاماليس دي طعمها لذيذ قوي!"),
    ("pobre", "pobre", "فقير / مسكين", "rico / adinerado", "غني", "السعر والسرعة والحالة", False, "¡Pobre perro, se quedó afuera bajo la lluvia!", "يا عيني على الكلب، فضل بره تحت المطر!"),
    ("rápido", "rápida", "سريع", "lento / lenta", "بطيء", "السعر والسرعة والحالة", False, "El tren subterráneo es muy rápido.", "مترو الأنفاق سريع جداً."),
    ("lento", "lenta", "بطيء", "rápido / rápida", "سريع", "السعر والسرعة والحالة", False, "Mi internet está muy lento el día de hoy.", "الإنترنت عندي بطيء جداً النهارده."),
    ("limpio", "limpia", "نظيف", "sucio / sucia", "متسخ", "السعر والسرعة والحالة", False, "Ya dejé toda la cocina limpia.", "سبت المطبخ كله نضيف خلاص."),
    ("sucio", "sucia", "متسخ / وسخ", "limpio / limpia", "نظيف", "السعر والسرعة والحالة", False, "Tengo la ropa sucia después del partido.", "هدومي متسخة بعد الماتش."),
    ("abierto", "abierta", "مفتوح", "cerrado / cerrada", "مغلق", "السعر والسرعة والحالة", False, "La farmacia está abierta las veinticuatro horas.", "الصيدلية مفتوحة أربعة وعشرين ساعة."),
    ("cerrado", "cerrada", "مغلق / مقفول", "abierto / abierta", "مفتوح", "السعر والسرعة والحالة", False, "El banco ya está cerrado a esta hora.", "البنك مقفول خلاص في الساعة دي."),
    ("seguro", "segura", "آمن / متأكد", "peligroso / inseguro", "خطير / غير متأكد", "السعر والسرعة والحالة", False, "¿Estás seguro de que esa es la dirección?", "أنت متأكد إن ده هو العنوان؟"),
    ("peligroso", "peligrosa", "خطير", "seguro / segura", "آمن", "السعر والسرعة والحالة", False, "Es peligroso manejar viendo el celular.", "خطر تسوق وأنت بتبص في الموبايل."),
    ("fuerte", "fuerte", "قوي / شديد", "débil", "ضعيف", "السعر والسرعة والحالة", False, "El café de la mañana me gusta fuerte.", "بحب قهوة الصبح تكون تقيلة وقوية."),
    ("débil", "débil", "ضعيف / واهن", "fuerte", "قوي", "السعر والسرعة والحالة", False, "Todavía me siento un poco débil por la fiebre.", "لسه حاسس بضعف شوية بسبب السخونية."),
    ("duro", "dura", "صلب / قاسٍ / ناشف", "suave / blando", "ناعم / طري", "السعر والسرعة والحالة", False, "Este pan ya está muy duro.", "العيش ده نشف خالص."),
    ("suave", "suave", "ناعم / طري / خفيف", "duro / áspero", "صلب / خشن", "السعر والسرعة والحالة", False, "Esta cobija es muy suave y calientita.", "البطانية دي ناعمة ودافية جداً."),
    ("pesado", "pesada", "ثقيل الوزن / مرهق أو دمه ثقيل", "ligero / liviano", "خفيف", "السعر والسرعة والحالة", True, "Esta maleta está súper pesada.", "الشنطة دي تقيلة جداً."),
    ("ligero", "ligera", "خفيف الوزن / خفيف على المعدة", "pesado / pesada", "ثقيل", "السعر والسرعة والحالة", False, "Prefiero cenar algo ligero en la noche.", "بفضل أتعشى حاجة خفيفة بالليل."),
    ("seco", "seca", "جاف / ناشف", "mojado / húmedo", "مبلول / رطب", "السعر والسرعة والحالة", False, "La ropa ya está seca, hay que doblarla.", "الغسيل نشف خلاص، لازم نطبقه."),
    ("mojado", "mojada", "مبلول", "seco / seca", "جاف", "السعر والسرعة والحالة", False, "No pises ahí porque el piso está mojado.", "ما تدوسش هناك لأن الأرض مبلولة."),

    # Unit 5 (81-100): الطعم والجو والصحة والحياة اليومية
    ("caliente", "caliente", "ساخن", "frío / fría", "بارد", "الطعم والجو والصحة", False, "Ten cuidado, la sopa está muy caliente.", "خلي بالك، الشوربة سخنة جداً."),
    ("frío", "fría", "بارد", "caliente", "ساخن", "الطعم والجو والصحة", False, "¿Me traes un vaso de agua fría, por favor?", "تجيب لي كوباية مية ساقعة لو سمحت؟"),
    ("picoso", "picosa", "حار / مشطشط (الكلمة الأشهر في المكسيك!)", "dulce / sin picante", "حلو / بدون شطة", "الطعم والجو والصحة", True, "¿La salsa verde está muy picosa?", "الصلصة الخضراء حراقة قوي؟"),
    ("dulce", "dulce", "حلو المذاق", "salado / amargo", "مالح / مر", "الطعم والجو والصحة", False, "El mango mexicano es muy dulce.", "المانجو المكسيكي حلو جداً."),
    ("salado", "salada", "مالح", "dulce", "حلو", "الطعم والجو والصحة", False, "Creo que el arroz quedó un poco salado.", "أظن إن الرز طلع مالح شوية."),
    ("amargo", "amarga", "مرّ المذاق", "dulce", "حلو", "الطعم والجو والصحة", False, "El chocolate puro tiene un sabor amargo.", "الشوكولاتة الخام طعمها مر."),
    ("delicioso", "deliciosa", "شهي / لذيذ جداً", "desagradable", "غير مستساغ", "الطعم والجو والصحة", False, "La cena que preparaste estuvo deliciosa.", "العشاء اللي حضرته كان لذيذ جداً."),
    ("fresco", "fresca", "طازج / منعش ومعتدل البرودة", "pasado / caliente", "فاسد / حار", "الطعم والجو والصحة", False, "Compramos pescado fresco en el mercado.", "اشترينا سمك طازة من السوق."),
    ("sano", "sana", "صحي / سليم المعافى", "enfermo / dañino", "مريض / ضار", "الطعم والجو والصحة", False, "Intento llevar una alimentación más sana.", "بحاول أمشي على نظام أكل صحي أكتر."),
    ("enfermo", "enferma", "مريض / عيّان", "sano / saludable", "سليم", "الطعم والجو والصحة", False, "Hoy no fui a trabajar porque estoy enfermo.", "النهارده ما روحتش الشغل لأني عيان."),
    ("claro", "clara", "واضح / فاتح اللون", "oscuro / confuso", "غامق / غامض", "الطعم والجو والصحة", False, "Tu explicación fue muy clara.", "شرحك كان واضح جداً."),
    ("oscuro", "oscura", "مظلم / داكن أو غامق اللون", "claro / iluminado", "فاتح / مضيء", "الطعم والجو والصحة", False, "Ya está oscuro afuera, ten cuidado.", "الدنيا ضلمت بره خلاص، خلي بالك."),
    ("cercano", "cercana", "قريب", "lejano / lejana", "بعيد", "الطعم والجو والصحة", False, "Busco una farmacia cercana a mi hotel.", "بدور على صيدلية قريبة من فندقي."),
    ("lejano", "lejana", "بعيد", "cercano / cercana", "قريب", "الطعم والجو والصحة", False, "Vive en un pueblo bastante lejano.", "عايش في قرية بعيدة إلى حد ما."),
    ("temprano", "temprana", "مبكر", "tarde / tardío", "متأخر", "الطعم والجو والصحة", False, "Mañana tengo una cita a hora temprana.", "بكرة عندي ميعاد في وقت بدري."),
    ("necesario", "necesaria", "ضروري / لازم", "innecesario", "غير ضروري", "الطعم والجو والصحة", False, "No es necesario que traigas nada.", "مش ضروري تجيب معاك أي حاجة."),
    ("útil", "útil", "مفيد / نافع", "inútil", "عديم الفائدة", "الطعم والجو والصحة", False, "Esta aplicación es muy útil para estudiar.", "التطبيق ده مفيد جداً للمذاكرة."),
    ("cómodo", "cómoda", "مريح", "incómodo / incómoda", "غير مريح", "الطعم والجو والصحة", False, "Este sillón es súper cómodo para leer.", "الكنبة دي مريحة جداً للقراءة."),
    ("raro", "rara", "غريب / نادر", "normal / común", "عادي / شائع", "الطعم والجو والصحة", False, "Escuché un ruido muy raro en la puerta.", "سمعت صوت غريب قوي عند الباب."),
    ("normal", "normal", "طبيعي / عادي", "raro / extraño", "غريب", "الطعم والجو والصحة", False, "Es totalmente normal cometer errores al aprender.", "طبيعي تماماً إنك تغلط وأنت بتتعلم."),
]


def get_all_adjectives() -> List[Dict]:
    assert len(RAW_ADJECTIVES) == 100, f"Expected 100 adjectives, got {len(RAW_ADJECTIVES)}"
    seen = set()
    items: List[Dict] = []
    for idx, (masc, fem, ar, opp_es, opp_ar, cat_ar, is_mx, ex_es, ex_ar) in enumerate(
        RAW_ADJECTIVES, start=1
    ):
        key = masc.strip().lower()
        assert key not in seen, f"Duplicate adjective: {masc}"
        seen.add(key)
        display_es = masc if masc == fem else f"{masc} / {fem}"
        items.append(
            {
                "id": idx,
                "unit": (idx - 1) // 20 + 1,
                "masc": masc,
                "fem": fem,
                "es": display_es,
                "ar": ar,
                "opposite_es": opp_es,
                "opposite_ar": opp_ar,
                "category_ar": cat_ar,
                "is_mx": is_mx,
                "ex_es": ex_es,
                "ex_ar": ex_ar,
            }
        )
    return items


if __name__ == "__main__":
    a = get_all_adjectives()
    print(f"VERIFIED {len(a)} ADJECTIVES across 5 units!")
