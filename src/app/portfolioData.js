// Update your Fiverr gig/profile URL here before deploying
export const PROFILE_LINKS = {
    fiverr: 'https://www.fiverr.com/', // Replace with your Fiverr profile or gig URL
    github: 'https://github.com/Amber-XD',
};

export const CONTENT = {
    en: {
        nav: {
            about: 'About',
            services: 'Services',
            skills: 'Skills',
            projects: 'Projects',
            contact: 'Contact',
            status: 'Available for Fiverr',
        },
        hero: {
            eyebrow: 'Frontend & Web Developer',
            name: 'Mykhailo',
            description:
                'I build fast, responsive websites, landing pages, and full-stack web apps — turning Figma designs or ideas into clean, production-ready code.',
            primaryCta: 'View Projects',
            secondaryCta: 'Hire on Fiverr',
            locationTop: 'Kraków, Poland',
            locationBottom: 'Remote • UTC+1',
        },
        about: {
            label: 'About',
            headingTop: 'Clean code,',
            headingAccent: 'sharp interfaces.',
            paragraphs: [
                'I am Mykhailo, a web developer focused on building modern, responsive websites and web applications that feel fast and intuitive on every screen.',
                'Whether you need a high-converting landing page, a Figma-to-HTML/Next.js implementation, or a full-stack web tool with a database and API, I focus on clean structure, pixel accuracy, and reliable delivery.',
                'Alongside frontend development, I work with Node.js, C#, C++, and Python — giving me a strong foundation in APIs, databases, and problem-solving.',
            ],
            stats: [
                { value: '100%', label: 'Responsive & Mobile-First' },
                { value: '< 24h', label: 'Fast Response Time' },
                { value: 'Clean', label: 'Semantic HTML / Next.js' },
            ],
        },
        services: {
            label: 'Services',
            items: [
                {
                    num: '01',
                    title: 'Landing Pages & Business Sites',
                    description:
                        'Modern single-page or multi-section websites built for speed, clarity, and mobile responsiveness.',
                    deliverables: ['Responsive layout', 'Smooth animations', 'SEO-ready structure'],
                },
                {
                    num: '02',
                    title: 'Figma to HTML / React / Next.js',
                    description:
                        'Pixel-accurate conversion of your Figma or design mockup into clean, maintainable frontend code.',
                    deliverables: ['Exact spacing & typography', 'Component architecture', 'Cross-browser QA'],
                },
                {
                    num: '03',
                    title: 'UI Fixes & Web App Features',
                    description:
                        'Fixing broken layouts, mobile overflow issues, styling bugs, or building custom API-connected features.',
                    deliverables: ['Mobile & tablet fixes', 'API & database integration', 'Fast turnaround'],
                },
            ],
        },
        skills: {
            label: 'Stack & Skills',
            items: [
                {
                    icon: 'HTML',
                    title: 'HTML5 + CSS3',
                    description: 'Semantic markup, Flexbox & Grid, responsive breakpoints, and custom UI animations.',
                },
                {
                    icon: 'NEXT',
                    title: 'JavaScript / React / Next.js',
                    description: 'Interactive components, state management, modern routing, and fast web apps.',
                },
                {
                    icon: 'NODE',
                    title: 'Node.js, REST APIs & SQL',
                    description: 'Backend endpoints, LibSQL database integration, automated API tests, and Vercel deployment.',
                },
                {
                    icon: 'PY/C#',
                    title: 'Python, C# & C++',
                    description: 'Algorithms, API clients, game logic, and strong computer science fundamentals.',
                },
            ],
        },
        projects: {
            label: 'Selected Work',
            filters: [
                { id: 'all', label: 'All' },
                { id: 'web', label: 'Web / Frontend' },
                { id: 'software', label: 'Apps & Logic' },
            ],
            viewLive: 'Live Demo',
            viewRepo: 'GitHub',
            viewDetails: 'Case Study',
            closeModal: 'Close',
            featuresTitle: 'Key Highlights',
            stackTitle: 'Tech Stack',
            items: [
                {
                    id: 'grupa-4s-schedule',
                    category: 'web',
                    previewType: 'schedule',
                    type: 'FULL-STACK / 01',
                    status: 'Live',
                    title: 'Grupa 4S Schedule',
                    shortDescription:
                        'Full-stack class schedule and homework tracker with a Node.js API, LibSQL database, and automated tests.',
                    fullDescription:
                        'A practical full-stack web application built to manage the Grupa 4S timetable and track homework assignments, deployed on Vercel with a Node.js backend and LibSQL database.',
                    highlights: [
                        'Frontend + backend architecture with Node.js (server.js & Vercel API routes)',
                        'Persistent data storage powered by @libsql/client',
                        'Automated API test suite using Node built-in test runner (node --test)',
                    ],
                    stack: ['JavaScript', 'Node.js', 'LibSQL', 'Vercel', 'API Tests'],
                    liveUrl: 'https://grupa-4s-schedule.vercel.app',
                    repoUrl: 'https://github.com/Amber-XD/grupa-4s-schedule',
                    ctaLabel: 'Open Live App',
                },
                {
                    id: 'furniro',
                    category: 'web',
                    previewType: 'browser',
                    type: 'WEB / 02',
                    status: 'Live',
                    title: 'Furniro',
                    shortDescription:
                        'Responsive furniture e-commerce landing page built with clean semantic HTML5 and modern CSS3.',
                    fullDescription:
                        'A multi-section furniture storefront interface designed to showcase product categories, featured items, and room inspiration with clean grid alignment and responsive breakpoints.',
                    highlights: [
                        'Responsive product grid and hero section across desktop and mobile',
                        'Clean visual hierarchy with structured typography and spacing',
                        'Built from scratch using pure HTML5 and CSS3 without heavy frameworks',
                    ],
                    stack: ['HTML5', 'CSS3', 'Responsive Design', 'Flexbox & Grid'],
                    liveUrl: 'https://ccznsw.csb.app/Furniro_home.html',
                    repoUrl: null,
                    ctaLabel: 'Open Live Site',
                },
                {
                    id: 'monkey-shop',
                    category: 'web',
                    previewType: 'storefront',
                    type: 'FRONTEND / 03',
                    status: 'In Progress',
                    title: 'Monkey-shop',
                    shortDescription:
                        'Modern e-commerce storefront frontend focused on clean product presentation, navigation, and responsive UI.',
                    fullDescription:
                        'Frontend implementation for the Monkey-shop e-commerce platform, built with modular UI structure, product cards, and responsive layout across desktop and mobile viewports.',
                    highlights: [
                        'Storefront layout with hero showcase, category navigation, and product grid',
                        'Consistent component styling and interactive user flows',
                        'Active feature branch development tracked on GitHub',
                    ],
                    stack: ['Frontend', 'UI / UX', 'Responsive Layout', 'GitHub'],
                    liveUrl: null,
                    repoUrl: 'https://github.com/Amber-XD/monkey-shop-frontend',
                    ctaLabel: 'View Case Study',
                },
                {
                    id: 'swapi',
                    category: 'software',
                    previewType: 'terminal',
                    type: 'C# / 04',
                    status: 'In Development',
                    title: 'SWAPI Explorer',
                    shortDescription:
                        'C# client application for fetching, parsing, and displaying Star Wars universe data from a REST API.',
                    fullDescription:
                        'A structured C# project focused on working with external REST APIs, deserializing JSON payloads into typed models, and presenting characters, planets, and starships cleanly.',
                    highlights: [
                        'Asynchronous HTTP requests and JSON deserialization in C#',
                        'Typed data models for characters, planets, and starships',
                        'Error handling for network and API edge cases',
                    ],
                    stack: ['C#', '.NET', 'REST API', 'JSON'],
                    liveUrl: null,
                    repoUrl: null,
                    ctaLabel: 'View Details',
                },
                {
                    id: 'game-2048',
                    category: 'software',
                    previewType: 'grid2048',
                    type: 'PYTHON / 05',
                    status: 'Completed',
                    title: '2048 Puzzle',
                    shortDescription:
                        'Complete Python implementation of the classic 2048 sliding-tile puzzle game with score tracking.',
                    fullDescription:
                        'An exam project implementing the full 2048 game mechanics in Python — including matrix transformations, tile merging rules, win/loss detection, and score calculation.',
                    highlights: [
                        'Clean matrix rotation and row-merging algorithm for all 4 directions',
                        'Accurate random tile spawning (2/4) and game-over state detection',
                        'Modular, readable Python code structure',
                    ],
                    stack: ['Python', 'Algorithms', 'Game Logic'],
                    liveUrl: null,
                    repoUrl: null,
                    ctaLabel: 'View Details',
                },
            ],
        },
        process: {
            label: 'How It Works',
            steps: [
                {
                    num: '01',
                    title: 'Brief & Scope',
                    description: 'You share your Figma file, reference, or idea. We align on pages, features, and timeline.',
                },
                {
                    num: '02',
                    title: 'Build & Preview',
                    description: 'I build the interface and share a live preview link so you can test it on desktop and mobile.',
                },
                {
                    num: '03',
                    title: 'Polish & Delivery',
                    description: 'We refine any details, verify responsiveness, and I deliver clean, ready-to-deploy code.',
                },
            ],
        },
        contact: {
            eyebrow: '06 / Contact',
            headingTop: 'Have a project?',
            headingAccent: "Let's build it.",
            subtitle:
                'Available for Fiverr orders — landing pages, Figma-to-code, and responsive full-stack web apps.',
            fiverrButton: 'Order on Fiverr',
            githubButton: 'GitHub Profile',
            footerLeft: 'Mykhailo — Web Developer',
            footerRight: 'Kraków, Poland',
        },
        footer: {
            copyright: '© 2026 Mykhailo',
            builtWith: 'Built with Next.js',
        },
    },
    uk: {
        nav: {
            about: 'Про мене',
            services: 'Послуги',
            skills: 'Навички',
            projects: 'Проєкти',
            contact: 'Контакти',
            status: 'Доступний на Fiverr',
        },
        hero: {
            eyebrow: 'Frontend та Web-розробник',
            name: 'Михайло',
            description:
                'Створюю швидкі, адаптивні сайти, лендінги та вебзастосунки — перетворюю макети з Figma або ідеї на чистий, готовий до запуску код.',
            primaryCta: 'Переглянути проєкти',
            secondaryCta: 'Замовити на Fiverr',
            locationTop: 'Краків, Польща',
            locationBottom: 'Remote • UTC+1',
        },
        about: {
            label: 'Про мене',
            headingTop: 'Чистий код,',
            headingAccent: 'точні інтерфейси.',
            paragraphs: [
                'Мене звати Михайло, я веброзробник, який фокусується на створенні сучасних, адаптивних сайтів та вебзастосунків, що швидко й зручно працюють на будь-якому екрані.',
                'Якщо вам потрібен лендінг, верстка з Figma у HTML/Next.js або вебсервіс із базою даних та API — я приділяю увагу кожній деталі, сітці та якості коду.',
                'Окрім фронтенду, працюю з Node.js, C#, C++ та Python, що дає мені сильну базу в роботі з API, базами даних та вирішенні технічних задач.',
            ],
            stats: [
                { value: '100%', label: 'Адаптивність під мобільні' },
                { value: '< 24 год', label: 'Швидкий зв’язок' },
                { value: 'Clean', label: 'Семантичний HTML / Next.js' },
            ],
        },
        services: {
            label: 'Послуги',
            items: [
                {
                    num: '01',
                    title: 'Лендінги та сайти для бізнесу',
                    description:
                        'Сучасні односторінкові та багатосекційні сайти з фокусом на швидкість, чітку структуру та мобільну версію.',
                    deliverables: ['Адаптивна верстка', 'Плавні анімації', 'SEO-дружня структура'],
                },
                {
                    num: '02',
                    title: 'Figma у HTML / React / Next.js',
                    description:
                        'Точне перенесення вашого дизайн-макету з Figma у чистий та підтримуваний фронтенд-код.',
                    deliverables: ['Точні відступи та шрифти', 'Компонентний підхід', 'Перевірка у браузерах'],
                },
                {
                    num: '03',
                    title: 'Виправлення UI та вебінструменти',
                    description:
                        'Усунення багів верстки, проблем із мобільною версією або розробка функціоналу з підключенням API.',
                    deliverables: ['Фікс мобільної версії', 'Інтеграція API та БД', 'Швидке виконання'],
                },
            ],
        },
        skills: {
            label: 'Стек та навички',
            items: [
                {
                    icon: 'HTML',
                    title: 'HTML5 + CSS3',
                    description: 'Семантична верстка, Flexbox та Grid, адаптивні брейкпоінти та UI-анімації.',
                },
                {
                    icon: 'NEXT',
                    title: 'JavaScript / React / Next.js',
                    description: 'Інтерактивні компоненти, робота зі станом, сучасний роутинг та швидкі вебзастосунки.',
                },
                {
                    icon: 'NODE',
                    title: 'Node.js, REST API та SQL',
                    description: 'Серверні ендпоінти, робота з базою даних LibSQL, автотести API та деплой на Vercel.',
                },
                {
                    icon: 'PY/C#',
                    title: 'Python, C# та C++',
                    description: 'Алгоритми, API-клієнти, ігрова логіка та фундаментальне розуміння коду.',
                },
            ],
        },
        projects: {
            label: 'Вибрані роботи',
            filters: [
                { id: 'all', label: 'Усі' },
                { id: 'web', label: 'Web / Фронтенд' },
                { id: 'software', label: 'Програми та логіка' },
            ],
            viewLive: 'Відкрити сайт',
            viewRepo: 'GitHub',
            viewDetails: 'Детальніше',
            closeModal: 'Закрити',
            featuresTitle: 'Що реалізовано',
            stackTitle: 'Технології',
            items: [
                {
                    id: 'grupa-4s-schedule',
                    category: 'web',
                    previewType: 'schedule',
                    type: 'FULL-STACK / 01',
                    status: 'Live',
                    title: 'Grupa 4S Schedule',
                    shortDescription:
                        'Full-stack розклад занять та трекер домашніх завдань на Node.js, LibSQL та Vercel із автотестами API.',
                    fullDescription:
                        'Практичний full-stack вебзастосунок для перегляду розкладу Grupa 4S та відстеження домашніх завдань, задеплоєний на Vercel із бекендом на Node.js та базою даних LibSQL.',
                    highlights: [
                        'Frontend + backend архітектура на Node.js (server.js та Vercel API routes)',
                        'Збереження даних через @libsql/client',
                        'Автоматизовані тести API на базі вбудованого раннера Node (node --test)',
                    ],
                    stack: ['JavaScript', 'Node.js', 'LibSQL', 'Vercel', 'API Tests'],
                    liveUrl: 'https://grupa-4s-schedule.vercel.app',
                    repoUrl: 'https://github.com/Amber-XD/grupa-4s-schedule',
                    ctaLabel: 'Відкрити сайт',
                },
                {
                    id: 'furniro',
                    category: 'web',
                    previewType: 'browser',
                    type: 'WEB / 02',
                    status: 'Live',
                    title: 'Furniro',
                    shortDescription:
                        'Адаптивний лендінг меблевого магазину, створений на чистому семантичному HTML5 та сучасному CSS3.',
                    fullDescription:
                        'Інтерфейс інтернет-магазину меблів із кількома секціями: банер, категорії, картки товарів та натхнення для інтер’єру з акуратною сіткою та адаптацією під різні екрани.',
                    highlights: [
                        'Адаптивна сітка товарів та hero-секція для десктопу й мобільних пристроїв',
                        'Чітка візуальна ієрархія, типографіка та відступи',
                        'Зверстано з нуля на чистому HTML5 та CSS3 без зайвих бібліотек',
                    ],
                    stack: ['HTML5', 'CSS3', 'Responsive Design', 'Flexbox & Grid'],
                    liveUrl: 'https://ccznsw.csb.app/Furniro_home.html',
                    repoUrl: null,
                    ctaLabel: 'Відкрити сайт',
                },
                {
                    id: 'monkey-shop',
                    category: 'web',
                    previewType: 'storefront',
                    type: 'FRONTEND / 03',
                    status: 'У розробці',
                    title: 'Monkey-shop',
                    shortDescription:
                        'Сучасний фронтенд інтернет-магазину з акцентом на вітрину товарів, навігацію та адаптивний інтерфейс.',
                    fullDescription:
                        'Фронтенд-реалізація e-commerce платформи Monkey-shop із модульною структурою інтерфейсу, картками товарів та адаптацією під десктоп і мобільні екрани.',
                    highlights: [
                        'Вітрина магазину з hero-блоком, навігацією по категоріях та сіткою товарів',
                        'Єдина система стилів та інтерактивні сценарії користувача',
                        'Активна розробка у feature-гілці на GitHub',
                    ],
                    stack: ['Frontend', 'UI / UX', 'Responsive Layout', 'GitHub'],
                    liveUrl: null,
                    repoUrl: 'https://github.com/Amber-XD/monkey-shop-frontend',
                    ctaLabel: 'Детальніше',
                },
                {
                    id: 'swapi',
                    category: 'software',
                    previewType: 'terminal',
                    type: 'C# / 04',
                    status: 'У розробці',
                    title: 'SWAPI Explorer',
                    shortDescription:
                        'Клієнтський застосунок на C# для отримання, обробки та відображення даних про всесвіт Star Wars через REST API.',
                    fullDescription:
                        'Структурований проєкт на C# для роботи із зовнішнім REST API: десеріалізація JSON у типізовані моделі та зручне виведення персонажів, планет і кораблів.',
                    highlights: [
                        'Асинхронні HTTP-запити та десеріалізація JSON у C#',
                        'Типізовані моделі даних для персонажів, планет та кораблів',
                        'Обробка мережевих помилок та граничних випадків API',
                    ],
                    stack: ['C#', '.NET', 'REST API', 'JSON'],
                    liveUrl: null,
                    repoUrl: null,
                    ctaLabel: 'Детальніше',
                },
                {
                    id: 'game-2048',
                    category: 'software',
                    previewType: 'grid2048',
                    type: 'PYTHON / 05',
                    status: 'Завершено',
                    title: '2048 Puzzle',
                    shortDescription:
                        'Повна реалізація класичної гри-головоломки 2048 на Python із підрахунком очок та перевіркою ходів.',
                    fullDescription:
                        'Екзаменаційний проєкт із реалізацією повної механіки гри 2048 на Python: матричні трансформації, злиття плиток, визначення перемоги/поразки та підрахунок рахунку.',
                    highlights: [
                        'Алгоритм повороту матриці та злиття рядків для всіх 4 напрямків',
                        'Коректна генерація нових плиток (2/4) та перевірка завершення гри',
                        'Модульна та зрозуміла структура коду на Python',
                    ],
                    stack: ['Python', 'Алгоритми', 'Ігрова логіка'],
                    liveUrl: null,
                    repoUrl: null,
                    ctaLabel: 'Детальніше',
                },
            ],
        },
        process: {
            label: 'Як проходить робота',
            steps: [
                {
                    num: '01',
                    title: 'ТЗ та деталі',
                    description: 'Ви надсилаєте макет Figma, референс або ідею. Узгоджуємо обсяг і терміни.',
                },
                {
                    num: '02',
                    title: 'Розробка та прев’ю',
                    description: 'Я верстаю сайт і надсилаю посилання на демо, щоб ви перевірили все на ПК і телефоні.',
                },
                {
                    num: '03',
                    title: 'Правки та здача',
                    description: 'Доводимо деталі до ідеалу, перевіряємо адаптивність і я передаю готовий чистий код.',
                },
            ],
        },
        contact: {
            eyebrow: '06 / Контакти',
            headingTop: 'Є проєкт?',
            headingAccent: 'Давайте зробимо.',
            subtitle:
                'Відкритий до замовлень на Fiverr — лендінги, верстка з Figma та адаптивні вебзастосунки.',
            fiverrButton: 'Замовити на Fiverr',
            githubButton: 'Профіль GitHub',
            footerLeft: 'Михайло — Web Developer',
            footerRight: 'Краків, Польща',
        },
        footer: {
            copyright: '© 2026 Михайло',
            builtWith: 'Створено на Next.js',
        },
    },
};
