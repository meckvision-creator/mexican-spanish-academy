# -*- coding: utf-8 -*-
"""
Business, Corporate & Real Estate Office Spanish Hub (إسبانية البيزنس والشركات والمكتب)
Covers:
  1. Emailing, Texting, Sending & Calling terminology + actions
  2. Inside the Real Estate Office: Manager communication, CRM, KPIs & Motivated Sellers ops
  3. HR, Hiring, Payroll, Commissions, Shifts & Remote Work
  4. Office Workspace, Desk, Chair, Headset, Dialer, Systems & IT
  5. Professional Corporate Phrases (Business Spanish equivalents of Business English)
  6. 14 Ready-to-Use Professional Templates (Emails, SMS Texting to Sellers & Manager Handoffs)
"""

from typing import Dict, List

BUSINESS_CATEGORIES: List[Dict] = [
    {
        "cat_num": 1,
        "ico": "📧",
        "title_ar": "1. الإيميلات، الرسائل النصية (Texting)، الإرسال والمكالمات",
        "title_en": "Emails, Texting, Sending & Calling",
        "items": [
            ("el correo electrónico / el correo", "email", "البريد الإلكتروني (الإيميل)", "Te acabo de enviar los detalles por correo electrónico.", "لسه باعت لك التفاصيل حالا على الإيميل."),
            ("enviar / mandar", "to send", "يبعت / يُرسل (enviar رسمية للإيميلات، mandar يومية)", "Voy a enviar el contrato hoy antes de las cinco.", "هبعت العقد النهارده قبل الساعة خمسة."),
            ("enviar un correo", "to send an email", "إرسال إيميل (Sending an email)", "Le voy a enviar un correo con los datos de nuestra empresa.", "هبعت لحضرتك إيميل فيه بيانات شركتنا."),
            ("el mensaje de texto / el SMS", "text message / SMS", "رسالة نصية (Text message)", "¿Prefiere que le mande un mensaje de texto a este número?", "تفضل أبعت لحضرتك رسالة نصية على نفس الرقم؟"),
            ("textear / mandar un mensaje", "to text / send a text", "يبعت تكست (Texting)", "El vendedor no contestó, así que le mandé un mensaje.", "البائع ما ردش، عشان كده بعثت له رسالة نصية."),
            ("hacer una llamada / marcar", "to make a call / to dial", "يعمل مكالمة / يتصل (Calling)", "Estoy por hacer una llamada de seguimiento al dueño.", "داخل أعمل مكالمة متابعة مع صاحب العقار."),
            ("responder / contestar", "to reply / to answer", "يرد على إيميل أو رسالة أو مكالمة", "El cliente ya respondió nuestro correo.", "العميل رد خلاص على الإيميل بتاعنا."),
            ("reenviar", "to forward (an email/message)", "يعيد توجيه الإيميل (Forward)", "Te voy a reenviar el correo que me mandó el gerente.", "هعمل لك فورورد للإيميل اللي بعتهولي المدير."),
            ("el archivo adjunto / adjuntar", "attachment / to attach", "ملف مرفق / يرفق ملفاً (Attachment)", "Le adjunto el documento en formato PDF.", "مرفق لحضرتك المستند بصيغة PDF."),
            ("el asunto del correo", "email subject line", "عنوان موضوع الإيميل (Subject)", "Escribe la dirección de la propiedad en el asunto.", "اكتب عنوان العقار في خانة موضوع الإيميل."),
            ("poner en copia (CC)", "to CC / copy someone", "يضع شخصاً في نسخة الإيميل (CC)", "Envía el reporte y pon en copia a tu supervisor.", "ابعت التقرير وحط مشرفك في الـ CC."),
            ("la bandeja de entrada", "inbox", "صندوق الوارد (Inbox)", "Revisa tu bandeja de entrada cada mañana.", "راجع صندوق الوارد بتاعك كل يوم الصبح."),
            ("el correo no deseado (spam)", "spam / junk folder", "الرسائل غير المرغوبة (Spam)", "Si no lo ve, revise su carpeta de correo no deseado.", "لو مش ظاهر عندك، راجع فولدر السبام."),
            ("el enlace / el link", "the link", "الرابط", "Te mandé el enlace de la reunión por chat.", "بعثت لك لينك الاجتماع على الشات."),
            ("la firma electrónica", "electronic signature / email signature", "التوقيع الإلكتروني", "Falta la firma del propietario en la última página.", "ناقص توقيع المالك في الصفحة الأخيرة."),
            ("confirmar de recibido", "to confirm receipt", "يؤكد استلام الإيميل", "Por favor confirme de recibido cuando lo revise.", "من فضلك أكد لي الاستلام لما تراجعه."),
        ],
    },
    {
        "cat_num": 2,
        "ico": "🏢",
        "title_ar": "2. داخل مكتب العقارات والتعامل مع المدير والـ Motivated Sellers",
        "title_en": "Inside the Real Estate Office & Motivated Sellers",
        "items": [
            ("el vendedor motivado", "motivated seller", "بائع متحفز وجاد للبيع (Motivated Seller)", "Tengo un vendedor muy motivado que quiere cerrar este mes.", "معايا بائع متحفز جداً عايز يقفل البيعة الشهر ده."),
            ("el prospecto calificado (Lead)", "qualified lead", "عميل محتمل مؤهل", "Hoy subí tres prospectos calificados al sistema.", "النهارده رفعت 3 ليدز مؤهلين على السيستم."),
            ("el gerente de adquisiciones", "acquisition manager", "مدير الاستحواذ والمشتريات", "Pasé la llamada en vivo al gerente de adquisiciones.", "حولت المكالمة لايف لمدير الاستحواذ."),
            ("el jefe / el gerente / el supervisor", "boss / manager / supervisor", "المدير / المشرف المباشر", "Necesito consultar este precio con mi gerente.", "محتاج أراجع السعر ده مع مديري."),
            ("el líder de equipo", "team leader", "التيم ليدر (قائد الفريق)", "El líder de equipo nos ayudó con el guion.", "التيم ليدر ساعدنا في تحسين السكريبت."),
            ("el sistema CRM / la base de datos", "CRM system / database", "نظام إدارة العملاء (CRM) / قاعدة البيانات", "Registra todas las notas claras dentro del CRM.", "سجّل كل الملاحظات بوضوح جوه الـ CRM."),
            ("las notas del prospecto", "lead intake notes", "ملاحظات تفاصيل البائع والعقار", "Ya actualicé las notas con el motivo, plazo y condición.", "حدثت الملاحظات خلاص بسبب البيع والمدة وحالة البيت."),
            ("la lista de llamadas", "calling list / campaign", "قائمة المكالمات / الحملة", "Terminamos toda la lista de llamadas de Texas.", "خلصنا قائمة مكالمات تكساس كلها."),
            ("la grabación de la llamada", "call recording", "تسجيل المكالمة", "Escuchamos la grabación para mejorar la calidad.", "سمعنا تسجيل المكالمة عشان نحسن الجودة."),
            ("el control de calidad (QA)", "quality assurance", "قسم مراجعة الجودة (QA)", "Control de calidad aprobó todos mis prospectos de ayer.", "قسم الكواليتي اعتمد كل الليدز بتاعتي إمبارح."),
            ("las metas diarias / los indicadores (KPIs)", "daily targets / KPIs", "التارجت اليومي ومؤشرات الأداء", "Superamos la meta semanal de citas agendadas.", "عدينا التارجت الأسبوعي للمواعيد المحجوزة."),
            ("dar seguimiento", "to follow up", "يعمل متابعة (Follow up)", "Voy a darle seguimiento a ese dueño el jueves.", "هعمل متابعة مع المالك ده يوم الخميس."),
            ("agendar en el calendario", "to book on the calendar", "يحجز الموعد في النتيجة / الكالندر", "Ya dejé la llamada agendada en el calendario del equipo.", "حجزت المكالمة خلاص في كالندر الفريق."),
            ("asignar el trato", "to assign the deal / lead", "يوزّع أو يحوّل الصفقة للمسؤول", "El gerente me pidió asignarle este prospecto urgente.", "المدير طلب مني أحول له الليد ده بشكل عاجل."),
            ("detallar la condición interior (pisos, alfombra, azulejos)", "detail interior condition (floors, carpet, tiles)", "توضيح الحالة الداخلية في ملاحظات الـ Motivated Seller (الأرضيات، السجاد، البلاط)", "Anoté que el baño tiene azulejos quebrados y la alfombra está vieja.", "سجلت في الملاحظات إن الحمام فيه بلاط مكسور والسجاد قديم."),
            ("reportar remodelaciones, pintura y limpieza", "report remodels, paint & cleaning needed", "تسجيل التجديدات والدهان والنظافة المطلوبة للبيت", "La propiedad no tiene remodelaciones recientes, ocupa pintura y limpieza profunda.", "العقار مافيهوش تجديدات قريبة، ومحتاج دهان وتنظيف عميق."),
            ("desglosar el precio pedido vs. reparaciones", "break down asking price vs. repairs", "تفصيل السعر المطلوب مقابل تكلفة التصليحات للمدير", "El vendedor motivado pide 195 mil porque la cocina y los baños necesitan renovación.", "البائع المتحفز طالب 195 ألف لأن المطبخ والحمامات محتاجين تجديد."),
        ],
    },
    {
        "cat_num": 3,
        "ico": "👔",
        "title_ar": "3. الموارد البشرية (HR) والشركات والرواتب",
        "title_en": "Human Resources (HR), Hiring & Workplace",
        "items": [
            ("Recursos Humanos (RR. HH.)", "Human Resources (HR)", "قسم الموارد البشرية (الاتش آر)", "Envié mis documentos al departamento de Recursos Humanos.", "بعثت أوراقي لقسم الاتش آر."),
            ("la empresa / la compañía", "the company / firm", "الشركة", "Llevo dos años trabajando en esta empresa.", "بقالي سنتين شغال في الشركة دي."),
            ("el compañero de trabajo / el colega", "coworker / colleague", "زميل العمل", "Mis compañeros de oficina son muy profesionales.", "زملائي في المكتب محترفين جداً."),
            ("la entrevista de trabajo", "job interview", "مقابلة العمل (الإنترفيو)", "Mañana tengo una entrevista en español.", "بكرة عندي إنترفيو بالإسباني."),
            ("el currículum / la hoja de vida", "resume / CV", "السيرة الذاتية (الـ CV)", "Actualicé mi currículum con mi experiencia en ventas.", "حدثت الـ CV بخبرتي في المبيعات."),
            ("la capacitación / el entrenamiento", "training / onboarding", "التدريب الوظيفي", "La primera semana es de capacitación sobre el sistema.", "أول أسبوع بيكون تدريب على السيستم."),
            ("el horario laboral / el turno", "work schedule / shift", "مواعيد العمل / الشفت", "Mi turno empieza a las nueve de la mañana.", "الشفت بتاعي بيبدأ الساعة تسعة الصبح."),
            ("el trabajo remoto / desde casa", "remote work / work from home", "العمل عن بُعد (من البيت)", "Nuestro equipo trabaja de forma remota.", "فريقنا بيشتغل أونلاين من البيت."),
            ("el descanso / la pausa", "break time", "وقت البريك / الاستراحة", "Voy a tomar mi descanso de quince minutos.", "هاخد البريك بتاعي الـ 15 دقيقة."),
            ("el sueldo / el salario / la nómina", "salary / payroll", "المرتب / كشف الرواتب", "Depositan la nómina los días quince y treinta.", "بينزلوا المرتبات يوم 15 ويوم 30."),
            ("la comisión y el bono", "commission and bonus", "العمولة والبونص", "Gané un buen bono por cerrar tres tratos este mes.", "كسبت بونص ممتاز عشان قفلنا 3 صفقات الشهر ده."),
            ("pedir vacaciones / pedir permiso", "to request vacation / time off", "يطلب إجازة / يستأذن", "Pedí permiso para salir una hora antes el viernes.", "استأذنت أخرج بدري ساعة يوم الجمعة."),
            ("la evaluación de desempeño", "performance review", "تقييم الأداء الوظيفي", "Tuve una excelente evaluación de desempeño este trimestre.", "أخدت تقييم أداء ممتاز الربع ده."),
            ("el puesto / el cargo", "job position / role", "المسمى الوظيفي / المنصب", "¿Cuál es su cargo actual dentro de la compañía?", "إيه منصبك الحالي جوه الشركة؟"),
        ],
    },
    {
        "cat_num": 4,
        "ico": "🖥️",
        "title_ar": "4. مكتب العمل، الكرسي، السيستمز، والكمبيوتر",
        "title_en": "Office Workspace, Chair, Headset, Systems & IT",
        "items": [
            ("el escritorio de trabajo", "work desk", "مكتب العمل", "Mantengo mi escritorio ordenado para concentrarme.", "بخلي مكتبي مترتب عشان أركز."),
            ("la silla de oficina / silla ergonómica", "office chair / ergonomic chair", "كرسي المكتب المريح", "Ajusté la altura de mi silla de oficina.", "ظبطت ارتفاع كرسي المكتب بتاعي."),
            ("la diadema / los auriculares con micrófono", "call headset with mic", "سماعة الرأس بالمايك (للمكالمات)", "¿Me escuchas bien con esta diadema nueva?", "سامعني كويس بالسماعة الجديدة دي؟"),
            ("el micrófono en silencio (mute)", "muted microphone", "كتم المايك (Mute)", "Perdón, tenía el micrófono en silencio.", "معلش، كنت عامل المايك صامت (ميوت)."),
            ("el doble monitor / la segunda pantalla", "dual monitor / second screen", "الشاشتين / الشاشة الثانية", "Abro el guion en una pantalla y el CRM en la otra.", "بفتح السكريبت في شاشة والـ CRM في الشاشة التانية."),
            ("el marcador automático (Dialer)", "auto-dialer", "برنامج الاتصال التلقائي (الدايلر)", "Ya inicié sesión en el marcador para empezar a llamar.", "سجلت دخول في الدايلر عشان أبدأ مكالمات."),
            ("la plataforma / el sistema interno", "platform / internal system", "المنصة / السيستم الداخلي للشركة", "El sistema está un poco lento esta mañana.", "السيستم بطيء شوية النهارده الصبح."),
            ("soporte técnico / el área de sistemas", "IT support / tech support", "الدعم الفني / قسم الـ IT", "Abrí un ticket con soporte técnico por mi acceso.", "فتحت تيكت مع الدعم الفني بخصوص حسابي."),
            ("la videollamada / la reunión virtual", "video call / virtual meeting", "اجتماع الفيديو أونلاين", "Entra a la videollamada cinco minutos antes.", "ادخل اجتماع الفيديو قبلها بخمس دقائق."),
            ("compartir pantalla", "to share screen", "مشاركة الشاشة (Share screen)", "Voy a compartir mi pantalla para mostrarles el reporte.", "هعمل شير للشاشة عشان أوريكم التقرير."),
            ("la hoja de cálculo (Excel)", "spreadsheet", "جدول البيانات (شيت إكسل)", "Exporté la lista de contactos a una hoja de cálculo.", "صدّرت قائمة الأرقام في شيت إكسل."),
            ("la carpeta y el archivo", "folder and file", "الفولدر (المجلد) والملف", "Guardé todos los contratos en la carpeta compartida.", "حفظت كل العقود في الفولدر المشترك."),
            ("guardar los cambios", "to save changes", "يحفظ التغييرات في السيستم", "No olvides guardar los cambios antes de cerrar la ventana.", "ما تنساش تحفظ التغييرات قبل ما تقفل الصفحة."),
            ("se cayó la conexión / el internet", "the connection / internet dropped", "النت فصل", "Disculpa, se me cayó el internet un minuto.", "معلش، النت فصل عندي دقيقة."),
        ],
    },
    {
        "cat_num": 5,
        "ico": "🤝",
        "title_ar": "5. عبارات التحدث البروفيشنال في الشركة والاجتماعات",
        "title_en": "Professional Business Expressions & Etiquette",
        "items": [
            ("Me comunico con usted con respecto a...", "I am reaching out regarding...", "أتواصل مع حضرتك بخصوص...", "Me comunico con usted con respecto a su propiedad.", "بتواصل مع حضرتك بخصوص العقار بتاعك."),
            ("Quedo atento a sus comentarios.", "I look forward to your feedback / reply.", "في انتظار رد وملاحظات حضرتك (ختام احترافي جداً).", "Le envié la propuesta y quedo atento a sus comentarios.", "بعثت لحضرتك العرض وفي انتظار ملاحظاتك."),
            ("Muchas gracias de antemano por su apoyo.", "Thank you in advance for your support.", "شكراً جزيلاً مقدماً على دعمك وتعاونك.", "Muchas gracias de antemano por revisar este caso.", "شكراً مقدماً لمراجعة الحالة دي."),
            ("¿Tiene un par de minutos para revisar algo?", "Do you have a couple of minutes to review something?", "معاك دقيقتين نراجع حاجة سريعة؟ (للمدير أو الزميل)", "Jefe, ¿tiene un par de minutos para revisar un prospecto?", "يا ريس، معاك دقيقتين نراجع ليد مهم؟"),
            ("La junta / la reunión de equipo", "team meeting", "اجتماع الفريق", "Tenemos junta diaria a las nueve en punto.", "عندنا اجتماع يومي الساعة تسعة بالضبط."),
            ("El orden del día / los puntos a tratar", "the meeting agenda", "جدول أعمال الاجتماع", "Hoy tenemos tres puntos importantes a tratar.", "النهارده عندنا 3 نقاط مهمة نناقشها."),
            ("Coordinar / ponernos de acuerdo", "to coordinate / align", "ننسق مع بعض / نتفق", "Hay que coordinar el horario con el cliente.", "لازم ننسق الميعاد مع العميل."),
            ("Tomar nota / llevar el registro", "to take notes / keep track", "يدوّن الملاحظات / يتابع السجل", "Estoy tomando nota de todos los detalles.", "بسجل ملاحظات بكل التفاصيل."),
            ("Con carácter urgente / prioridad alta", "urgent / high priority", "بشكل عاجل / أولوية قصوى", "Este vendedor tiene prioridad alta para cerrar rápido.", "البائع ده له أولوية قصوى عشان عايز يقفل بسرعة."),
            ("Darle solución / resolver un pendiente", "to resolve an open item", "يحل مشكلة أو يخلص تاسك معلق", "Vamos a resolver este pendiente hoy mismo.", "هنخلص الموضوع المعلق ده النهارده."),
            ("Mantener al tanto / informar", "to keep posted / keep in the loop", "يُبقي على اطلاع (Keep you posted)", "Te mantengo al tanto en cuanto me responda el dueño.", "هبلغك أول بأول بمجرد ما المالك يرد عليّا."),
            ("Saludos cordiales,", "Best regards, / Kind regards,", "خالص التحيات، (أشهر خاتمة إيميل رسمي)", "Saludos cordiales, equipo de adquisiciones.", "خالص التحيات، فريق الاستحواذ."),
        ],
    },
]

