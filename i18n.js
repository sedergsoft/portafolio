/* ============================================================
   SedergSoft · i18n + Chatbot
   Idiomas: es (por defecto), en, ru
   ============================================================ */
(function () {
  'use strict';

  var STORAGE_KEY = 'sederg-lang';
  var DEFAULT_LANG = 'es';
  var SUPPORTED = ['es', 'en', 'ru'];
  var manualChoice = false;
  var IP_ENDPOINT = 'https://get.geojs.io/v1/ip/country.json';

  // Spanish-speaking countries (ISO 3166-1 alpha-2).
  var ES_COUNTRIES = ('ES MX AR CO CL PE VE EC GT CU BO DO HN PY SV NI CR PA UY PR GQ').split(' ');
  // Countries where Russian is an official or widely used business language.
  var RU_COUNTRIES = ('RU BY KZ KG UZ TJ TM AM AZ MD').split(' ');

  var T = {
    // NAV / BRAND
    'nav.skip':        { es: 'Saltar al contenido', en: 'Skip to content', ru: 'Перейти к содержанию' },
    'brand.sub':       { es: 'Software studio', en: 'Software studio', ru: 'Студия разработки' },
    'nav.home':        { es: 'Inicio', en: 'Home', ru: 'Главная' },
    'nav.services':    { es: 'Servicios', en: 'Services', ru: 'Услуги' },
    'nav.ai':          { es: 'IA', en: 'AI', ru: 'ИИ' },
    'nav.pricing':     { es: 'Tarifas', en: 'Pricing', ru: 'Цены' },
    'nav.projects':    { es: 'Proyectos', en: 'Projects', ru: 'Проекты' },
    'nav.process':     { es: 'Proceso', en: 'Process', ru: 'Процесс' },
    'nav.faq':         { es: 'FAQ', en: 'FAQ', ru: 'FAQ' },
    'nav.whatsapp':    { es: 'Hablemos por WhatsApp', en: 'Chat on WhatsApp', ru: 'Написать в WhatsApp' },
    'nav.cta':         { es: 'Hablemos', en: "Let's talk", ru: 'Связаться' },
    'nav.aria':        { es: 'Navegación principal', en: 'Main navigation', ru: 'Основная навигация' },
    'nav.burger':      { es: 'Abrir menú', en: 'Open menu', ru: 'Открыть меню' },
    'nav.burgerClose': { es: 'Cerrar menú', en: 'Close menu', ru: 'Закрыть меню' },
    'nav.langAria':    { es: 'Seleccionar idioma', en: 'Select language', ru: 'Выбрать язык' },
    'header.status':   { es: 'Disponible para proyectos', en: 'Available for projects', ru: 'Открыты для проектов' },
    'aria.github':     { es: 'GitHub de SedergSoft', en: 'SedergSoft on GitHub', ru: 'SedergSoft на GitHub' },
    'aria.telegram':   { es: 'Telegram de SedergSoft', en: 'SedergSoft on Telegram', ru: 'SedergSoft в Telegram' },

    // HERO
    'hero.kicker': { es: 'Estudio de software · La Habana → el mundo', en: 'Software studio · Havana → the world', ru: 'Студия разработки · Гавана → весь мир' },
    'hero.badge': { es: 'Nuevo · Asistente IA integrado', en: 'New · AI assistant built in', ru: 'Новое · Встроенный ИИ-ассистент' },
    'hero.title': {
      es: 'Sitios web que <span class="grad">trabajan por su negocio.</span>',
      en: 'Websites that <span class="grad">work for your business.</span>',
      ru: 'Сайты, которые <span class="grad">работают на ваш бизнес.</span>'
    },
    'hero.sub': {
      es: 'Diseño, desarrollo e IA aplicada. Del concepto al dominio, con alcance cerrado, precio claro y entrega por etapas.',
      en: 'Design, development and applied AI. From concept to domain, with a fixed scope, clear pricing and staged delivery.',
      ru: 'Дизайн, разработка и практическое применение ИИ. От идеи до домена — с фиксированным объёмом, понятной ценой и поэтапной сдачей.'
    },
    'hero.cta1': { es: 'Calcular mi proyecto', en: 'Get a project estimate', ru: 'Рассчитать проект' },
    'hero.cta2': { es: 'Ver proyectos', en: 'See projects', ru: 'Смотреть проекты' },
    'hero.note': {
      es: 'Planes desde $490 USD. Los primeros 10 proyectos incluyen dominio gratis y un mes de Care.',
      en: 'Plans from $490 USD. The first 10 projects include a free domain and one month of Care.',
      ru: 'Планы от $490 USD. Первые 10 проектов — домен бесплатно и месяц Care.'
    },
    'hero.stat1.v': { es: '10', en: '10', ru: '10' },
    'hero.stat1.l': { es: 'proyectos fundadores', en: 'founder projects', ru: 'проектов основателя' },
    'hero.stat2.v': { es: '3', en: '3', ru: '3' },
    'hero.stat2.l': { es: 'idiomas de trabajo', en: 'working languages', ru: 'рабочих языка' },
    'hero.stat3.v': { es: '24 h', en: '24 h', ru: '24 ч' },
    'hero.stat3.l': { es: 'respuesta media', en: 'average response', ru: 'средний ответ' },
    'hero.stat4.v': { es: '98', en: '98', ru: '98' },
    'hero.stat4.l': { es: 'rendimiento objetivo', en: 'performance target', ru: 'целевая производительность' },
    'hero.visual.project': { es: 'Nuevo sitio web', en: 'New website', ru: 'Новый сайт' },
    'hero.visual.status': { es: 'En progreso', en: 'In progress', ru: 'В работе' },
    'hero.visual.kicker': { es: 'Estudio de software', en: 'Software studio', ru: 'Студия разработки' },
    'hero.visual.headline': {
      es: 'Diseño que convierte.<br>Código que escala.',
      en: 'Design that converts.<br>Code that scales.',
      ru: 'Дизайн, который продаёт.<br>Код, который масштабируется.'
    },
    'hero.visual.cta': { es: 'Solicitar propuesta', en: 'Request a proposal', ru: 'Запросить предложение' },
    'hero.visual.perf': { es: 'Rendimiento', en: 'Performance', ru: 'Производительность' },
    'hero.visual.seo': { es: 'SEO', en: 'SEO', ru: 'SEO' },
    'hero.visual.a11y': { es: 'Accesibilidad', en: 'Accessibility', ru: 'Доступность' },
    'hero.visual.deploy': { es: 'Deploy listo', en: 'Deploy ready', ru: 'Деплой готов' },
    'hero.visual.deploySub': { es: 'HTTPS · GitHub Pages', en: 'HTTPS · GitHub Pages', ru: 'HTTPS · GitHub Pages' },
    'hero.float.ai.t': { es: 'Asistente IA', en: 'AI assistant', ru: 'ИИ-ассистент' },
    'hero.float.ai.d': { es: 'Responde 24/7 en 3 idiomas', en: 'Replies 24/7 in 3 languages', ru: 'Отвечает 24/7 на 3 языках' },
    'hero.scroll': { es: 'Desliza para explorar', en: 'Scroll to explore', ru: 'Листайте дальше' },
    'marquee.label': { es: 'Stack moderno · IA aplicada · Entrega real', en: 'Modern stack · Applied AI · Real delivery', ru: 'Современный стек · ИИ на практике · Реальный результат' },
    'hero.mock.live': { es: 'En línea', en: 'Live', ru: 'Онлайн' },
    'hero.mock.home': { es: 'Inicio', en: 'Home', ru: 'Главная' },
    'hero.mock.alum': { es: 'Aluminio', en: 'Aluminum', ru: 'Алюминий' },
    'hero.mock.catalog': { es: 'Catálogo', en: 'Catalog', ru: 'Каталог' },
    'hero.mock.contact': { es: 'Contacto', en: 'Contact', ru: 'Контакты' },
    'hero.mock.kicker': { es: 'Aluminio a medida', en: 'Custom aluminum', ru: 'Алюминий на заказ' },
    'hero.mock.headline': {
      es: 'Espacios que se<br>abren a <em>su medida.</em>',
      en: 'Spaces that open<br><em>made for you.</em>',
      ru: 'Пространства,<br>созданные <em>для вас.</em>'
    },
    'hero.mock.cta': { es: 'Solicitar cotización <i>→</i>', en: 'Request a quote <i>→</i>', ru: 'Запросить расчёт <i>→</i>' },
    'hero.mock.s1': { es: '<i></i> Ventanas', en: '<i></i> Windows', ru: '<i></i> Окна' },
    'hero.mock.s2': { es: '<i></i> Puertas', en: '<i></i> Doors', ru: '<i></i> Двери' },
    'hero.mock.s3': { es: '<i></i> Armarios', en: '<i></i> Wardrobes', ru: '<i></i> Шкафы' },
    'hero.mock.s4': { es: '<i></i> Fachadas', en: '<i></i> Facades', ru: '<i></i> Фасады' },
    'hero.float.published': { es: 'Sitio publicado', en: 'Site published', ru: 'Сайт опубликован' },
    'hero.float.publishedSub': { es: 'Listo para recibir visitas', en: 'Ready for visitors', ru: 'Готов принимать посетителей' },
    'hero.float.fast': { es: 'Carga rápida', en: 'Fast loading', ru: 'Быстрая загрузка' },
    'hero.float.fastSub': { es: 'Optimizado desde el inicio', en: 'Optimized from day one', ru: 'Оптимизирован с самого начала' },
    'hero.float.resp': { es: '100 % adaptable', en: '100% responsive', ru: '100% адаптивность' },
    'hero.float.respSub': { es: 'Móvil, tablet y escritorio', en: 'Mobile, tablet & desktop', ru: 'Телефон, планшет и компьютер' },

    // TRUST
    'trust.1': { es: 'Diseño a medida', en: 'Custom design', ru: 'Индивидуальный дизайн' },
    'trust.2': { es: 'Código propio y mantenible', en: 'Clean, maintainable code', ru: 'Собственный поддерживаемый код' },
    'trust.3': { es: 'Entrega por etapas', en: 'Staged delivery', ru: 'Поэтапная сдача' },
    'trust.4': { es: 'Trato directo con el desarrollador', en: 'Direct contact with the developer', ru: 'Прямая связь с разработчиком' },

    // SERVICES
    'svc.kicker': { es: 'Servicios', en: 'Services', ru: 'Услуги' },
    'svc.title': { es: 'Todo lo que necesita para<br class="br-desktop"> <span class="blue">tener presencia en internet.</span>', en: 'Everything you need to<br class="br-desktop"> <span class="blue">be present online.</span>', ru: 'Всё, что нужно для<br class="br-desktop"> <span class="blue">присутствия в интернете.</span>' },
    'svc.lead': { es: 'Desde una página enfocada en una campaña hasta un catálogo completo con panel de administración. El alcance se define según su negocio, no al revés.', en: 'From a campaign-focused landing page to a full catalog with an admin panel. The scope is defined by your business, not the other way around.', ru: 'От лендинга под рекламную кампанию до полноценного каталога с админ-панелью. Объём работ определяется задачами вашего бизнеса.' },
    'svc.1.title': { es: 'Landing page', en: 'Landing page', ru: 'Лендинг' },
    'svc.1.desc': { es: 'Una sola página, enfocada en una acción: cotizar, reservar o escribir. Ideal para lanzamientos y campañas publicitarias.', en: 'A single page focused on one action: get a quote, book, or get in touch. Ideal for launches and ad campaigns.', ru: 'Одна страница с одним действием: запросить расчёт, записаться или написать. Идеально для запусков и рекламы.' },
    'svc.2.title': { es: 'Sitio corporativo', en: 'Corporate website', ru: 'Корпоративный сайт' },
    'svc.2.desc': { es: 'De 3 a 6 páginas para presentar su empresa, servicios, equipo y casos. La base digital que respalda su marca.', en: '3 to 6 pages to present your company, services, team and work. The digital foundation that supports your brand.', ru: 'От 3 до 6 страниц для презентации компании, услуг, команды и кейсов. Цифровая основа вашего бренда.' },
    'svc.3.title': { es: 'Catálogo o tienda', en: 'Catalog or store', ru: 'Каталог или магазин' },
    'svc.3.desc': { es: 'Productos, categorías, fichas y consultas o pedidos. Con un panel para actualizar el contenido sin tocar código.', en: 'Products, categories, detail pages and inquiries or orders. With a panel to update content without touching code.', ru: 'Товары, категории, карточки и заявки или заказы. С панелью для обновления контента без кода.' },
    'svc.4.title': { es: 'Rediseño y migración', en: 'Redesign & migration', ru: 'Редизайн и перенос' },
    'svc.4.desc': { es: 'Modernizo un sitio existente sin perder posiciones: nueva imagen, mejor velocidad, estructura y experiencia en móvil.', en: 'Modernize an existing site without losing rankings: new look, better speed, structure and mobile experience.', ru: 'Обновлю существующий сайт без потери позиций: новый облик, выше скорость, структура и удобство на мобильных.' },
    'svc.5.title': { es: 'SEO técnico', en: 'Technical SEO', ru: 'Техническое SEO' },
    'svc.5.desc': { es: 'Metadatos, datos estructurados, sitemap, velocidad y accesibilidad para que los buscadores entiendan su contenido.', en: 'Metadata, structured data, sitemap, speed and accessibility so search engines understand your content.', ru: 'Метаданные, структурированные данные, sitemap, скорость и доступность, чтобы поисковики понимали ваш контент.' },
    'svc.6.title': { es: 'Mantenimiento', en: 'Maintenance', ru: 'Поддержка' },
    'svc.6.desc': { es: 'Actualizaciones, cambios de contenido, copias de seguridad y acompañamiento después del lanzamiento.', en: 'Updates, content changes, backups and ongoing support after launch.', ru: 'Обновления, изменение контента, резервные копии и сопровождение после запуска.' },
    'svc.7.title': { es: 'IA aplicada', en: 'Applied AI', ru: 'ИИ на практике' },
    'svc.7.desc': { es: 'Asistentes de atención, automatizaciones y contenido asistido por IA, conectados a su web y a sus procesos.', en: 'Support assistants, automations and AI-assisted content, connected to your website and workflows.', ru: 'Ассистенты поддержки, автоматизации и контент с помощью ИИ — в связке с сайтом и процессами.' },
    'svc.cta': { es: 'Solicitar', en: 'Request', ru: 'Запросить' },
    'svc.7.cta': { es: 'Quiero IA en mi web', en: 'Add AI to my site', ru: 'Хочу ИИ на сайте' },

    // AI SECTION
    'ai.kicker': { es: 'IA aplicada', en: 'Applied AI', ru: 'ИИ на практике' },
    'ai.title': { es: 'Un asistente que <span class="grad">atiende mientras usted trabaja.</span>', en: 'An assistant that <span class="grad">works while you do.</span>', ru: 'Ассистент, который <span class="grad">работает, пока вы заняты.</span>' },
    'ai.lead': { es: 'Integramos IA en su sitio para responder preguntas, calificar clientes y automatizar tareas. Este mismo sitio ya usa un asistente entrenado con nuestros servicios, precios y procesos.', en: 'We integrate AI into your site to answer questions, qualify leads and automate tasks. This very site already uses an assistant trained on our services, pricing and process.', ru: 'Встраиваем ИИ в сайт: он отвечает на вопросы, квалифицирует клиентов и автоматизирует задачи. Этот сайт уже использует ассистента, обученного на наших услугах, ценах и процессе.' },
    'ai.1.t': { es: 'Atención 24/7', en: '24/7 support', ru: 'Поддержка 24/7' },
    'ai.1.d': { es: 'Responde dudas frecuentes y recoge el contexto del cliente antes de pasar a WhatsApp.', en: 'Answers common questions and gathers context before handing off to WhatsApp.', ru: 'Отвечает на частые вопросы и собирает контекст до перехода в WhatsApp.' },
    'ai.2.t': { es: 'Tres idiomas', en: 'Three languages', ru: 'Три языка' },
    'ai.2.d': { es: 'Detecta el idioma del visitante y responde en español, inglés o ruso.', en: 'Detects the visitor’s language and replies in Spanish, English or Russian.', ru: 'Определяет язык посетителя и отвечает на испанском, английском или русском.' },
    'ai.3.t': { es: 'Enfocado en vender', en: 'Built to convert', ru: 'Ориентирован на продажи' },
    'ai.3.d': { es: 'Califica el proyecto, recomienda un plan y entrega un resumen listo para cotizar.', en: 'Qualifies the project, recommends a plan and delivers a quote-ready summary.', ru: 'Квалифицирует проект, рекомендует план и передаёт готовую к расчёту сводку.' },
    'ai.4.t': { es: 'Con límites claros', en: 'Clear boundaries', ru: 'Чёткие границы' },
    'ai.4.d': { es: 'No inventa precios ni promesas: cuando no sabe, deriva a una persona.', en: 'It does not invent prices or promises: when unsure, it hands off to a person.', ru: 'Не выдумывает цены и обещания: если не знает — передаёт человеку.' },
    'ai.cta': { es: 'Probar el asistente', en: 'Try the assistant', ru: 'Попробовать ассистента' },
    'ai.note': { es: 'Asistente híbrido: conocimiento local + IA generativa. Sin enviar datos sensibles.', en: 'Hybrid assistant: local knowledge + generative AI. Do not send sensitive data.', ru: 'Гибридный ассистент: локальные знания + генеративный ИИ. Не отправляйте конфиденциальные данные.' },
    'ai.mock.badge': { es: 'IA en línea', en: 'AI online', ru: 'ИИ онлайн' },
    'ai.mock.q1': { es: '¿Cuánto cuesta una tienda?', en: 'How much does a store cost?', ru: 'Сколько стоит магазин?' },
    'ai.mock.a1': { es: 'El plan <b>Pro</b> parte de <b>$1,990</b> e incluye hasta 30 productos. ¿Cuántos necesita?', en: 'The <b>Pro</b> plan starts at <b>$1,990</b> and includes up to 30 products. How many do you need?', ru: 'План <b>Pro</b> — от <b>$1,990</b>, до 30 товаров. Сколько вам нужно?' },
    'ai.mock.q2': { es: 'Unos 20', en: 'About 20', ru: 'Около 20' },
    'ai.mock.a2': { es: 'Perfecto: Pro encaja. ¿Quiere que prepare el alcance y el plazo?', en: 'Perfect: Pro fits. Want me to prepare the scope and timeline?', ru: 'Отлично: Pro подходит. Подготовить объём и сроки?' },
    'ai.mock.typing': { es: 'Escribiendo…', en: 'Typing…', ru: 'Печатает…' },

    // STRUCTURE
    'str.kicker': { es: 'Estructura que genera confianza', en: 'A structure that builds trust', ru: 'Структура, которая вызывает доверие' },
    'str.title': { es: 'Una web clara que lleva<br class="br-desktop"> al visitante <span class="blue">paso a paso.</span>', en: 'A clear website that guides<br class="br-desktop"> visitors <span class="blue">step by step.</span>', ru: 'Понятный сайт, который ведёт<br class="br-desktop"> посетителя <span class="blue">шаг за шагом.</span>' },
    'str.lead': { es: 'No es un conjunto de bloques bonitos. Es un recorrido pensado para que la persona entienda su oferta, resuelva sus dudas y dé el siguiente paso.', en: "It's not just a set of pretty blocks. It's a journey designed so people understand your offer, clear their doubts, and take the next step.", ru: 'Это не просто набор красивых блоков. Это путь, который помогает понять предложение, снять сомнения и сделать следующий шаг.' },
    'str.1.title': { es: 'Atención', en: 'Attention', ru: 'Внимание' },
    'str.1.desc': { es: 'Un primer pantallazo que explica qué hace, para quién es y por qué importa.', en: 'A first screen that explains what you do, who it’s for, and why it matters.', ru: 'Первый экран, который объясняет, что вы делаете, для кого и почему это важно.' },
    'str.2.title': { es: 'Interés', en: 'Interest', ru: 'Интерес' },
    'str.2.desc': { es: 'Beneficios concretos en lugar de listas interminables de características.', en: 'Concrete benefits instead of endless feature lists.', ru: 'Конкретные преимущества вместо бесконечных списков характеристик.' },
    'str.3.title': { es: 'Confianza', en: 'Trust', ru: 'Доверие' },
    'str.3.desc': { es: 'Proyectos, experiencia, datos y pruebas que reducen la duda antes de contactar.', en: 'Projects, experience, data and proof that reduce doubt before contact.', ru: 'Проекты, опыт, факты и доказательства, которые снимают сомнения перед обращением.' },
    'str.4.title': { es: 'Deseo', en: 'Desire', ru: 'Желание' },
    'str.4.desc': { es: 'El resultado se vuelve tangible: cómo se ve su negocio después de dar el paso.', en: 'The result becomes tangible: how your business looks after taking the step.', ru: 'Результат становится ощутимым: как будет выглядеть ваш бизнес после этого шага.' },
    'str.5.title': { es: 'Contacto', en: 'Contact', ru: 'Контакт' },
    'str.5.desc': { es: 'WhatsApp, formulario o llamada a un clic. Sin fricción y sin pasos innecesarios.', en: 'WhatsApp, form or a call in one click. No friction, no unnecessary steps.', ru: 'WhatsApp, форма или звонок в один клик. Без лишних шагов и трения.' },
    'str.caption': { es: 'Cada bloque responde una pregunta y conduce al siguiente paso.', en: 'Each block answers a question and leads to the next step.', ru: 'Каждый блок отвечает на вопрос и ведёт к следующему шагу.' },

    // PRICING
    'pr.kicker': { es: 'Tarifas y alcance', en: 'Pricing & scope', ru: 'Тарифы и объём' },
    'pr.title': { es: '¿Cuánto cuesta<br class="br-desktop"> <span class="blue">su sitio web?</span>', en: 'How much does<br class="br-desktop"> <span class="blue">your website cost?</span>', ru: 'Сколько стоит<br class="br-desktop"> <span class="blue">ваш сайт?</span>' },
    'pr.note': { es: 'Precios de introducción en USD, calculados por horas estimadas × tarifa base. El presupuesto final se cierra por escrito según el alcance, las integraciones y los contenidos.', en: 'Introductory prices in USD, calculated as estimated hours × base rate. The final quote is fixed in writing according to scope, integrations and content.', ru: 'Вводные цены в USD, рассчитанные как оценка часов × базовая ставка. Итоговая стоимость фиксируется письменно по объёму, интеграциям и контенту.' },
    'pr.from': { es: 'desde', en: 'from', ru: 'от' },
    'pr.promo.badge': { es: 'Programa fundador', en: 'Founder program', ru: 'Программа основателя' },
    'pr.promo.title': { es: 'Primeros 10 proyectos: dominio gratis y 1 mes de Care.', en: 'First 10 projects: free domain and 1 month of Care.', ru: 'Первые 10 проектов: домен бесплатно и 1 месяц Care.' },
    'pr.promo.text': { es: 'Precio de introducción, acompañamiento posterior y caso de estudio opcional. Sin letra pequeña.', en: 'Introductory pricing, post-launch support and an optional case study. No fine print.', ru: 'Вводная цена, поддержка после запуска и кейс по желанию. Без мелкого шрифта.' },
    'pr.promo.btn': { es: 'Reservar cupo', en: 'Reserve a spot', ru: 'Забронировать место' },
    'pr.care.kicker': { es: 'Después de publicar', en: 'After launch', ru: 'После запуска' },
    'pr.care.title': { es: 'Plan Care · $39/mes', en: 'Care plan · $39/month', ru: 'План Care · $39/мес' },
    'pr.care.text': { es: 'Actualizaciones, copias de seguridad, monitoreo y 1 hora de cambios al mes. Sin permanencia.', en: 'Updates, backups, monitoring and 1 hour of changes per month. No lock-in.', ru: 'Обновления, резервные копии, мониторинг и 1 час правок в месяц. Без обязательств.' },
    'pr.care.btn': { es: 'Añadir Care', en: 'Add Care', ru: 'Подключить Care' },
    'pr.foot4': { es: 'Pago completo: 5 % de descuento', en: 'Paid in full: 5% off', ru: 'Полная оплата: скидка 5 %' },
    'pr.currency': { es: 'USD', en: 'USD', ru: 'USD' },
    'pr.1.chip': { es: 'Presencia rápida', en: 'Quick launch', ru: 'Быстрый старт' },
    'pr.1.desc': { es: 'Para lanzar una página profesional cuanto antes, con lo esencial bien hecho.', en: 'To launch a professional page as soon as possible, with the essentials done right.', ru: 'Чтобы запустить профессиональную страницу как можно быстрее, с качественной базой.' },
    'pr.1.term': { es: '3 – 5 días · 1 página', en: '3 – 5 days · 1 page', ru: '3 – 5 дней · 1 страница' },
    'pr.1.text': { es: 'Ideal para un servicio, un producto o una campaña concreta cuando los textos y las fotos ya están disponibles.', en: 'Ideal for a service, a product or a specific campaign when copy and photos are already available.', ru: 'Идеально для услуги, продукта или кампании, когда тексты и фото уже готовы.' },
    'pr.1.i1': { es: 'Landing de hasta 6 bloques', en: 'Landing page with up to 6 sections', ru: 'Лендинг до 6 блоков' },
    'pr.1.i2': { es: 'Estructura y textos base guiados', en: 'Guided structure and base copy', ru: 'Структура и базовые тексты под руководством' },
    'pr.1.i3': { es: 'Diseño adaptable a móvil', en: 'Mobile-responsive design', ru: 'Адаптивный мобильный дизайн' },
    'pr.1.i4': { es: 'Botones de WhatsApp y Telegram', en: 'WhatsApp and Telegram buttons', ru: 'Кнопки WhatsApp и Telegram' },
    'pr.1.i5': { es: 'Formulario de contacto', en: 'Contact form', ru: 'Форма обратной связи' },
    'pr.1.i6': { es: 'SEO básico y metadatos', en: 'Basic SEO and metadata', ru: 'Базовое SEO и метаданные' },
    'pr.1.i7': { es: 'Conexión de dominio', en: 'Domain connection', ru: 'Подключение домена' },
    'pr.1.i8': { es: '2 rondas de ajustes', en: '2 rounds of revisions', ru: '2 раунда правок' },
    'pr.1.i9': { es: '30 días de soporte', en: '30 days of support', ru: '30 дней поддержки' },
    'pr.1.btn': { es: 'Quiero el plan Start', en: 'Choose Start plan', ru: 'Выбрать план Start' },
    'pr.2.chip': { es: 'Más elegido', en: 'Most popular', ru: 'Самый популярный' },
    'pr.2.desc': { es: 'Diseño y desarrollo a medida para un negocio que necesita una presencia completa.', en: 'Custom design and development for a business that needs a complete presence.', ru: 'Индивидуальный дизайн и разработка для бизнеса, которому нужно полноценное присутствие.' },
    'pr.2.term': { es: '7 – 14 días · hasta 6 páginas', en: '7 – 14 days · up to 6 pages', ru: '7 – 14 дней · до 6 страниц' },
    'pr.2.text': { es: 'Para empresas que quieren explicar bien sus servicios, diferenciarse y recibir contactos de calidad.', en: 'For companies that want to explain their services clearly, stand out, and get quality leads.', ru: 'Для компаний, которые хотят ясно представить услуги, выделиться и получать качественные заявки.' },
    'pr.2.i1': { es: 'Análisis del negocio y la competencia', en: 'Business and competitor analysis', ru: 'Анализ бизнеса и конкурентов' },
    'pr.2.i2': { es: 'Arquitectura de la información', en: 'Information architecture', ru: 'Архитектура информации' },
    'pr.2.i3': { es: 'Prototipo de bloques y navegación', en: 'Block and navigation prototype', ru: 'Прототип блоков и навигации' },
    'pr.2.i4': { es: 'Diseño UX/UI personalizado', en: 'Custom UX/UI design', ru: 'Индивидуальный UX/UI дизайн' },
    'pr.2.i5': { es: 'Desarrollo en Astro o React', en: 'Built with Astro or React', ru: 'Разработка на Astro или React' },
    'pr.2.i6': { es: 'Animaciones e interacciones', en: 'Animations and interactions', ru: 'Анимации и взаимодействия' },
    'pr.2.i7': { es: 'Formularios e integraciones', en: 'Forms and integrations', ru: 'Формы и интеграции' },
    'pr.2.i8': { es: 'SEO técnico y datos estructurados', en: 'Technical SEO and structured data', ru: 'Техническое SEO и структурированные данные' },
    'pr.2.i9': { es: 'Velocidad y accesibilidad', en: 'Speed and accessibility', ru: 'Скорость и доступность' },
    'pr.2.i10': { es: 'Publicación y dominio', en: 'Launch and domain setup', ru: 'Публикация и домен' },
    'pr.2.i11': { es: '2 rondas de ajustes', en: '2 rounds of revisions', ru: '2 раунда правок' },
    'pr.2.i12': { es: '30 días de soporte', en: '30 days of support', ru: '30 дней поддержки' },
    'pr.2.btn': { es: 'Quiero el plan Business', en: 'Choose Business plan', ru: 'Выбрать план Business' },
    'pr.3.chip': { es: 'Proyecto completo', en: 'Full project', ru: 'Полный проект' },
    'pr.3.desc': { es: 'Catálogo, tienda o plataforma con panel de administración y procesos de venta.', en: 'Catalog, store or platform with an admin panel and sales workflows.', ru: 'Каталог, магазин или платформа с админ-панелью и процессами продаж.' },
    'pr.3.term': { es: '21 – 30 días · a medida', en: '21 – 30 days · custom', ru: '21 – 30 дней · индивидуально' },
    'pr.3.text': { es: 'Para negocios que venden productos o gestionan un catálogo amplio y necesitan autonomía para actualizarlo.', en: 'For businesses that sell products or manage a large catalog and need autonomy to update it.', ru: 'Для бизнеса, который продаёт товары или управляет большим каталогом и хочет обновлять его самостоятельно.' },
    'pr.3.i1': { es: 'Todo lo incluido en Business', en: 'Everything in Business', ru: 'Всё из плана Business' },
    'pr.3.i2': { es: 'Catálogo de hasta 30 productos con búsqueda', en: 'Catalog of up to 30 products with search', ru: 'Каталог до 30 товаров с поиском' },
    'pr.3.i3': { es: 'Fichas de producto', en: 'Product detail pages', ru: 'Карточки товаров' },
    'pr.3.i4': { es: 'Panel de administración', en: 'Admin panel', ru: 'Панель администратора' },
    'pr.3.i5': { es: 'Carrito y pedidos (o consulta directa)', en: 'Cart and orders (or direct inquiry)', ru: 'Корзина и заказы (или прямая заявка)' },
    'pr.3.i6': { es: 'Pasarela de pago según el país', en: 'Payment gateway for your country', ru: 'Платёжный шлюз под вашу страну' },
    'pr.3.i7': { es: 'Integración con inventario (opcional)', en: 'Inventory integration (optional)', ru: 'Интеграция со складом (опционально)' },
    'pr.3.i8': { es: 'Analítica y embudos', en: 'Analytics and funnels', ru: 'Аналитика и воронки' },
    'pr.3.i9': { es: 'Capacitación de uso', en: 'Usage training', ru: 'Обучение работе' },
    'pr.3.i11': { es: '3 rondas de ajustes', en: '3 rounds of revisions', ru: '3 раунда правок' },
    'pr.3.i10': { es: '60 días de soporte', en: '60 days of support', ru: '60 дней поддержки' },
    'pr.3.btn': { es: 'Quiero el plan Pro', en: 'Choose Pro plan', ru: 'Выбрать план Pro' },
    'pr.foot1': { es: 'Sin costes ocultos', en: 'No hidden costs', ru: 'Без скрытых платежей' },
    'pr.foot2': { es: '50 % para empezar, 50 % al publicar', en: '50% to start, 50% on launch', ru: '50% в начале, 50% при запуске' },
    'pr.foot3': { es: 'Dominio y hosting a su nombre', en: 'Domain and hosting in your name', ru: 'Домен и хостинг на ваше имя' },
    'pr.method.kicker': { es: 'Método de cálculo', en: 'How the price is built', ru: 'Как формируется цена' },
    'pr.method.title': { es: 'El precio sale de un cálculo, no de un número al azar.', en: 'The price comes from a calculation, not a random number.', ru: 'Цена — результат расчёта, а не случайное число.' },
    'pr.method.lead': { es: 'Estimo el trabajo por tareas, lo convierto en horas y aplico una tarifa base. Después contrasto el resultado con métodos formales de ingeniería de software y con el mercado.', en: 'I estimate the work task by task, turn it into hours and apply a base rate. Then I cross-check the result against formal software engineering methods and the market.', ru: 'Оцениваю работу по задачам, перевожу в часы и применяю базовую ставку. Затем сверяю результат с формальными методами программной инженерии и рынком.' },
    'pr.method.1.t': { es: 'Alcance en horas', en: 'Scope in hours', ru: 'Объём в часах' },
    'pr.method.1.d': { es: 'Start ≈ 12 h · Business ≈ 25 h · Pro ≈ 50 h. Incluye diseño, desarrollo, SEO, pruebas y publicación.', en: 'Start ≈ 12 h · Business ≈ 25 h · Pro ≈ 50 h. Includes design, development, SEO, testing and launch.', ru: 'Start ≈ 12 ч · Business ≈ 25 ч · Pro ≈ 50 ч. Включает дизайн, разработку, SEO, тесты и запуск.' },
    'pr.method.2.t': { es: 'Tarifa base', en: 'Base rate', ru: 'Базовая ставка' },
    'pr.method.2.d': { es: '$40/h, por debajo del rango habitual de agencias ($50–100/h) y cerca de la mediana de EE. UU. ($45.85/h, BLS).', en: '$40/h, below the usual agency range ($50–100/h) and close to the US median ($45.85/h, BLS).', ru: '$40/ч — ниже обычного диапазона агентств ($50–100/ч) и близко к медиане США ($45.85/ч, BLS).' },
    'pr.method.3.t': { es: 'Contraste técnico', en: 'Technical cross-check', ru: 'Техническая сверка' },
    'pr.method.3.d': { es: 'Function points (IFPUG / ISO 20926), use case points y COCOMO II para validar el orden de magnitud y no subestimar el alcance.', en: 'Function points (IFPUG / ISO 20926), use case points and COCOMO II to validate the order of magnitude and avoid underestimating scope.', ru: 'Function points (IFPUG / ISO 20926), use case points и COCOMO II — чтобы проверить порядок величины и не недооценить объём.' },
    'pr.method.4.t': { es: 'Cierre y margen', en: 'Fixed quote and margin', ru: 'Фиксация и запас' },
    'pr.method.4.d': { es: 'El presupuesto se cierra por escrito tras el brief, con un margen de estimación de ±15 %. Si el alcance cambia, se recalcula antes de seguir.', en: 'The quote is fixed in writing after the brief, with a ±15% estimation margin. If the scope changes, it is recalculated before proceeding.', ru: 'Смета фиксируется письменно после брифа с запасом ±15 %. Если объём меняется, цена пересчитывается до продолжения работ.' },
    'pr.method.note': { es: 'Referencias: COCOMO II (Boehm), IFPUG / ISO/IEC 20926, use case points (Karzynski & Minkiewicz) y benchmark de mercado 2026 (GoodFirms, BLS).', en: 'References: COCOMO II (Boehm), IFPUG / ISO/IEC 20926, use case points (Karzynski & Minkiewicz) and 2026 market benchmarks (GoodFirms, BLS).', ru: 'Источники: COCOMO II (Boehm), IFPUG / ISO/IEC 20926, use case points (Karzynski & Minkiewicz) и рыночные бенчмарки 2026 (GoodFirms, BLS).' },

    // PORTFOLIO
    'pf.kicker': { es: 'Proyectos reales', en: 'Real projects', ru: 'Реальные проекты' },
    'pf.title': { es: 'Sitios que ya están<br class="br-desktop"> <span class="blue">en línea.</span>', en: 'Websites already<br class="br-desktop"> <span class="blue">live.</span>', ru: 'Сайты, которые уже<br class="br-desktop"> <span class="blue">работают.</span>' },
    'pf.prev': { es: 'Proyecto anterior', en: 'Previous project', ru: 'Предыдущий проект' },
    'pf.next': { es: 'Proyecto siguiente', en: 'Next project', ru: 'Следующий проект' },
    'pf.carousel': { es: 'Carrusel de proyectos', en: 'Project carousel', ru: 'Карусель проектов' },
    'pf.controls': { es: 'Controles del carrusel', en: 'Carousel controls', ru: 'Управление каруселью' },
    'pf.visit': { es: 'Ver sitio', en: 'Visit site', ru: 'Открыть сайт' },
    'pf.demo': { es: 'Ver demo', en: 'View demo', ru: 'Смотреть демо' },
    'pf.github': { es: 'Ver GitHub', en: 'View GitHub', ru: 'Открыть GitHub' },
    'pf.want': { es: 'Quiero algo así', en: 'I want something like this', ru: 'Хочу такой же' },
    'pf.talk': { es: 'Hablemos', en: "Let's talk", ru: 'Обсудить' },
    'pf.all': { es: 'Explorar todos los repositorios', en: 'Explore all repositories', ru: 'Все репозитории' },
    'pf.tag.catalog': { es: 'Catálogo', en: 'Catalog', ru: 'Каталог' },
    'pf.tag.admin': { es: 'Panel admin', en: 'Admin panel', ru: 'Админ-панель' },
    'pf.tag.opensource': { es: 'Open source', en: 'Open source', ru: 'Open source' },
    'pf.tag.docs': { es: 'Documentación', en: 'Documentation', ru: 'Документация' },
    'pf.tag.eng': { es: 'Ingeniería', en: 'Engineering', ru: 'Инженерия' },
    'pf.1.desc': { es: 'Sitio corporativo y catálogo para una empresa de aluminio y materiales de construcción en Cuba. 24 productos, fichas individuales, consultas por WhatsApp y un panel que publica cambios sin tocar el código.', en: 'Corporate website and catalog for an aluminum and construction materials company in Cuba. 24 products, detail pages, WhatsApp inquiries and an admin panel that publishes changes without touching code.', ru: 'Корпоративный сайт и каталог для компании по алюминию и стройматериалам на Кубе. 24 товара, карточки, заявки в WhatsApp и панель, которая публикует изменения без кода.' },
    'pf.2.desc': { es: 'Plataforma fintech para remesas entre Rusia y Cuba. Cotización en vivo, trazabilidad por operación, KYC, ledger de partida doble y panel administrativo, con interfaz en español y ruso.', en: 'Fintech platform for remittances between Russia and Cuba. Live rates, per-operation traceability, KYC, double-entry ledger and admin panel, with Spanish and Russian UI.', ru: 'Финтех-платформа для переводов между Россией и Кубой. Живой курс, трассировка операций, KYC, двойная бухгалтерия и админ-панель на испанском и русском.' },
    'pf.3.title': { es: 'SedergSoft · Perfil técnico', en: 'SedergSoft · Technical profile', ru: 'SedergSoft · Технический профиль' },
    'pf.3.desc': { es: 'Identidad de ingeniería y documentación de proyectos: stack, arquitectura, decisiones técnicas y repositorios públicos. Una muestra de cómo trabajo y cómo explico lo que construyo.', en: 'Engineering identity and project documentation: stack, architecture, technical decisions and public repositories. A sample of how I work and explain what I build.', ru: 'Инженерный профиль и документация проектов: стек, архитектура, технические решения и публичные репозитории. Пример того, как я работаю и объясняю свои решения.' },

    // PROCESS
    'proc.kicker': { es: 'Cómo trabajamos', en: 'How we work', ru: 'Как мы работаем' },
    'proc.title': { es: 'Un proceso claro,<br class="br-desktop"> <span class="blue">sin sorpresas.</span>', en: 'A clear process,<br class="br-desktop"> <span class="blue">no surprises.</span>', ru: 'Понятный процесс<br class="br-desktop"> <span class="blue">без сюрпризов.</span>' },
    'proc.lead': { es: 'Usted siempre sabe en qué etapa estamos, qué falta y qué viene después. Cada fase termina con algo revisable.', en: "You always know what stage we're at, what's missing, and what's next. Each phase ends with something you can review.", ru: 'Вы всегда знаете, на каком мы этапе, чего не хватает и что будет дальше. Каждый этап заканчивается результатом, который можно проверить.' },
    'proc.1.t': { es: 'Conversación inicial', en: 'Initial conversation', ru: 'Первый разговор' },
    'proc.1.d': { es: 'Objetivo, público, alcance y referencias. Sin compromiso.', en: 'Goal, audience, scope and references. No commitment.', ru: 'Цель, аудитория, объём и референсы. Без обязательств.' },
    'proc.2.t': { es: 'Propuesta y alcance', en: 'Proposal & scope', ru: 'Предложение и объём' },
    'proc.2.d': { es: 'Qué incluye, cuánto cuesta y en qué plazo. Todo por escrito.', en: "What's included, how much it costs and the timeline. Everything in writing.", ru: 'Что входит, сколько стоит и сроки. Всё письменно.' },
    'proc.3.t': { es: 'Brief y contenidos', en: 'Brief & content', ru: 'Бриф и контент' },
    'proc.3.d': { es: 'Información, textos, fotos y datos de contacto del negocio.', en: 'Business info, copy, photos and contact details.', ru: 'Информация о бизнесе, тексты, фото и контакты.' },
    'proc.4.t': { es: 'Estructura y prototipo', en: 'Structure & prototype', ru: 'Структура и прототип' },
    'proc.4.d': { es: 'Mapa de páginas y bloques antes de diseñar una sola pantalla.', en: 'Page and block map before designing a single screen.', ru: 'Карта страниц и блоков до дизайна первого экрана.' },
    'proc.5.t': { es: 'Diseño UX/UI', en: 'UX/UI design', ru: 'UX/UI дизайн' },
    'proc.5.d': { es: 'Identidad visual, componentes y adaptación a cada pantalla.', en: 'Visual identity, components and adaptation to every screen.', ru: 'Визуальный стиль, компоненты и адаптация под каждый экран.' },
    'proc.6.t': { es: 'Desarrollo', en: 'Development', ru: 'Разработка' },
    'proc.6.d': { es: 'Astro o React, formularios, integraciones y contenido real.', en: 'Astro or React, forms, integrations and real content.', ru: 'Astro или React, формы, интеграции и реальный контент.' },
    'proc.7.t': { es: 'Pruebas y SEO', en: 'Testing & SEO', ru: 'Тесты и SEO' },
    'proc.7.d': { es: 'Navegadores, móvil, velocidad, metadatos y enlaces.', en: 'Browsers, mobile, speed, metadata and links.', ru: 'Браузеры, мобильные, скорость, метаданные и ссылки.' },
    'proc.8.t': { es: 'Publicación y entrega', en: 'Launch & handoff', ru: 'Запуск и передача' },
    'proc.8.d': { es: 'Dominio, analítica, accesos y una breve capacitación de uso.', en: 'Domain, analytics, access and a short usage walkthrough.', ru: 'Домен, аналитика, доступы и краткое обучение.' },
    'proc.caption': { es: 'Tiempo típico: de 5 a 35 días según el plan y la disponibilidad de contenidos.', en: 'Typical time: 5 to 35 days depending on the plan and content availability.', ru: 'Обычно: от 5 до 35 дней в зависимости от плана и готовности материалов.' },

    // CONTACT
    'ct.kicker': { es: 'Cuénteme su proyecto', en: 'Tell me about your project', ru: 'Расскажите о проекте' },
    'ct.title': { es: 'Hablemos de lo que<br> necesita <span class="blue-light">construir.</span>', en: "Let's talk about what<br> you need to <span class=\"blue-light\">build.</span>", ru: 'Давайте обсудим,<br> что вам нужно <span class="blue-light">создать.</span>' },
    'ct.lead': { es: 'Respondo personalmente. Cuénteme qué hace su negocio y qué necesita; le propondré la estructura y el presupuesto más sensatos.', en: "I reply personally. Tell me what your business does and what you need; I'll suggest the most sensible structure and budget.", ru: 'Отвечаю лично. Расскажите, чем занимается ваш бизнес и что вам нужно — я предложу разумную структуру и бюджет.' },
    'ct.b1.t': { es: 'Respuesta rápida', en: 'Fast response', ru: 'Быстрый ответ' },
    'ct.b1.d': { es: 'Normalmente en menos de 24 horas.', en: 'Usually within 24 hours.', ru: 'Обычно в течение 24 часов.' },
    'ct.b2.t': { es: 'Sin compromiso', en: 'No commitment', ru: 'Без обязательств' },
    'ct.b2.d': { es: 'La primera conversación es para entender el proyecto.', en: 'The first conversation is just to understand the project.', ru: 'Первый разговор — просто чтобы понять задачу.' },
    'ct.b3.t': { es: 'Trabajo remoto', en: 'Remote work', ru: 'Удалённая работа' },
    'ct.b3.d': { es: 'Desde La Habana para clientes en cualquier país.', en: 'From Havana for clients in any country.', ru: 'Из Гаваны для клиентов из любой страны.' },
    'ct.formTitle': { es: 'Solicitar presupuesto', en: 'Request a quote', ru: 'Запросить расчёт' },
    'ct.formSub': { es: 'Complete el formulario y le responderé por WhatsApp o email.', en: "Fill out the form and I'll reply via WhatsApp or email.", ru: 'Заполните форму, и я отвечу в WhatsApp или по email.' },
    'ct.name': { es: 'Nombre', en: 'Name', ru: 'Имя' },
    'ct.namePh': { es: 'Su nombre', en: 'Your name', ru: 'Ваше имя' },
    'ct.contact': { es: 'WhatsApp o email', en: 'WhatsApp or email', ru: 'WhatsApp или email' },
    'ct.contactPh': { es: '¿Cómo le contacto?', en: 'How can I reach you?', ru: 'Как с вами связаться?' },
    'ct.type': { es: 'Qué necesita', en: 'What you need', ru: 'Что вам нужно' },
    'ct.type0': { es: 'Seleccione una opción', en: 'Select an option', ru: 'Выберите вариант' },
    'ct.type1': { es: 'Landing page', en: 'Landing page', ru: 'Лендинг' },
    'ct.type2': { es: 'Sitio corporativo', en: 'Corporate website', ru: 'Корпоративный сайт' },
    'ct.type3': { es: 'Catálogo / tienda', en: 'Catalog / store', ru: 'Каталог / магазин' },
    'ct.type4': { es: 'Rediseño', en: 'Redesign', ru: 'Редизайн' },
    'ct.type5': { es: 'Otro / no estoy seguro', en: 'Other / not sure', ru: 'Другое / не уверен' },
    'ct.msg': { es: 'Cuénteme brevemente', en: 'Tell me briefly', ru: 'Кратко опишите' },
    'ct.msgPh': { es: '¿Qué hace su negocio y qué le gustaría lograr con el sitio?', en: 'What does your business do and what would you like to achieve with the site?', ru: 'Чем занимается ваш бизнес и чего вы хотите достичь с сайтом?' },
    'ct.consent': { es: 'Acepto que SedergSoft use estos datos para responder a mi consulta.', en: 'I agree that SedergSoft may use this data to reply to my inquiry.', ru: 'Я согласен(на), что SedergSoft использует эти данные для ответа на мой запрос.' },
    'ct.privacy': { es: 'Política de privacidad', en: 'Privacy policy', ru: 'Политика конфиденциальности' },
    'ct.submit': { es: 'Enviar por WhatsApp', en: 'Send via WhatsApp', ru: 'Отправить в WhatsApp' },
    'ct.note': { es: 'El formulario abre WhatsApp con su mensaje listo. No se guardan datos en ningún servidor.', en: 'The form opens WhatsApp with your message ready. No data is stored on any server.', ru: 'Форма откроет WhatsApp с готовым сообщением. Данные не сохраняются на сервере.' },
    'ct.errName': { es: 'Escriba su nombre para saber con quién hablo.', en: 'Please enter your name so I know who I\'m talking to.', ru: 'Напишите ваше имя, чтобы я знал, с кем общаюсь.' },
    'ct.errContact': { es: 'Deje un WhatsApp o un email donde pueda responderle.', en: 'Leave a WhatsApp number or email where I can reply.', ru: 'Оставьте WhatsApp или email для ответа.' },
    'ct.errMsg': { es: 'Cuénteme un poco más: al menos una frase sobre su proyecto.', en: 'Tell me a bit more: at least one sentence about your project.', ru: 'Расскажите чуть больше: хотя бы одно предложение о проекте.' },
    'ct.errConsent': { es: 'Necesito su consentimiento para responderle.', en: 'I need your consent to reply.', ru: 'Нужно ваше согласие, чтобы я мог ответить.' },
    'ct.errForm': { es: 'Revise los campos marcados antes de enviar.', en: 'Please check the highlighted fields before sending.', ru: 'Проверьте отмеченные поля перед отправкой.' },
    'ct.opening': { es: 'Abriendo WhatsApp con su mensaje… Si no se abre, escríbame directamente al +7 985 509-12-19.', en: 'Opening WhatsApp with your message… If it doesn\'t open, message me directly at +7 985 509-12-19.', ru: 'Открываю WhatsApp с вашим сообщением… Если не открылось, напишите мне напрямую: +7 985 509-12-19.' },

    // FAQ
    'faq.kicker': { es: 'Preguntas frecuentes', en: 'Frequently asked questions', ru: 'Частые вопросы' },
    'faq.title': { es: 'Respuestas claras antes<br class="br-desktop"> de <span class="blue">empezar.</span>', en: 'Clear answers before<br class="br-desktop"> we <span class="blue">start.</span>', ru: 'Ясные ответы перед<br class="br-desktop"> <span class="blue">началом.</span>' },
    'faq.lead': { es: 'Si su duda no está aquí, escríbame y se la respondo sin rodeos.', en: "If your question isn't here, message me and I'll answer it directly.", ru: 'Если вашего вопроса здесь нет, напишите мне — отвечу прямо.' },

    // FINAL CTA
    'fcta.kicker': { es: '¿Listo para empezar?', en: 'Ready to start?', ru: 'Готовы начать?' },
    'fcta.title': { es: 'Su sitio web puede estar<br class="br-desktop"> <span class="blue">trabajando esta semana.</span>', en: 'Your website could be<br class="br-desktop"> <span class="blue">working this week.</span>', ru: 'Ваш сайт может<br class="br-desktop"> <span class="blue">работать уже на этой неделе.</span>' },
    'fcta.sub': { es: 'Escríbame, cuénteme su idea y le respondo con una propuesta clara.', en: "Message me, tell me your idea, and I'll reply with a clear proposal.", ru: 'Напишите мне, расскажите идею — и я отвечу с понятным предложением.' },
    'fcta.btn1': { es: 'Hablar por WhatsApp', en: 'Chat on WhatsApp', ru: 'Написать в WhatsApp' },
    'fcta.btn2': { es: 'Ver tarifas', en: 'See pricing', ru: 'Смотреть цены' },

    // FOOTER
    'ft.tag': { es: 'Desarrollo web llave en mano desde La Habana para el mundo. Diseño, código y publicación con trato directo.', en: 'Turnkey web development from Havana to the world. Design, code and launch with direct communication.', ru: 'Веб-разработка под ключ из Гаваны для всего мира. Дизайн, код и запуск с прямым общением.' },
    'ft.nav': { es: 'Navegación', en: 'Navigation', ru: 'Навигация' },
    'ft.services': { es: 'Servicios', en: 'Services', ru: 'Услуги' },
    'ft.contact': { es: 'Contacto', en: 'Contact', ru: 'Контакты' },
    'ft.rights': { es: 'Todos los derechos reservados.', en: 'All rights reserved.', ru: 'Все права защищены.' },
    'ft.made': { es: 'Hecho con criterio, desde Cuba hacia el mundo.', en: 'Built with care, from Cuba to the world.', ru: 'Сделано с умом — с Кубы для всего мира.' },
    'ft.privacy': { es: 'Política de privacidad', en: 'Privacy policy', ru: 'Политика конфиденциальности' },
    'ft.available': { es: 'Disponible para proyectos', en: 'Available for projects', ru: 'Открыт для проектов' },

    // CHAT
    'chat.fabStatus': { es: 'IA en línea · responde al instante', en: 'AI online · instant replies', ru: 'ИИ онлайн · отвечает сразу' },
    'chat.title': { es: 'Asistente de SedergSoft', en: 'SedergSoft Assistant', ru: 'Ассистент SedergSoft' },
    'chat.subtitle': { es: 'IA + conocimiento del estudio', en: 'AI + studio knowledge', ru: 'ИИ + знания студии' },
    'chat.placeholder': { es: 'Cuénteme su proyecto o haga una pregunta…', en: 'Tell me about your project or ask anything…', ru: 'Расскажите о проекте или задайте вопрос…' },
    'chat.inputAria': { es: 'Escriba su pregunta', en: 'Type your question', ru: 'Введите вопрос' },
    'chat.send': { es: 'Enviar', en: 'Send', ru: 'Отправить' },
    'chat.footer': { es: '¿Prefiere hablar con una persona?', en: 'Prefer to talk to a person?', ru: 'Хотите поговорить с человеком?' },
    'chat.whatsappLink': { es: 'WhatsApp', en: 'WhatsApp', ru: 'WhatsApp' },
    'chat.handoff': { es: 'Hablar con una persona', en: 'Talk to a person', ru: 'Связаться с человеком' },
    'chat.disclaimer': { es: 'Asistente IA: puede cometer errores. Para datos sensibles, use WhatsApp.', en: 'AI assistant: it can make mistakes. For sensitive data, use WhatsApp.', ru: 'ИИ-ассистент: может ошибаться. Для конфиденциальных данных используйте WhatsApp.' },
    'chat.aiBadge': { es: 'IA', en: 'AI', ru: 'ИИ' },
    'chat.online': { es: 'En línea', en: 'Online', ru: 'Онлайн' },
    'chat.thinking': { es: 'Analizando…', en: 'Thinking…', ru: 'Думаю…' },
    'chat.reset': { es: 'Nueva conversación', en: 'New conversation', ru: 'Новый диалог' },
    'chat.resetAria': { es: 'Empezar una conversación nueva', en: 'Start a new conversation', ru: 'Начать новый диалог' },
    'chat.close': { es: 'Cerrar chat', en: 'Close chat', ru: 'Закрыть чат' },
    'chat.open': { es: 'Abrir el asistente IA', en: 'Open the AI assistant', ru: 'Открыть ИИ-ассистента' },
    'chat.greeting': {
      es: 'Hola 👋 Soy el asistente IA de SedergSoft. Puedo recomendarle un plan, explicar precios y plazos, o preparar el resumen de su proyecto para pasarlo a una persona. ¿Qué necesita?',
      en: "Hi 👋 I'm SedergSoft's AI assistant. I can recommend a plan, explain pricing and timelines, or prepare a project summary for a human. What do you need?",
      ru: 'Привет 👋 Я ИИ-ассистент SedergSoft. Могу рекомендовать план, объяснить цены и сроки или подготовить сводку проекта для человека. Что вам нужно?'
    },
    'chat.fallback': {
      es: 'No quiero inventarle una respuesta. Puedo ayudarle con precios, plazos, alcance, pagos, IA o recomendarle un plan; si prefiere, le paso con una persona por <a href="https://wa.me/79855091219" target="_blank" rel="noopener noreferrer">WhatsApp</a>.',
      en: 'I don’t want to make up an answer. I can help with pricing, timelines, scope, payments, AI or recommend a plan; if you prefer, I’ll hand you over to a person on <a href="https://wa.me/79855091219" target="_blank" rel="noopener noreferrer">WhatsApp</a>.',
      ru: 'Не хочу выдумывать ответ. Могу помочь с ценами, сроками, объёмом, оплатой, ИИ или рекомендовать план; если хотите, передам человеку в <a href="https://wa.me/79855091219" target="_blank" rel="noopener noreferrer">WhatsApp</a>.'
    },
    'chat.aiUnavailable': {
      es: 'La IA no está disponible en este momento, pero puedo responder con la información del sitio. Si su pregunta es muy específica, escríbame por <a href="https://wa.me/79855091219" target="_blank" rel="noopener noreferrer">WhatsApp</a>.',
      en: 'AI is unavailable right now, but I can answer from the site information. If your question is very specific, message me on <a href="https://wa.me/79855091219" target="_blank" rel="noopener noreferrer">WhatsApp</a>.',
      ru: 'ИИ сейчас недоступен, но я могу ответить по информации сайта. Если вопрос очень специфичный, напишите в <a href="https://wa.me/79855091219" target="_blank" rel="noopener noreferrer">WhatsApp</a>.'
    },
    'chat.quoteStart': { es: 'Perfecto. ¿Qué necesita?', en: 'Great. What do you need?', ru: 'Отлично. Что вам нужно?' },
    'chat.quotePages': { es: '¿Cuántas páginas o secciones necesita?', en: 'How many pages or sections do you need?', ru: 'Сколько страниц или разделов нужно?' },
    'chat.quoteProducts': { es: '¿Cuántos productos tendrá el catálogo?', en: 'How many products will the catalog have?', ru: 'Сколько товаров будет в каталоге?' },
    'chat.quoteDeadline': { es: '¿Para cuándo lo necesita?', en: 'When do you need it?', ru: 'К какому сроку нужно?' },
    'chat.handoffSummary': { es: 'Resumen para WhatsApp', en: 'WhatsApp summary', ru: 'Сводка для WhatsApp' },

    // CONTACT (actual copy)
    'ct.lead': { es: 'Respondo personalmente en menos de 24 horas laborables. Si aún no tiene todo definido, no se preocupe: lo vemos juntos y le propongo un camino concreto.', en: "I reply personally within 24 business hours. If you don't have everything defined yet, no worries: we'll figure it out together and I'll propose a clear path.", ru: 'Отвечаю лично в течение 24 рабочих часов. Если у вас ещё не всё определено — не переживайте: разберёмся вместе и я предложу конкретный план.' },
    'ct.b1.t': { es: 'Respuesta rápida', en: 'Fast response', ru: 'Быстрый ответ' },
    'ct.b1.d': { es: 'Normalmente en menos de 24 h.', en: 'Usually within 24 hours.', ru: 'Обычно в течение 24 часов.' },
    'ct.b2.t': { es: 'Presupuesto sin compromiso', en: 'No-obligation quote', ru: 'Расчёт без обязательств' },
    'ct.b2.d': { es: 'Alcance, precio y plazo claros.', en: 'Clear scope, price and timeline.', ru: 'Понятный объём, цена и сроки.' },
    'ct.b3.t': { es: 'Trato directo', en: 'Direct contact', ru: 'Прямой контакт' },
    'ct.b3.d': { es: 'Habla con quien va a construir el sitio.', en: 'You talk to the person who will build the site.', ru: 'Вы общаетесь с тем, кто будет создавать сайт.' },
    'ct.formTitle': { es: 'Cuénteme qué necesita', en: 'Tell me what you need', ru: 'Расскажите, что вам нужно' },
    'ct.formSub': { es: 'Complete los campos y el mensaje se abrirá en WhatsApp, listo para enviar.', en: 'Fill in the fields and the message will open in WhatsApp, ready to send.', ru: 'Заполните поля — сообщение откроется в WhatsApp, готовое к отправке.' },
    'ct.note': { es: 'El formulario abre WhatsApp con su mensaje listo. No se guardan datos en ningún servidor.', en: 'The form opens WhatsApp with your message ready. No data is stored on any server.', ru: 'Форма откроет WhatsApp с готовым сообщением. Данные не сохраняются на сервере.' },

    // INCLUDED
    'inc.kicker': { es: 'Qué incluye', en: "What's included", ru: 'Что входит' },
    'inc.title': { es: 'Un sitio web<br class="br-desktop"> <span class="blue">completo, no solo bonito.</span>', en: 'A website that\'s<br class="br-desktop"> <span class="blue">complete, not just pretty.</span>', ru: 'Сайт<br class="br-desktop"> <span class="blue">полноценный, а не просто красивый.</span>' },
    'inc.lead': { es: 'Estas son las piezas que normalmente forman parte de un proyecto llave en mano. El alcance exacto se adapta a su caso.', en: 'These are the pieces that usually make up a turnkey project. The exact scope is adapted to your case.', ru: 'Вот элементы, которые обычно входят в проект под ключ. Точный объём подбирается под вашу задачу.' },
    'inc.1.t': { es: 'Análisis del negocio', en: 'Business analysis', ru: 'Анализ бизнеса' },
    'inc.1.d': { es: 'Producto, público, competencia y objetivo del sitio.', en: 'Product, audience, competition and site goal.', ru: 'Продукт, аудитория, конкуренты и цель сайта.' },
    'inc.2.t': { es: 'Arquitectura del sitio', en: 'Site architecture', ru: 'Архитектура сайта' },
    'inc.2.d': { es: 'Qué páginas existen y cómo se conectan entre sí.', en: 'Which pages exist and how they connect.', ru: 'Какие страницы есть и как они связаны.' },
    'inc.3.t': { es: 'Prototipo de bloques', en: 'Block prototype', ru: 'Прототип блоков' },
    'inc.3.d': { es: 'Estructura y jerarquía antes del diseño visual.', en: 'Structure and hierarchy before visual design.', ru: 'Структура и иерархия до визуального дизайна.' },
    'inc.4.t': { es: 'Diseño UX/UI', en: 'UX/UI design', ru: 'UX/UI дизайн' },
    'inc.4.d': { es: 'Identidad, tipografía, color y componentes consistentes.', en: 'Identity, typography, color and consistent components.', ru: 'Айдентика, типографика, цвет и единые компоненты.' },
    'inc.5.t': { es: 'Desarrollo a medida', en: 'Custom development', ru: 'Индивидуальная разработка' },
    'inc.5.d': { es: 'Código propio, rápido y fácil de mantener.', en: 'Clean, fast and easy-to-maintain code.', ru: 'Собственный, быстрый и удобный в поддержке код.' },
    'inc.6.t': { es: 'Adaptación móvil', en: 'Mobile adaptation', ru: 'Мобильная адаптация' },
    'inc.6.d': { es: 'Experiencia cuidada en teléfono, tablet y escritorio.', en: 'Polished experience on phone, tablet and desktop.', ru: 'Продуманный опыт на телефоне, планшете и компьютере.' },
    'inc.7.t': { es: 'Formularios y avisos', en: 'Forms and notifications', ru: 'Формы и уведомления' },
    'inc.7.d': { es: 'Contacto por WhatsApp, email o el canal que prefiera.', en: 'Contact via WhatsApp, email or your preferred channel.', ru: 'Связь через WhatsApp, email или удобный вам канал.' },
    'inc.8.t': { es: 'Integraciones', en: 'Integrations', ru: 'Интеграции' },
    'inc.8.d': { es: 'Analítica, redes, mapas, pagos o herramientas del negocio.', en: 'Analytics, social, maps, payments or business tools.', ru: 'Аналитика, соцсети, карты, платежи или бизнес-инструменты.' },
    'inc.9.t': { es: 'SEO técnico', en: 'Technical SEO', ru: 'Техническое SEO' },
    'inc.9.d': { es: 'Metadatos, datos estructurados, sitemap y buenas URLs.', en: 'Metadata, structured data, sitemap and clean URLs.', ru: 'Метаданные, структурированные данные, sitemap и правильные URL.' },
    'inc.10.t': { es: 'Analítica', en: 'Analytics', ru: 'Аналитика' },
    'inc.10.d': { es: 'Medición de visitas y acciones para saber qué funciona.', en: 'Tracking visits and actions to see what works.', ru: 'Измерение визитов и действий, чтобы понимать, что работает.' },
    'inc.11.t': { es: 'Publicación y dominio', en: 'Launch & domain', ru: 'Запуск и домен' },
    'inc.11.d': { es: 'Puesta en línea, certificado HTTPS y accesos a su nombre.', en: 'Go-live, HTTPS certificate and access in your name.', ru: 'Публикация, HTTPS-сертификат и доступы на ваше имя.' },
    'inc.12.t': { es: 'Capacitación', en: 'Training', ru: 'Обучение' },
    'inc.12.d': { es: 'Una guía breve para que pueda mover el contenido básico.', en: 'A short guide so you can manage basic content.', ru: 'Краткая инструкция, чтобы вы могли менять базовый контент.' },

    // WHY
    'why.kicker': { es: 'Por qué SedergSoft', en: 'Why SedergSoft', ru: 'Почему SedergSoft' },
    'why.title': { es: 'Tecnología moderna,<br class="br-desktop"> <span class="blue">trato de persona.</span>', en: 'Modern technology,<br class="br-desktop"> <span class="blue">human touch.</span>', ru: 'Современные технологии,<br class="br-desktop"> <span class="blue">человеческий подход.</span>' },
    'why.lead': { es: 'No hay una agencia detrás de varias capas de intermediarios. Hay un ingeniero de software que diseña, construye y responde por lo que entrega.', en: "There's no agency behind layers of middlemen. There's a software engineer who designs, builds and stands behind what he delivers.", ru: 'За этим нет агентства со слоями посредников. Есть инженер-программист, который проектирует, создаёт и отвечает за результат.' },
    'why.1.t': { es: 'Trato directo', en: 'Direct contact', ru: 'Прямой контакт' },
    'why.1.d': { es: 'Habla siempre con la misma persona: quien toma las decisiones técnicas y construye el sitio.', en: 'You always talk to the same person: the one who makes technical decisions and builds the site.', ru: 'Вы всегда общаетесь с одним человеком — тем, кто принимает технические решения и создаёт сайт.' },
    'why.2.t': { es: 'Diseño propio', en: 'Custom design', ru: 'Собственный дизайн' },
    'why.2.d': { es: 'Nada de plantillas rígidas repetidas. La estructura y la imagen se piensan para su negocio.', en: 'No rigid repeated templates. The structure and look are designed for your business.', ru: 'Никаких жёстких повторяющихся шаблонов. Структура и образ создаются под ваш бизнес.' },
    'why.3.t': { es: 'Código mantenible', en: 'Maintainable code', ru: 'Поддерживаемый код' },
    'why.3.d': { es: 'Astro, React, TypeScript y Tailwind. Un sitio que otro desarrollador puede entender y ampliar.', en: 'Astro, React, TypeScript and Tailwind. A site another developer can understand and extend.', ru: 'Astro, React, TypeScript и Tailwind. Сайт, который другой разработчик сможет понять и расширить.' },
    'why.4.t': { es: 'Rendimiento', en: 'Performance', ru: 'Производительность' },
    'why.4.d': { es: 'Sitios estáticos cuando es posible: rápida carga, menos mantenimiento y mejor experiencia.', en: 'Static sites when possible: fast loading, less maintenance and better experience.', ru: 'Статические сайты, когда это возможно: быстрая загрузка, меньше обслуживания и лучший опыт.' },
    'why.5.t': { es: 'Transparencia', en: 'Transparency', ru: 'Прозрачность' },
    'why.5.d': { es: 'Alcance, precio y plazos por escrito. Pagos por etapas y sin costes escondidos.', en: 'Scope, price and timeline in writing. Staged payments and no hidden costs.', ru: 'Объём, цена и сроки письменно. Поэтапная оплата и никаких скрытых расходов.' },
    'why.6.t': { es: 'Acompañamiento', en: 'Ongoing support', ru: 'Сопровождение' },
    'why.6.d': { es: 'Soporte después del lanzamiento para ajustes, contenido y dudas reales del día a día.', en: 'Support after launch for adjustments, content and real day-to-day questions.', ru: 'Поддержка после запуска: правки, контент и реальные повседневные вопросы.' },

    // FINAL CTA (actual)
    'fcta.sub': { es: 'Cuénteme qué necesita. Le respondo con una propuesta clara, sin compromiso y sin tecnicismos innecesarios.', en: "Tell me what you need. I'll reply with a clear proposal, no commitment and no unnecessary jargon.", ru: 'Расскажите, что вам нужно. Я отвечу понятным предложением, без обязательств и лишнего техножаргона.' },
    'fcta.btn1': { es: 'Escribir por WhatsApp', en: 'Message on WhatsApp', ru: 'Написать в WhatsApp' },
    'fcta.btn2': { es: 'Enviar un email', en: 'Send an email', ru: 'Отправить email' },
    'fcta.small': { es: 'O escríbame a <a href="https://t.me/sederg" target="_blank" rel="noopener noreferrer">@sederg</a> en Telegram', en: 'Or message me at <a href="https://t.me/sederg" target="_blank" rel="noopener noreferrer">@sederg</a> on Telegram', ru: 'Или напишите в Telegram: <a href="https://t.me/sederg" target="_blank" rel="noopener noreferrer">@sederg</a>' },

    // FOOTER extras
    'ft.location': { es: 'La Habana, Cuba · Trabajo remoto', en: 'Havana, Cuba · Remote work', ru: 'Гавана, Куба · Удалённая работа' },
    'ft.s1': { es: 'Landing page', en: 'Landing page', ru: 'Лендинг' },
    'ft.s2': { es: 'Sitio corporativo', en: 'Corporate website', ru: 'Корпоративный сайт' },
    'ft.s3': { es: 'Catálogo o tienda', en: 'Catalog or store', ru: 'Каталог или магазин' },
    'ft.s4': { es: 'Rediseño y SEO', en: 'Redesign & SEO', ru: 'Редизайн и SEO' },
    'ft.s5': { es: 'Mantenimiento', en: 'Maintenance', ru: 'Поддержка' },
    'ft.faq': { es: 'Preguntas frecuentes', en: 'FAQ', ru: 'Частые вопросы' },
    'stack.label': { es: 'Herramientas con las que trabajo', en: 'Tools I work with', ru: 'Инструменты, с которыми я работаю' }
  };

  // ---- Meta / page-level translations ----
  var META = {
    es: {
      title: 'Sitios web llave en mano | SedergSoft · Desarrollo web',
      description: 'Diseño y desarrollo de sitios web llave en mano para negocios: landings, webs corporativas, catálogos y tiendas. Astro, React y TypeScript. Desde $490 USD. Contacto directo por WhatsApp, Telegram o email.',
      ogTitle: 'Sitios web llave en mano que trabajan por su negocio | SedergSoft',
      ogDescription: 'Del concepto al dominio: estructura, diseño, desarrollo, SEO y publicación. Sitios a medida desde $490 USD.',
      ogLocale: 'es_ES'
    },
    en: {
      title: 'Turnkey websites | SedergSoft · Web development',
      description: 'Turnkey website design and development for businesses: landing pages, corporate sites, catalogs and stores. Astro, React and TypeScript. From $490 USD. Direct contact via WhatsApp, Telegram or email.',
      ogTitle: 'Turnkey websites that work for your business | SedergSoft',
      ogDescription: 'From concept to domain: structure, design, development, SEO and launch. Custom sites from $490 USD.',
      ogLocale: 'en_US'
    },
    ru: {
      title: 'Сайты под ключ | SedergSoft · Веб-разработка',
      description: 'Разработка сайтов под ключ для бизнеса: лендинги, корпоративные сайты, каталоги и магазины. Astro, React и TypeScript. От $490 USD. Связь через WhatsApp, Telegram или email.',
      ogTitle: 'Сайты под ключ, которые работают на ваш бизнес | SedergSoft',
      ogDescription: 'От идеи до домена: структура, дизайн, разработка, SEO и запуск. Индивидуальные сайты от $490 USD.',
      ogLocale: 'ru_RU'
    }
  };

  // ---- FAQ translations (by index, matching DOM order) ----
  var FAQ = {
    es: [
      ['¿Cómo se calcula el precio?', 'Estimo las horas por tarea y aplico una tarifa base de $40/h: Start ≈12 h → $490 USD; Business ≈25 h → $990 USD; Pro ≈50 h → $1,990 USD. Ese resultado se contrasta con function points, use case points y COCOMO II, y con el mercado. El presupuesto se cierra por escrito tras el brief; dominio y hosting van aparte. Los primeros 10 proyectos incluyen dominio gratis el primer año y un mes de Care.'],
      ['¿Qué incluye un sitio "llave en mano"?', 'Incluye la estructura, el diseño, el desarrollo, la adaptación a móvil, el SEO técnico básico, la conexión del dominio y la publicación. Usted recibe el sitio funcionando, no un archivo a medio terminar.'],
      ['¿Necesito tener los textos y las fotos?', 'Ayuda, pero no es obligatorio. Puedo trabajar con lo que tenga y proponer una estructura de textos base. Si necesita redacción completa o fotografía, lo presupuestamos aparte.'],
      ['¿Cuánto tarda el proyecto?', 'Una landing suele estar lista en 3 a 5 días. Un sitio corporativo, entre 7 y 14 días. Un catálogo o tienda, de 21 a 30 días. El plazo real depende de la rapidez con la que se aprueben los contenidos.'],
      ['¿Cómo se paga?', 'Se trabaja con un 50 % al iniciar y un 50 % al publicar. Si paga el 100 % por adelantado, aplico un 5 % de descuento. Para proyectos grandes se puede dividir en más hitos. El método de pago se acuerda según el país (transferencia, cripto u otro medio disponible).'],
      ['¿El sitio será mío?', 'Sí. El dominio, el hosting y el código quedan a su nombre. No lo dejo atado a una plataforma propietaria ni a mensualidades obligatorias para que el sitio siga existiendo.'],
      ['¿Podré editar el contenido después?', 'Depende del plan. En los proyectos con catálogo o blog se incluye un panel de administración. En landings sencillas, los cambios pequeños se pueden hacer por soporte o con una guía.'],
      ['¿Trabaja con clientes fuera de Cuba?', 'Sí. Trabajo de forma remota con clientes en cualquier país. La comunicación se hace por WhatsApp, Telegram, correo o videollamada, y los pagos se coordinan según el país.'],
      ['¿Mi web aparecerá en Google?', 'Se entrega con SEO técnico: metadatos, sitemap, estructura semántica, velocidad y datos estructurados. El posicionamiento orgánico también depende del contenido y del tiempo, pero la base queda bien puesta.'],
      ['¿Qué pasa si necesito algo que no está en los planes?', 'Los planes son referencias. Si necesita una integración específica, un sistema a medida o una funcionalidad especial, lo revisamos y le doy un presupuesto personalizado. Los sistemas a medida parten de $3,500.'],
      ['¿Ofrece mantenimiento después de publicar?', 'Sí. Puedo encargarme de cambios, nuevas secciones, actualizaciones y soporte continuo. También puede quedarse con todo y gestionarlo por su cuenta.'],
      ['¿Qué tecnologías usa?', 'Para sitios rápidos y estáticos: Astro, HTML, CSS y JavaScript. Para interfaces más dinámicas: React y TypeScript. Para backends y paneles: PHP (Yii2) y PostgreSQL. Elijo la herramienta por el problema, no al revés.'],
      ['¿Qué pasa si no me gusta el diseño?', 'Antes de desarrollar se valida la estructura y la dirección visual. El proceso incluye rondas de ajustes (2 o 3 según el plan) para que el resultado final se sienta suyo.']
    ],
    en: [
      ['How is the price calculated?', 'I estimate hours per task and apply a $40/h base rate: Start ≈12 h → $490 USD; Business ≈25 h → $990 USD; Pro ≈50 h → $1,990 USD. The result is cross-checked with function points, use case points and COCOMO II, and against the market. The quote is fixed in writing after the brief; domain and hosting are separate. The first 10 projects include a free domain for the first year and one month of Care.'],
      ['What does a "turnkey" website include?', 'It includes structure, design, development, mobile adaptation, basic technical SEO, domain connection and launch. You receive a working website, not a half-finished file.'],
      ['Do I need to have the copy and photos ready?', "It helps, but it's not required. I can work with what you have and propose a base content structure. If you need full copywriting or photography, we can quote it separately."],
      ['How long does a project take?', 'A landing page is usually ready in 3 to 5 days. A corporate site takes 7 to 14 days. A catalog or store takes 21 to 30 days. The real timeline depends on how quickly content is approved.'],
      ['How does payment work?', '50% at the start and 50% at launch. If you pay 100% upfront, I apply a 5% discount. Larger projects can be split into more milestones. The payment method is agreed based on your country (transfer, crypto or another available option).'],
      ['Will the website be mine?', "Yes. The domain, hosting and code are in your name. I won't lock you into a proprietary platform or mandatory monthly fees just to keep the site online."],
      ['Will I be able to edit the content later?', 'It depends on the plan. Catalog or blog projects include an admin panel. For simple landing pages, small changes can be handled through support or a short guide.'],
      ['Do you work with clients outside Cuba?', 'Yes. I work remotely with clients in any country. Communication happens via WhatsApp, Telegram, email or video call, and payments are coordinated based on your country.'],
      ['Will my website show up on Google?', "It's delivered with technical SEO: metadata, sitemap, semantic structure, speed and structured data. Organic ranking also depends on content and time, but the foundation is set properly."],
      ["What if I need something not in the plans?", "The plans are reference points. If you need a specific integration, a custom system or a special feature, we'll review it and I'll give you a custom quote. Custom systems start at $3,500."],
      ['Do you offer maintenance after launch?', 'Yes. I can handle changes, new sections, updates and ongoing support. You can also keep everything and manage it yourself.'],
      ['What technologies do you use?', 'For fast static sites: Astro, HTML, CSS and JavaScript. For more dynamic interfaces: React and TypeScript. For backends and panels: PHP (Yii2) and PostgreSQL. I choose the tool for the problem, not the other way around.'],
      ["What if I don't like the design?", 'The structure and visual direction are validated before development. The process includes revision rounds (2 or 3 depending on the plan) so the final result feels like yours.']
    ],
    ru: [
      ['Как рассчитывается цена?', 'Оцениваю часы по задачам и применяю базовую ставку $40/ч: Start ≈12 ч → $490 USD; Business ≈25 ч → $990 USD; Pro ≈50 ч → $1,990 USD. Результат сверяю с function points, use case points и COCOMO II, а также с рынком. Смета фиксируется письменно после брифа; домен и хостинг оплачиваются отдельно. Первые 10 проектов включают бесплатный домен на первый год и месяц Care.'],
      ['Что входит в сайт «под ключ»?', 'Входит структура, дизайн, разработка, мобильная адаптация, базовое техническое SEO, подключение домена и запуск. Вы получаете работающий сайт, а не недоделанный файл.'],
      ['Нужны ли готовые тексты и фото?', 'Это помогает, но не обязательно. Я могу работать с тем, что есть, и предложить базовую структуру текстов. Если нужна полноценная копирайтинг или фотосъёмка — посчитаем отдельно.'],
      ['Сколько занимает проект?', 'Лендинг обычно готов за 3–5 дней. Корпоративный сайт — за 7–14 дней. Каталог или магазин — 21–30 дней. Реальный срок зависит от скорости согласования материалов.'],
      ['Как происходит оплата?', '50% в начале и 50% при запуске. При полной предоплате действует скидка 5 %. Крупные проекты можно разделить на больше этапов. Способ оплаты согласуем в зависимости от страны (перевод, крипто или другой вариант).'],
      ['Сайт будет моим?', 'Да. Домен, хостинг и код оформляются на ваше имя. Я не привязываю вас к проприетарной платформе или обязательной ежемесячной плате, чтобы сайт продолжал работать.'],
      ['Смогу ли я потом редактировать контент?', 'Зависит от плана. В проектах с каталогом или блогом есть админ-панель. Для простых лендингов небольшие изменения можно сделать через поддержку или по инструкции.'],
      ['Вы работаете с клиентами вне Кубы?', 'Да. Я работаю удалённо с клиентами из любой страны. Общение — через WhatsApp, Telegram, email или видеозвонок, а оплату согласуем в зависимости от страны.'],
      ['Мой сайт появится в Google?', 'Сайт сдаётся с техническим SEO: метаданные, sitemap, семантическая структура, скорость и структурированные данные. Органическое продвижение зависит и от контента, и от времени, но основа будет правильной.'],
      ['Что если мне нужно что-то не из тарифов?', 'Тарифы — это ориентиры. Если нужна особая интеграция, индивидуальная система или специальная функция, мы обсудим это и я подготовлю персональный расчёт. Индивидуальные системы — от $3,500.'],
      ['Есть ли поддержка после запуска?', 'Да. Я могу взять на себя изменения, новые разделы, обновления и постоянную поддержку. Также вы можете забрать всё и управлять сайтом самостоятельно.'],
      ['Какие технологии вы используете?', 'Для быстрых статических сайтов: Astro, HTML, CSS и JavaScript. Для динамичных интерфейсов: React и TypeScript. Для бэкенда и панелей: PHP (Yii2) и PostgreSQL. Выбираю инструмент под задачу, а не наоборот.'],
      ['Что если мне не понравится дизайн?', 'Структура и визуальное направление согласуются до разработки. В процессе есть раунды правок (2 или 3 в зависимости от плана), чтобы результат был вашим.']
    ]
  };

  // ---- Chatbot knowledge ----
  var CHAT_CHIPS = {
    es: ['💰 Precios', '⏱️ Plazos', '🛠️ Servicios', '📦 ¿Qué incluye?', '💳 Pagos', '🚀 ¿Cómo empezamos?'],
    en: ['💰 Pricing', '⏱️ Timeline', '🛠️ Services', '📦 What\'s included?', '💳 Payments', '🚀 How to start?'],
    ru: ['💰 Цены', '⏱️ Сроки', '🛠️ Услуги', '📦 Что входит?', '💳 Оплата', '🚀 Как начать?']
  };

  function normalize(s) {
    s = (s || '').toLowerCase();
    try { s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) {}
    return s;
  }

  function chatAnswer(lang, text) {
    var t = normalize(text);
    var en = lang === 'en';
    var ru = lang === 'ru';

    var explicitPrice = /precio|presupuesto|tarifa|coste|costo|\bprice\b|pricing|\bcost\b|budget|quote|стои|цен|бюджет|тариф/.test(t);
    var explicitTime = /plazo|tiempo|tarda|tardan|demora|dias|semanas|how long|timeline|deadline|\bdays\b|\bweeks\b|срок|дней|недел|когда|долго|время|занима/.test(t);
    var priceQuestion = /cuanto (cuesta|vale|sale|cobra|es)|cuanto sale|precio|presupuesto|tarifa|coste|costo|price|pricing|cost|budget|quote|стои|цен|бюджет|сколько стоит|тариф/.test(t);
    // If the visitor names a project type, the specific answer below is more useful
    // than the generic price list (it still includes the relevant price).
    var namedProject = /landing|pagina web|sitio web|web corporativa|website|corporate site|tienda|ecommerce|e-commerce|carrito|catalogo|shop|store|магазин|каталог|товар|лендинг|сайт|корпоратив/.test(t);

    // timeline first when the question is explicitly about time
    if (explicitTime && !explicitPrice) {
      if (ru) return 'Обычные сроки:\n• <b>Start</b>: 3–5 дней (лендинг)\n• <b>Business</b>: 7–14 дней (корпоративный сайт)\n• <b>Pro</b>: 21–30 дней (каталог или магазин)\n\nСрок начинается после утверждения объёма и основного контента. Есть дедлайн? Напишите в <a href="https://wa.me/79855091219" target="_blank" rel="noopener noreferrer">WhatsApp</a>, обсудим.';
      if (en) return 'Typical timelines:\n• <b>Start</b>: 3–5 days (landing page)\n• <b>Business</b>: 7–14 days (corporate site)\n• <b>Pro</b>: 21–30 days (catalog or store)\n\nThe timeline starts once the scope and main content are approved. Do you have a deadline? Message me on <a href="https://wa.me/79855091219" target="_blank" rel="noopener noreferrer">WhatsApp</a> and we will check it.';
      return 'Plazos habituales:\n• <b>Start</b>: 3–5 días (landing)\n• <b>Business</b>: 7–14 días (web corporativa)\n• <b>Pro</b>: 21–30 días (catálogo o tienda)\n\nEl plazo empieza cuando están aprobados el alcance y los contenidos principales. ¿Tiene una fecha límite? Escríbame por <a href="https://wa.me/79855091219" target="_blank" rel="noopener noreferrer">WhatsApp</a> y lo revisamos.';
    }

    // pricing (generic; specific project questions fall through to their branch)
    if (priceQuestion && !namedProject) {
      if (ru) return 'Ориентировочные цены (USD), с фиксированным объёмом:\n• <b>Start</b> — $490 · лендинг на 1 страницу · 3–5 дней\n• <b>Business</b> — $990 · корпоративный сайт до 6 страниц · 7–14 дней\n• <b>Pro</b> — $1,990 · каталог или магазин с админ-панелью · 21–30 дней\n\nЦена складывается из оценки часов × $40/ч, а не из случайного числа. Если объём меняется, цена пересчитывается. Нужен расчёт под ваш проект? <a href="https://wa.me/79855091219" target="_blank" rel="noopener noreferrer">WhatsApp</a>.';
      if (en) return 'Reference prices (USD), with a fixed scope:\n• <b>Start</b> — $490 · 1-page landing · 3–5 days\n• <b>Business</b> — $990 · corporate site up to 6 pages · 7–14 days\n• <b>Pro</b> — $1,990 · catalog or store with admin panel · 21–30 days\n\nThe price comes from estimated hours × $40/h, not a random number. If the scope changes, it is recalculated. Want a quote for your case? <a href="https://wa.me/79855091219" target="_blank" rel="noopener noreferrer">WhatsApp</a>.';
      return 'Precios de referencia (USD), con alcance cerrado:\n• <b>Start</b> — $490 · landing de 1 página · 3–5 días\n• <b>Business</b> — $990 · web corporativa de hasta 6 páginas · 7–14 días\n• <b>Pro</b> — $1,990 · catálogo o tienda con panel · 21–30 días\n\nEl precio sale de las horas estimadas × $40/h, no de un número al azar. Si el alcance cambia, se recalcula. ¿Quiere un presupuesto para su caso? <a href="https://wa.me/79855091219" target="_blank" rel="noopener noreferrer">WhatsApp</a>.';
    }

    // price objection
    if (/caro|costoso|expensive|too much|дорого|дороговато/.test(t)) {
      if (ru) return 'Понимаю. В цену входят дизайн, разработка, SEO, публикация и поддержка — это не просто «страница». Если бюджет ограничен, можно начать с меньшего объёма и расширять поэтапно. Давайте обсудим, что для вашего бизнеса важнее всего.';
      if (en) return 'I understand. The price includes design, development, SEO, launch and support; it is not just “a page”. If the budget is tight, I can propose a smaller initial scope and expand it in stages. Let us talk and see what is most important for your business.';
      return 'Entiendo. El precio incluye diseño, desarrollo, SEO, publicación y soporte; no es solo “una página”. Si el presupuesto es ajustado, puedo proponer un alcance inicial más pequeño y ampliarlo por etapas. Hablemos y vemos qué es prioritario para su negocio.';
    }

    // store / ecommerce project
    if (/tienda|ecommerce|e-commerce|carrito|catalogo|shop|store|магазин|каталог|товар/.test(t)) {
      if (ru) return 'Для магазина или каталога план <b>Pro</b> начинается от <b>$1,990</b>: каталог с категориями и поиском, карточки товаров, админ-панель, корзина и заказы, платёжный шлюз для вашей страны, аналитика и 60 дней поддержки. Если каталог без онлайн-оплаты, объём корректируется и цена снижается. Примерно сколько у вас товаров?';
      if (en) return 'For a store or catalog, the <b>Pro</b> plan starts at <b>$1,990</b> and includes a catalog with categories and search, product pages, admin panel, cart and orders, a payment gateway for your country, analytics and 60 days of support. If it is a catalog without online payment, the scope is adjusted and the price goes down. Roughly how many products do you have?';
      return 'Para una tienda o catálogo, el plan <b>Pro</b> parte de <b>$1,990</b> e incluye catálogo con categorías y búsqueda, fichas de producto, panel de administración, carrito y pedidos, pasarela de pago según el país, analítica y 60 días de soporte. Si es un catálogo sin pago online, el alcance se ajusta y baja el precio. ¿Cuántos productos tiene aproximadamente?';
    }

    // landing / corporate project
    if (/landing|pagina web|sitio web|web corporativa|website|corporate site|лендинг|сайт|корпоратив/.test(t)) {
      if (ru) return 'Для лендинга план <b>Start</b> начинается от <b>$490</b> (1 страница, 3–5 дней). Если нужно несколько страниц, индивидуальный дизайн и более полное SEO, план <b>Business</b> начинается от <b>$990</b> (до 6 страниц, 7–14 дней). Расскажите, какой у вас бизнес?';
      if (en) return 'For a landing page, the <b>Start</b> plan starts at <b>$490</b> (1 page, 3–5 days). If you need several pages, custom design and fuller SEO, the <b>Business</b> plan starts at <b>$990</b> (up to 6 pages, 7–14 days). What kind of business do you have?';
      return 'Para una landing page, el plan <b>Start</b> parte de <b>$490</b> (1 página, 3–5 días). Si necesita varias páginas, diseño a medida y SEO más completo, el plan <b>Business</b> parte de <b>$990</b> (hasta 6 páginas, 7–14 días). ¿Me cuenta qué tipo de negocio es?';
    }

    // services
    if (/servicio|que haces|ofreces|hacen|service|what do you|услуг|делаете|предлага/.test(t)) {
      if (ru) return 'Основные услуги:\n• Лендинги\n• Корпоративные сайты\n• Каталоги и магазины\n• Редизайн и перенос\n• Техническое SEO\n• Поддержка после запуска\n\nВсё делается под ключ: структура, дизайн, разработка и публикация.';
      if (en) return 'Main services:\n• Landing pages\n• Corporate websites\n• Catalogs and online stores\n• Redesign & migration\n• Technical SEO\n• Post-launch maintenance\n\nEverything is delivered turnkey: structure, design, development and launch.';
      return 'Servicios principales:\n• Landing pages\n• Sitios corporativos\n• Catálogos y tiendas\n• Rediseño y migración\n• SEO técnico\n• Mantenimiento post-lanzamiento\n\nTodo se entrega llave en mano: estructura, diseño, desarrollo y publicación.';
    }

    // includes
    if (/incluye|inclu|include|what.*get|входит|включ/.test(t)) {
      if (ru) return 'Сайт «под ключ» включает: структуру, дизайн, разработку, адаптацию под мобильные, базовое SEO, подключение домена, формы и кнопки связи, публикацию. Домен и хостинг оплачиваются отдельно провайдеру и оформляются на ваше имя. Вы получаете готовый работающий сайт.';
      if (en) return 'A turnkey website includes: structure, design, development, mobile adaptation, basic SEO, domain connection, contact forms and buttons, and launch. Domain and hosting are paid separately to the provider and registered in your name. You get a ready-to-use working site.';
      return 'Un sitio llave en mano incluye: estructura, diseño, desarrollo, adaptación a móvil, SEO básico, conexión de dominio, formularios y botones de contacto, y publicación. El dominio y el hosting se pagan aparte al proveedor y quedan a su nombre. Recibe un sitio listo para funcionar.';
    }

    // payment
    if (/pago|pagar|paga|forma de pago|payment|pay|how to pay|оплат|платеж|заплат/.test(t)) {
      if (ru) return 'Оплата: 50% в начале и 50% при запуске. При полной предоплате действует скидка 5 %. Для крупных проектов возможна разбивка на этапы. Способ оплаты согласуем по вашей стране (перевод, крипто или другой доступный вариант).';
      if (en) return 'Payment: 50% to start and 50% on launch. If you pay 100% upfront, I apply a 5% discount. Larger projects can be split into milestones. The payment method is agreed based on your country (transfer, crypto or another available option).';
      return 'Pago: 50 % al iniciar y 50 % al publicar. Si paga el 100 % por adelantado, aplico un 5 % de descuento. Para proyectos grandes se puede dividir en hitos. El método se acuerda según su país (transferencia, cripto u otro medio disponible).';
    }

    // start / process
    if (/empez|comenz|iniciar|proceso|start|begin|how.*work|process|начать|старт|процесс|как работ/.test(t)) {
      if (ru) return 'Начать просто:\n1. Вы пишете мне о своём проекте\n2. Я задаю вопросы и предлагаю структуру + бюджет\n3. После согласования — 50% и старт работ\n4. Вы получаете готовый сайт\n\nНапишите в <a href="https://wa.me/79855091219" target="_blank" rel="noopener noreferrer">WhatsApp</a>, и начнём.';
      if (en) return 'Getting started is simple:\n1. You message me about your project\n2. I ask a few questions and propose a structure + budget\n3. After approval — 50% and we start\n4. You get a ready website\n\nMessage me on <a href="https://wa.me/79855091219" target="_blank" rel="noopener noreferrer">WhatsApp</a> and we will begin.';
      return 'Empezar es simple:\n1. Me escribe sobre su proyecto\n2. Le hago unas preguntas y le propongo estructura + presupuesto\n3. Al aprobar — 50 % y empezamos\n4. Recibe su sitio listo\n\nEscríbame por <a href="https://wa.me/79855091219" target="_blank" rel="noopener noreferrer">WhatsApp</a> y lo vemos.';
    }

    // contact
    if (/contact|whatsapp|telegram|correo|email|escribir|hablar|контакт|связ|написать|почт/.test(t)) {
      if (ru) return 'Можно связаться напрямую:\n• WhatsApp: <a href="https://wa.me/79855091219" target="_blank" rel="noopener noreferrer">+7 985 509-12-19</a>\n• Telegram: <a href="https://t.me/sederg" target="_blank" rel="noopener noreferrer">@sederg</a>\n• Email: <a href="mailto:sederg01@gmail.com">sederg01@gmail.com</a>';
      if (en) return 'You can reach me directly:\n• WhatsApp: <a href="https://wa.me/79855091219" target="_blank" rel="noopener noreferrer">+7 985 509-12-19</a>\n• Telegram: <a href="https://t.me/sederg" target="_blank" rel="noopener noreferrer">@sederg</a>\n• Email: <a href="mailto:sederg01@gmail.com">sederg01@gmail.com</a>';
      return 'Puede contactarme directo:\n• WhatsApp: <a href="https://wa.me/79855091219" target="_blank" rel="noopener noreferrer">+7 985 509-12-19</a>\n• Telegram: <a href="https://t.me/sederg" target="_blank" rel="noopener noreferrer">@sederg</a>\n• Email: <a href="mailto:sederg01@gmail.com">sederg01@gmail.com</a>';
    }

    // tech
    if (/tecnolog|technolog|stack|astro|react|wordpress|технолог|стек/.test(t)) {
      if (ru) return 'Использую современные технологии под задачу: Astro, HTML/CSS/JS для быстрых сайтов; React + TypeScript для динамичных интерфейсов; PHP (Yii2) + PostgreSQL для бэкенда и панелей. Без тяжёлых конструкторов — чистый, быстрый код.';
      if (en) return 'I use modern tech chosen for the job: Astro, HTML/CSS/JS for fast sites; React + TypeScript for dynamic interfaces; PHP (Yii2) + PostgreSQL for backends and panels. No heavy page builders — clean, fast code.';
      return 'Uso tecnología moderna según el problema: Astro, HTML/CSS/JS para sitios rápidos; React + TypeScript para interfaces dinámicas; PHP (Yii2) + PostgreSQL para backend y paneles. Sin constructores pesados: código limpio y rápido.';
    }

    // language/location
    if (/idioma|language|ruso|ingles|espanol|russian|english|язык|русск|английск|испанск|cuba|habana|havana|donde|where|где|куб/.test(t)) {
      if (ru) return 'Я нахожусь в Гаване (Куба) и работаю удалённо с клиентами из любой страны. Могу вести проект на испанском, английском или русском.';
      if (en) return "I'm based in Havana, Cuba and work remotely with clients from any country. I can handle projects in Spanish, English, or Russian.";
      return 'Estoy en La Habana, Cuba y trabajo de forma remota con clientes de cualquier país. Puedo llevar el proyecto en español, inglés o ruso.';
    }

    // maintenance
    if (/mantenimiento|soporte|mantener|maintenance|support|поддержк|обслуж/.test(t)) {
      if (ru) return 'Да, предлагаю поддержку после запуска: изменения, новые разделы, обновления и сопровождение. Также можно передать сайт полностью вам. В планах Business — 30 дней поддержки, в Pro — 60 дней.';
      if (en) return 'Yes, I offer post-launch support: changes, new sections, updates and ongoing help. You can also take full ownership and manage it yourself. Business includes 30 days of support, Pro includes 60.';
      return 'Sí, ofrezco soporte después del lanzamiento: cambios, nuevas secciones, actualizaciones y acompañamiento. También puede quedarse con todo y gestionarlo usted. Business incluye 30 días de soporte, Pro incluye 60.';
    }

    // greeting
    if (/^(hola|buenas|buenos dias|buenas tardes|hey|hi|hello|привет|здравствуйте|добрый день)[!., ]*$/.test(t)) {
      if (ru) return 'Привет 👋 Я ассистент SedergSoft. Могу ответить на вопросы о ценах, сроках, услугах и о том, как начать. Что вас интересует?';
      if (en) return 'Hi 👋 I am SedergSoft’s assistant. I can answer questions about pricing, timelines, services and how to get started. What would you like to know?';
      return 'Hola 👋 Soy el asistente de SedergSoft. Puedo responder dudas sobre precios, plazos, servicios y cómo empezar. ¿Qué le gustaría saber?';
    }

    // thanks
    if (/gracias|thank|спасибо|благодар/.test(t)) {
      if (ru) return 'Пожалуйста. Если хотите, я подготовлю предложение по вашему проекту — напишите в <a href="https://wa.me/79855091219" target="_blank" rel="noopener noreferrer">WhatsApp</a>.';
      if (en) return 'You are welcome. If you want, I can prepare a proposal for your project — message me on <a href="https://wa.me/79855091219" target="_blank" rel="noopener noreferrer">WhatsApp</a>.';
      return 'Con gusto. Si quiere, le preparo una propuesta para su proyecto: escríbame por <a href="https://wa.me/79855091219" target="_blank" rel="noopener noreferrer">WhatsApp</a>.';
    }

    return null;
  }

  // ---- i18n engine ----
  function savedLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (SUPPORTED.indexOf(saved) !== -1) return saved;
    } catch (e) {}
    return null;
  }

  function guessByNavigator() {
    var nav = (navigator.language || '').toLowerCase();
    if (nav.indexOf('ru') === 0) return 'ru';
    if (nav.indexOf('es') === 0) return 'es';
    return nav ? 'en' : DEFAULT_LANG;
  }

  function countryToLang(code) {
    if (!code) return null;
    code = String(code).toUpperCase();
    if (ES_COUNTRIES.indexOf(code) !== -1) return 'es';
    if (RU_COUNTRIES.indexOf(code) !== -1) return 'ru';
    return 'en';
  }

  function detectLangByIP() {
    if (!window.fetch || typeof window.AbortController === 'undefined') {
      return Promise.resolve(null);
    }
    return new Promise(function (resolve) {
      var settled = false;
      var controller = new window.AbortController();
      var timer = setTimeout(function () { controller.abort(); done(null); }, 2500);
      function done(lang) {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve(lang);
      }
      window.fetch(IP_ENDPOINT, {
        signal: controller.signal,
        credentials: 'omit',
        cache: 'no-store',
        referrerPolicy: 'no-referrer'
      })
        .then(function (response) { return response.ok ? response.json() : null; })
        .then(function (data) { done(countryToLang(data && data.country)); })
        .catch(function () { done(null); });
    });
  }

  function getLang() {
    return savedLang() || guessByNavigator();
  }

  function setMeta(lang) {
    var m = META[lang] || META.es;
    document.documentElement.lang = lang;
    document.title = m.title;
    var d = document.querySelector('meta[name="description"]');
    if (d) d.setAttribute('content', m.description);
    var ogt = document.querySelector('meta[property="og:title"]');
    if (ogt) ogt.setAttribute('content', m.ogTitle);
    var ogd = document.querySelector('meta[property="og:description"]');
    if (ogd) ogd.setAttribute('content', m.ogDescription);
    var twt = document.querySelector('meta[name="twitter:title"]');
    if (twt) twt.setAttribute('content', m.title);
    var twd = document.querySelector('meta[name="twitter:description"]');
    if (twd) twd.setAttribute('content', m.description);
    var loc = document.querySelector('meta[property="og:locale"]');
    if (loc) loc.setAttribute('content', m.ogLocale);
  }

  function t(key, lang) {
    var entry = T[key];
    if (!entry) return null;
    return entry[lang] || entry.es || null;
  }

  function applyLang(lang, persist) {
    if (SUPPORTED.indexOf(lang) === -1) lang = DEFAULT_LANG;
    document.documentElement.lang = lang;
    if (persist !== false) {
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    }

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n'), lang);
      if (v != null) el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n-html'), lang);
      if (v != null) el.innerHTML = v;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n-placeholder'), lang);
      if (v != null) el.setAttribute('placeholder', v);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n-aria'), lang);
      if (v != null) el.setAttribute('aria-label', v);
    });

    // FAQ
    var faqItems = document.querySelectorAll('.faq-list details');
    var faqData = FAQ[lang] || FAQ.es;
    faqItems.forEach(function (d, i) {
      if (!faqData[i]) return;
      var s = d.querySelector('summary');
      var p = d.querySelector('p');
      if (s) s.textContent = faqData[i][0];
      if (p) p.textContent = faqData[i][1];
    });

    // Form labels/options/placeholders that weren't keyed
    var namePh = document.getElementById('nombre');
    if (namePh) namePh.placeholder = t('ct.namePh', lang);
    var contactPh = document.getElementById('contacto-cliente');
    if (contactPh) contactPh.placeholder = t('ct.contactPh', lang);
    var msgPh = document.getElementById('mensaje');
    if (msgPh) msgPh.placeholder = t('ct.msgPh', lang);
    var typeSel = document.getElementById('tipo');
    if (typeSel && typeSel.options.length >= 6) {
      var typeKeys = ['ct.type0','ct.type1','ct.type2','ct.type3','ct.type4','ct.type5'];
      typeKeys.forEach(function(k,i){ if(typeSel.options[i]) typeSel.options[i].textContent = t(k,lang); });
    }

    // lang UI
    var label = document.getElementById('lang-current-label');
    if (label) label.textContent = lang.toUpperCase();
    document.querySelectorAll('[data-lang]').forEach(function (btn) {
      var active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    var langBtn = document.getElementById('lang-btn');
    if (langBtn) langBtn.setAttribute('aria-label', t('nav.langAria', lang));

    setMeta(lang);
    window.__sedergLang = lang;

    // Update chat chips/greeting language
    if (window.__sedergChatRender) window.__sedergChatRender(lang, true);
  }

  // ---- Language selector ----
  function initLangSelector() {
    var wrap = document.getElementById('lang-select');
    var btn = document.getElementById('lang-btn');
    var menu = document.getElementById('lang-menu');
    if (!wrap || !btn || !menu) return;

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = wrap.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    });
    menu.addEventListener('click', function (e) {
      var b = e.target.closest('[data-lang]');
      if (!b) return;
      manualChoice = true;
      applyLang(b.getAttribute('data-lang'), true);
      wrap.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
    });
    document.addEventListener('click', function (e) {
      if (!wrap.contains(e.target)) {
        wrap.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { wrap.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); }
    });
  }

  // ---- Chatbot ----
  function initChat() {
    var fab = document.getElementById('chat-fab');
    var panel = document.getElementById('chat-panel');
    var body = document.getElementById('chat-body');
    var chips = document.getElementById('chat-chips');
    var form = document.getElementById('chat-form');
    var input = document.getElementById('chat-input');
    if (!fab || !panel || !body || !form || !input) return;

    var greeted = false;

    function lang() { return window.__sedergLang || getLang(); }

    function scrollBottom() { body.scrollTop = body.scrollHeight; }

    function addMsg(text, who, isHtml) {
      var div = document.createElement('div');
      div.className = 'chat-msg chat-msg--' + who;
      var p = document.createElement('p');
      if (isHtml) p.innerHTML = text.replace(/\n/g, '<br>');
      else p.textContent = text;
      div.appendChild(p);
      body.appendChild(div);
      scrollBottom();
      return div;
    }

    function renderChips(l) {
      if (!chips) return;
      chips.innerHTML = '';
      (CHAT_CHIPS[l] || CHAT_CHIPS.es).forEach(function (label) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'chat-chip';
        b.textContent = label;
        b.addEventListener('click', function () {
          handleUser(label);
        });
        chips.appendChild(b);
      });
    }

    function ensureGreeting() {
      if (greeted) return;
      greeted = true;
      addMsg(t('chat.greeting', lang()), 'bot', false);
      renderChips(lang());
    }

    window.__sedergChatRender = function (l, keepMessages) {
      renderChips(l);
      // update greeting only if it's the only message
      if (keepMessages && body.children.length === 1) {
        var first = body.querySelector('.chat-msg--bot p');
        if (first) first.textContent = t('chat.greeting', l);
      }
      var inp = document.getElementById('chat-input');
      if (inp) inp.placeholder = t('chat.placeholder', l);
    };

    function openChat() {
      panel.classList.add('is-open');
      fab.classList.add('is-open');
      panel.setAttribute('aria-hidden', 'false');
      fab.setAttribute('aria-expanded', 'true');
      fab.setAttribute('aria-label', lang() === 'ru' ? 'Закрыть чат' : (lang() === 'en' ? 'Close chat' : 'Cerrar chat'));
      ensureGreeting();
      setTimeout(function () { input.focus(); }, 120);
    }
    function closeChat() {
      panel.classList.remove('is-open');
      fab.classList.remove('is-open');
      panel.setAttribute('aria-hidden', 'true');
      fab.setAttribute('aria-expanded', 'false');
      fab.setAttribute('aria-label', lang() === 'ru' ? 'Открыть чат' : (lang() === 'en' ? 'Open chat' : 'Abrir chat'));
    }

    fab.addEventListener('click', function () {
      if (panel.classList.contains('is-open')) closeChat(); else openChat();
    });

    // Cualquier botón de la página puede abrir el asistente.
    document.querySelectorAll('[data-chat-open]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openChat();
        if (window.innerWidth < 760) panel.scrollIntoView({ behavior: 'smooth', block: 'end' });
      });
    });

    var closeBtn = document.getElementById('chat-close');
    if (closeBtn) closeBtn.addEventListener('click', closeChat);

    var resetBtn = document.getElementById('chat-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        body.innerHTML = '';
        greeted = false;
        ensureGreeting();
        input.focus();
      });
    }

    function handleUser(text) {
      var msg = (text || '').trim();
      if (!msg) return;
      addMsg(msg, 'user', false);
      input.value = '';
      var typing = document.createElement('div');
      typing.className = 'chat-typing';
      typing.textContent = lang() === 'ru' ? 'Печатает…' : (lang() === 'en' ? 'Typing…' : 'Escribiendo…');
      body.appendChild(typing);
      scrollBottom();
      setTimeout(function () {
        typing.remove();
        var answer = chatAnswer(lang(), msg);
        if (!answer) answer = t('chat.fallback', lang());
        addMsg(answer, 'bot', true);
      }, 350);
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      handleUser(input.value);
    });
  }

  // ---- Expose for script.js (burger label uses language) ----
  window.SEDERG_I18N = {
    t: t,
    getLang: getLang,
    applyLang: applyLang,
    chatAnswer: chatAnswer,
    countryToLang: countryToLang,
    detectLangByIP: detectLangByIP
  };

  function init() {
    initLangSelector();
    initChat();

    var saved = savedLang();
    if (saved) {
      applyLang(saved, false);
      return;
    }

    // Show a sensible language immediately, then refine it with the visitor's
    // country. The manual selector and a saved preference always win.
    applyLang(guessByNavigator(), false);
    detectLangByIP().then(function (detected) {
      if (!detected || manualChoice || savedLang()) return;
      if (detected !== window.__sedergLang) applyLang(detected, false);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