# 12 Ready-to-Use Professional Templates (Emails, SMS Texting & Internal Manager Messages)
BUSINESS_TEMPLATES: List[Dict] = [
    {
        "id": 1,
        "channel": "📧 إيميل رسمي للمالك",
        "title_ar": "إرسال بيانات الشركة بعد المكالمة (Send Company Info Email)",
        "subject_es": "Información de nuestra empresa — Propiedad en Calle Main",
        "body_es": "Estimado señor Morales: Fue un gusto saludarle hoy por teléfono. Como le comenté, le envío los datos de nuestra compañía. Compramos propiedades en efectivo y tal cual están, sin comisiones. Quedo atento a sus comentarios. Saludos cordiales.",
        "body_ar": "السيد المحترم موراليس: تشرفت بالحديث معك اليوم هاتفياً. كما ذكرت لحضرتك، أرسل لك بيانات شركتنا. نحن نشتري العقارات نقداً وبحالتها الحالية بدون عمولات. في انتظار ردك، خالص التحيات.",
    },
    {
        "id": 2,
        "channel": "📧 إيميل رسمي للمالك",
        "title_ar": "تأكيد موعد المكالمة مع مدير الاستحواذ (Appointment Confirmation)",
        "subject_es": "Confirmación de llamada — Mañana a las 5:00 PM",
        "body_es": "Hola, señora García: Le escribo para confirmar nuestra llamada agendada para mañana jueves a las cinco de la tarde con nuestro gerente de adquisiciones. Si necesita cambiar la hora, por favor avíseme por este medio. Muchas gracias.",
        "body_ar": "أهلاً سيدة غارسيا: أكتب لحضرتك لتأكيد مكالمتنا المحجوزة غداً الخميس الساعة الخامسة مساءً مع مدير الاستحواذ لدينا. إذا احتجتِ لتغيير الموعد، يرجى إبلاغي هنا. شكراً جزيلاً.",
    },
    {
        "id": 3,
        "channel": "📧 إيميل متابعة (Follow-Up)",
        "title_ar": "متابعة لطيفة لبائع مهتم (Motivated Seller Email Follow-Up)",
        "subject_es": "Seguimiento breve sobre su propiedad",
        "body_es": "Estimado señor López: Espero que esté teniendo una excelente semana. Le escribo brevemente para dar seguimiento a nuestra plática del mes pasado y saber si ya tuvo oportunidad de pensar en una posible venta. Quedo a sus órdenes.",
        "body_ar": "السيد المحترم لوبيز: أتمنى أن يكون أسبوعك ممتازاً. أكتب لك باختصار للمتابعة بخصوص حديثنا الشهر الماضي ومعرفة ما إذا سنحت لك الفرصة للتفكير في البيع. تحت أمرك دائماً.",
    },
    {
        "id": 4,
        "channel": "💬 رسالة نصية SMS للمالك",
        "title_ar": "رسالة نصية بعد مكالمة لم يُرد عليها (Missed Call Text)",
        "subject_es": "SMS — Primer contacto",
        "body_es": "Hola señor Juan, le habla Ahmed. Intenté comunicarme con usted respecto a su casa en Oak Ave para saber si consideraría una oferta en efectivo. ¿Le puedo marcar más tarde?",
        "body_ar": "أهلاً أستاذ خوان، معك أحمد. حاولت التواصل معك بخصوص بيتك في شارع أوك لمعرفة ما إذا كنت تدرس عرض شراء كاش. هل يمكنني الاتصال بك لاحقاً؟",
    },
    {
        "id": 5,
        "channel": "💬 رسالة نصية SMS للمالك",
        "title_ar": "تذكير سريع قبل الموعد بساعة (SMS Appointment Reminder)",
        "subject_es": "SMS — Recordatorio de cita",
        "body_es": "Buenas tardes señor Carlos, solo le recuerdo nuestra llamada de hoy a las 6:00 PM con mi gerente para revisar la oferta de su propiedad. ¡Hablamos pronto!",
        "body_ar": "مساء الخير أستاذ كارلوس، أذكّر حضرتك فقط بمكالمتنا اليوم الساعة 6:00 مساءً مع مديري لمراجعة عرض العقار. نتحدث قريباً!",
    },
    {
        "id": 6,
        "channel": "💬 رسالة نصية SMS للمالك",
        "title_ar": "طلب أفضل وقت للاتصال عندما يكون المالك مشغولاً (Busy Owner Text)",
        "subject_es": "SMS — Horario cómodo",
        "body_es": "Disculpe la interrupción hace un momento. ¿Qué día y a qué hora le queda más cómodo para una llamada rápida de dos minutos? Gracias.",
        "body_ar": "عذراً على المقاطعة منذ قليل. أي يوم وأي ساعة تكون أريح لحضرتك لمكالمة سريعة مدتها دقيقتان؟ شكراً.",
    },
    {
        "id": 7,
        "channel": "🏢 رسالة داخلية للمدير",
        "title_ar": "تسليم بائع متحفز جداً للمدير (Hot Motivated Seller Handoff)",
        "subject_es": "Chat interno — Prospecto Caliente (Hot Lead)",
        "body_es": "Hola jefe, acabo de hablar con un vendedor muy motivado. Quiere vender en 30 días porque se muda de estado, la casa ocupa techo y pintura, pide 210 mil negociables y está libre de hipoteca. Ya subí las notas al CRM y agendé cita para mañana a las 4 PM.",
        "body_ar": "أهلاً يا مدير، لسه متكلم حالاً مع بائع متحفز جداً. عايز يبيع خلال 30 يوم لأنه هينقل ولاية تانية، البيت محتاج سقف ودهان، طالب 210 ألف قابل للتفاوض وخالي من أي قرض. رفعت الملاحظات على الـ CRM وحجزت ميعاد لبكرة الساعة 4 عصراً.",
    },
    {
        "id": 8,
        "channel": "🏢 رسالة داخلية للمدير",
        "title_ar": "طلب تحويل مكالمة لايف حالاً (Live Transfer Request in Slack/Teams)",
        "subject_es": "Chat interno — Transferencia en vivo",
        "body_es": "¿Hay algún gerente de adquisiciones disponible ahorita? Tengo en línea a la dueña de la propiedad en Dallas, está lista para escuchar números hoy mismo.",
        "body_ar": "هل فيه مدير استحواذ متاح دلوقتي حالاً؟ معايا على الخط صاحبة العقار اللي في دالاس وجاهزة تسمع الأرقام النهارده.",
    },
    {
        "id": 9,
        "channel": "🏢 إيميل داخلي للشركة / HR",
        "title_ar": "طلب إجازة أو استئذان رسمي من المدير والـ HR (Time-Off Request)",
        "subject_es": "Solicitud de permiso — Viernes por la tarde",
        "body_es": "Buen día equipo: Por medio de este correo solicito permiso para ausentarme este viernes a partir de las 3:00 PM por una cita médica. Dejaré todas mis tareas y seguimientos al día antes de salir. Muchas gracias por su comprensión.",
        "body_ar": "نهاركم سعيد: أطلب عن طريق هذا الإيميل إذناً بالانصراف يوم الجمعة القادم بداية من الساعة 3:00 عصراً لموعد طبي. سأترك كل مهامي ومتابعاتي مكتملة قبل الخروج. شكراً جزيلاً لتفهمكم.",
    },
    {
        "id": 10,
        "channel": "🖥️ رسالة للدعم الفني (IT)",
        "title_ar": "إبلاغ قسم السيستم عن مشكلة في الدايلر أو الـ CRM (IT Ticket)",
        "subject_es": "Problema de acceso en el marcador automático",
        "body_es": "Hola equipo de soporte: Desde hace diez minutos el marcador no conecta las llamadas salientes, aunque mi internet funciona bien. Ya reinicié la computadora. ¿Me pueden apoyar a revisarlo, por favor?",
        "body_ar": "أهلاً فريق الدعم الفني: من عشر دقائق برنامج الدايلر مش بيوصل المكالمات الصادرة رغم إن الإنترنت عندي شغال كويس. عملت ريستارت للكمبيوتر بالفعل. ممكن تساعدوني في مراجعته لو سمحتم؟",
    },
]


def get_business_spanish_bundle() -> Dict:
    flat_items = []
    iid = 0
    for cat in BUSINESS_CATEGORIES:
        for es, en, ar, ex_es, ex_ar in cat["items"]:
            iid += 1
            flat_items.append(
                {
                    "id": iid,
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
            for c in BUSINESS_CATEGORIES
        ],
        "items": flat_items,
        "templates": BUSINESS_TEMPLATES,
    }


if __name__ == "__main__":
    b = get_business_spanish_bundle()
    assert len(b["categories"]) == 5
    assert len(b["templates"]) == 10
    print(f"VERIFIED BUSINESS SPANISH MODULE: {len(b['items'])} terms across {len(b['categories'])} categories + {len(b['templates'])} templates!")
