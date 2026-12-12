(function () {
  'use strict';
  var LANGS = ['kk', 'ru', 'en'], THEMES = ['light', 'dark'], NAME = 'Erbolek Erasyl', MAIL = 'erbulekerasyl@gmail.com';
  function dl(rows) { return '<dl>' + rows.map(function (r) { return '<dt>' + r[0] + '</dt><dd>' + r[1] + '</dd>'; }).join('') + '</dl>'; }
  function li(a) { return '<ul>' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
  function card(title, text, tags) {
    var t = tags && tags.length ? '<div class="tags">' + tags.map(function (x) { return '<span class="tag">' + x + '</span>'; }).join('') + '</div>' : '';
    return '<article class="card"><h2>' + title + '</h2><p>' + text + '</p>' + t + '</article>';
  }
  var T = {
    en: {
      skip: 'Skip to content', menu: 'Main menu', ll: 'Choose language', tl: 'Choose theme',
      th: { light: 'Light', dark: 'Dark' },
      nav: [['index', 'Home'], ['education', 'Education'], ['subjects', 'Subjects'], ['interests', 'Interests'], ['projects', 'Projects'], ['future', 'Plans'], ['contact', 'Contact']],
      p: {
        index: [
          NAME,
          '<p class="lead">Second-year Information Systems student at KBTU.</p>' +
          '<p>This website presents my education, completed subjects, interests, achievements, extracurricular activities, projects and future plans. It is available in Kazakh, Russian and English.</p>' +
          '<div class="links"><a class="btn-link" href="education.html">Explore Education</a><a class="btn-link" href="projects.html">View Projects</a><a class="btn-link" href="contact.html">Contact</a></div>'
        ],
        education: [
          'Education',
          dl([
            ['University', 'Kazakh-British Technical University (KBTU)'],
            ['Faculty / Program', 'School of Information Technology and Engineering — Information Systems'],
            ['Year of study', '2nd year (Bachelor’s program)'],
            ['Previous school', 'School No. 9, Kulsary']
          ])
        ],
        subjects: [
          'Subjects',
          '<p>Selected university courses completed as part of the Information Systems curriculum:</p>' +
          dl([
            ['Statistics', 'Methods for collecting, analysing and interpreting data, probability models and hypothesis testing.'],
            ['Databases', 'Fundamentals of relational data modelling, SQL queries, normalization and structured data storage.'],
            ['Algorithms and Data Structures', 'Algorithmic complexity, sorting, searching, trees, graphs and efficient data processing.'],
            ['Computer Systems Architecture', 'Organisation of processors, memory hierarchy, instruction sets and low-level system execution.'],
            ['Kazakh language', 'Academic and professional Kazakh language skills in written and spoken communication.']
          ])
        ],
        interests: [
          'Interests and achievements',
          '<h2>Interests</h2>' + li([
            'Football — following international matches and playing recreationally.',
            'Web development and Web3 — building clean, accessible interfaces and exploring decentralized technologies.'
          ]) +
          '<h2>Achievements</h2>' + li([
            '11 years of taekwondo training with multiple wins and podium finishes at competitions.',
            'Participation in school hackathons and team problem-solving challenges.'
          ]) +
          '<h2>Extracurricular activities</h2>' + li([
            'Regular taekwondo practice and martial arts sports discipline.',
            'Participating in university student tech events, hackathons and self-paced coding practice.'
          ])
        ],
        projects: [
          'Projects',
          '<div class="cards">' +
          card(
            'Multilingual Personal Website (TSIS #01)',
            'Responsive static website supporting Kazakh, Russian and English with client-side language and theme persistence, accessibility features (skip link, focus management, reduced-motion support) and a documented AI-assisted (vibe-coding) engineering workflow.',
            ['HTML5', 'CSS3', 'JavaScript', 'i18n (KK/RU/EN)', 'Accessibility']
          ) +
          card(
            'Database & SQL Coursework Practice',
            'Designing relational schemas, writing structured SQL queries and practicing data normalization during the Databases course at KBTU.',
            ['SQL', 'Relational Databases', 'Data Modelling']
          ) +
          card(
            'Algorithms & Data Structures Implementations',
            'Implementing core searching, sorting and graph/tree traversal algorithms to strengthen analytical and problem-solving skills.',
            ['Algorithms', 'Data Structures', 'Problem Solving']
          ) +
          '</div>'
        ],
        future: [
          'Future plans',
          '<div class="cards">' +
          card(
            'Short-term academic goals',
            'Deepen practical skills in software engineering, databases and web development while completing upcoming KBTU coursework and team projects.',
            ['KBTU', 'Software Engineering']
          ) +
          card(
            'Internships & practical experience',
            'Apply for software development or information systems internships to gain real production engineering experience.',
            ['Internship', 'Web Development']
          ) +
          card(
            'Career after graduation',
            'Work in my specialty in Information Systems, building reliable, user-centered software products.',
            ['Information Systems', 'Career']
          ) +
          '</div>'
        ],
        contact: [
          'Contact',
          '<p>You can write to me directly by email using the form below or via <a href="mailto:' + MAIL + '">' + MAIL + '</a>.</p>'
        ],
        notfound: [
          'Page not found',
          '<p>The requested page does not exist or has been moved.</p><p><a href="index.html">Back to the home page</a></p>'
        ]
      },
      f: {
        email: 'Your email',
        msg: 'Message',
        send: 'Send by email',
        eEmail: 'Enter a valid email address.',
        eMsg: 'Write a message.',
        ok: 'Your email app will open with the message.',
        priv: 'Privacy statement: this website does not publish a phone number, home address, grades or personal documents. Contact is by email only, and the form opens your local email client without storing messages on a server.'
      },
      foot: '© 2026 Erbolek Erasyl. Privacy notice: no phone number, home address, grades or documents are published.'
    },
    ru: {
      skip: 'Перейти к содержимому', menu: 'Главное меню', ll: 'Выбор языка', tl: 'Выбор темы',
      th: { light: 'Светлая', dark: 'Тёмная' },
      nav: [['index', 'Главная'], ['education', 'Образование'], ['subjects', 'Предметы'], ['interests', 'Интересы'], ['projects', 'Проекты'], ['future', 'Планы'], ['contact', 'Контакты']],
      p: {
        index: [
          NAME,
          '<p class="lead">Студент 2 курса KBTU, специальность «Информационные системы».</p>' +
          '<p>На этом сайте представлены моё образование, изученные предметы, интересы, достижения, внеучебная активность, проекты и планы на будущее. Сайт доступен на казахском, русском и английском языках.</p>' +
          '<div class="links"><a class="btn-link" href="education.html">Образование</a><a class="btn-link" href="projects.html">Проекты</a><a class="btn-link" href="contact.html">Связаться</a></div>'
        ],
        education: [
          'Образование',
          dl([
            ['Университет', 'Казахстанско-Британский технический университет (KBTU)'],
            ['Факультет / программа', 'Школа информационных технологий и инженерии — Информационные системы'],
            ['Курс обучения', '2 курс (бакалавриат)'],
            ['Предыдущая школа', 'Школа №9, город Кулсары']
          ])
        ],
        subjects: [
          'Предметы',
          '<p>Выбранные университетские дисциплины, пройденные по программе «Информационные системы»:</p>' +
          dl([
            ['Статистика', 'Методы сбора, анализа и интерпретации данных, вероятностные модели и проверка гипотез.'],
            ['Базы данных', 'Основы реляционного моделирования, SQL-запросы, нормализация и структурированное хранение данных.'],
            ['Алгоритмы и структуры данных', 'Оценка сложности алгоритмов, сортировка, поиск, деревья, графы и эффективная обработка данных.'],
            ['Архитектура компьютерных систем', 'Устройство процессоров, иерархия памяти, система команд и низкоуровневая работа компьютера.'],
            ['Казахский язык', 'Академический и профессиональный казахский язык, навыки письменной и устной коммуникации.']
          ])
        ],
        interests: [
          'Интересы и достижения',
          '<h2>Интересы</h2>' + li([
            'Футбол — интерес к международному футболу и любительская игра.',
            'Веб-разработка и Web3 — создание понятных, доступных веб-интерфейсов и изучение децентрализованных технологий.'
          ]) +
          '<h2>Достижения</h2>' + li([
            '11 лет занятий таэквондо, многочисленные победы и призовые места на соревнованиях.',
            'Участие в школьных хакатонах и командных технических соревнованиях.'
          ]) +
          '<h2>Внеучебная активность</h2>' + li([
            'Регулярные тренировки по таэквондо и спортивная дисциплина.',
            'Участие в студенческих технологических мероприятиях, хакатонах и самостоятельная практика программирования.'
          ])
        ],
        projects: [
          'Проекты',
          '<div class="cards">' +
          card(
            'Мультиязычный персональный сайт (TSIS #01)',
            'Адаптивный статический сайт на казахском, русском и английском языках с сохранением языка и темы оформления, поддержкой доступности (skip-link, видимый фокус, reduced-motion) и задокументированным процессом разработки с ИИ (vibe-coding).',
            ['HTML5', 'CSS3', 'JavaScript', 'i18n (KK/RU/EN)', 'Доступность']
          ) +
          card(
            'Практика по базам данных и SQL',
            'Проектирование реляционных схем, написание SQL-запросов и нормализация таблиц в рамках курса «Базы данных» в KBTU.',
            ['SQL', 'Реляционные БД', 'Моделирование данных']
          ) +
          card(
            'Реализация алгоритмов и структур данных',
            'Реализация базовых алгоритмов поиска, сортировки и обхода графов и деревьев для развития инженерного и аналитического мышления.',
            ['Алгоритмы', 'Структуры данных', 'Анализ']
          ) +
          '</div>'
        ],
        future: [
          'Планы на будущее',
          '<div class="cards">' +
          card(
            'Ближайшие учебные цели',
            'Углубить практические навыки в программной инженерии, базах данных и веб-разработке в ходе дальнейшего обучения в KBTU.',
            ['KBTU', 'Software Engineering']
          ) +
          card(
            'Стажировки и практический опыт',
            'Пройти стажировку в сфере разработки ПО или информационных систем, чтобы получить опыт работы над реальными продуктами.',
            ['Стажировка', 'Веб-разработка']
          ) +
          card(
            'Карьера после выпуска',
            'После окончания университета работать по специальности в области информационных систем, создавая надёжные и удобные цифровые решения.',
            ['Информационные системы', 'Карьера']
          ) +
          '</div>'
        ],
        contact: [
          'Контакты',
          '<p>Вы можете написать мне по электронной почте через форму ниже или напрямую на адрес <a href="mailto:' + MAIL + '">' + MAIL + '</a>.</p>'
        ],
        notfound: [
          'Страница не найдена',
          '<p>Запрошенная страница не существует или была перемещена.</p><p><a href="index.html">Вернуться на главную</a></p>'
        ]
      },
      f: {
        email: 'Ваш адрес электронной почты',
        msg: 'Сообщение',
        send: 'Отправить по почте',
        eEmail: 'Введите корректный адрес электронной почты.',
        eMsg: 'Напишите сообщение.',
        ok: 'Откроется почтовое приложение с вашим сообщением.',
        priv: 'Заявление о конфиденциальности: на сайте не публикуются номер телефона, домашний адрес, оценки и личные документы. Связь осуществляется только по электронной почте — форма открывает ваш почтовый клиент и не сохраняет данные на сервере.'
      },
      foot: '© 2026 Erbolek Erasyl. Конфиденциальность: номер телефона, адрес, оценки и документы не публикуются.'
    },
    kk: {
      skip: 'Мазмұнға өту', menu: 'Негізгі мәзір', ll: 'Тілді таңдау', tl: 'Тақырыпты таңдау',
      th: { light: 'Ашық', dark: 'Қараңғы' },
      nav: [['index', 'Басты бет'], ['education', 'Білім'], ['subjects', 'Пәндер'], ['interests', 'Қызығушылықтар'], ['projects', 'Жобалар'], ['future', 'Жоспарлар'], ['contact', 'Байланыс']],
      p: {
        index: [
          NAME,
          '<p class="lead">KBTU-дағы «Ақпараттық жүйелер» мамандығының 2-курс студентімін.</p>' +
          '<p>Бұл сайтта білімім, оқыған пәндерім, қызығушылықтарым, жетістіктерім, оқудан тыс белсенділігім, жобаларым және болашақ жоспарларым туралы жазамын. Сайт қазақ, орыс және ағылшын тілдерінде қолжетімді.</p>' +
          '<div class="links"><a class="btn-link" href="education.html">Білім</a><a class="btn-link" href="projects.html">Жобалар</a><a class="btn-link" href="contact.html">Байланыс</a></div>'
        ],
        education: [
          'Білім',
          dl([
            ['Университет', 'Қазақстан-Британ техникалық университеті (KBTU)'],
            ['Факультет / бағдарлама', 'Ақпараттық технологиялар және инженерия мектебі — Ақпараттық жүйелер'],
            ['Оқу курсы', '2-курс (бакалавриат)'],
            ['Бұрынғы мектеп', 'Құлсары қаласындағы №9 мектеп']
          ])
        ],
        subjects: [
          'Пәндер',
          '<p>«Ақпараттық жүйелер» бағдарламасы аясында оқылған таңдаулы университеттік пәндер:</p>' +
          dl([
            ['Статистика', 'Деректерді жинау, талдау және түсіндіру әдістері, ықтималдық модельдері және гипотезаларды тексеру.'],
            ['Деректер қорлары', 'Реляциялық деректерді модельдеу негіздері, SQL сұраныстары, нормалау және деректерді құрылымды сақтау.'],
            ['Алгоритмдер мен деректер құрылымдары', 'Алгоритмдер күрделілігі, сұрыптау, іздеу, ағаштар, графтар және деректерді тиімді өңдеу.'],
            ['Компьютерлік жүйелер архитектурасы', 'Процессорлардың құрылымы, жад иерархиясы, командалар жүйесі және компьютердің төмен деңгейлі жұмысы.'],
            ['Қазақ тілі', 'Академиялық және кәсіби қазақ тілі, жазбаша және ауызша қарым-қатынас дағдылары.']
          ])
        ],
        interests: [
          'Қызығушылықтар мен жетістіктер',
          '<h2>Қызығушылықтар</h2>' + li([
            'Футбол — халықаралық футболды бақылау және әуесқой деңгейде ойнау.',
            'Веб-әзірлеу және Web3 — қолжетімді әрі ыңғайлы веб-интерфейстер құру және орталықсыздандырылған технологияларды зерттеу.'
          ]) +
          '<h2>Жетістіктер</h2>' + li([
            'Таэквондомен 11 жыл айналысамын, жарыстарда көптеген жеңістер мен жүлделі орындарым бар.',
            'Мектептік хакатондарға және командалық техникалық сайыстарға қатыстым.'
          ]) +
          '<h2>Оқудан тыс белсенділік</h2>' + li([
            'Таэквондо бойынша тұрақты жаттығулар және спорттық тәртіп.',
            'Университеттік технологиялық іс-шараларға, хакатондарға қатысу және өз бетінше бағдарламалау тәжірибесі.'
          ])
        ],
        projects: [
          'Жобалар',
          '<div class="cards">' +
          card(
            'Көптілді жеке веб-сайт (TSIS #01)',
            'Қазақ, орыс және ағылшын тілдерін қолдайтын, тіл мен тақырыпты сақтайтын, қолжетімділік талаптары ескерілген (skip-link, көрінетін фокус, reduced-motion) және ЖИ көмегімен (vibe-coding) құжатталған статикалық веб-сайт.',
            ['HTML5', 'CSS3', 'JavaScript', 'i18n (KK/RU/EN)', 'Қолжетімділік']
          ) +
          card(
            'Деректер қорлары және SQL тәжірибесі',
            'KBTU-дағы «Деректер қорлары» пәні аясында реляциялық схемаларды жобалау, SQL сұраныстарын жазу және кестелерді нормалау.',
            ['SQL', 'Реляциялық ДҚ', 'Деректерді модельдеу']
          ) +
          card(
            'Алгоритмдер мен деректер құрылымдарын іске асыру',
            'Аналитикалық және инженерлік ойлауды дамыту үшін іздеу, сұрыптау, графтар мен ағаштарды айналып өту алгоритмдерін жазу.',
            ['Алгоритмдер', 'Деректер құрылымдары', 'Талдау']
          ) +
          '</div>'
        ],
        future: [
          'Болашақ жоспарлар',
          '<div class="cards">' +
          card(
            'Алдағы оқу мақсаттары',
            'KBTU-дағы оқу барысында бағдарламалық инженерия, деректер қорлары және веб-әзірлеу бойынша тәжірибелік дағдыларды тереңдету.',
            ['KBTU', 'Software Engineering']
          ) +
          card(
            'Тағылымдама және тәжірибе',
            'Нақты өнімдермен жұмыс істеу тәжірибесін жинау үшін бағдарламалық жасақтама әзірлеу немесе ақпараттық жүйелер саласында тағылымдамадан өту.',
            ['Тағылымдама', 'Веб-әзірлеу']
          ) +
          card(
            'Университеттен кейінгі мансап',
            'Университетті бітіргеннен кейін ақпараттық жүйелер мамандығы бойынша жұмыс істеп, сенімді әрі пайдалы цифрлық шешімдер жасау.',
            ['Ақпараттық жүйелер', 'Мансап']
          ) +
          '</div>'
        ],
        contact: [
          'Байланыс',
          '<p>Маған төмендегі нысан арқылы немесе тікелей <a href="mailto:' + MAIL + '">' + MAIL + '</a> поштасына жаза аласыз.</p>'
        ],
        notfound: [
          'Бет табылмады',
          '<p>Сұралған бет табылмады немесе басқа мекенжайға көшірілген.</p><p><a href="index.html">Басты бетке оралу</a></p>'
        ]
      },
      f: {
        email: 'Сіздің электрондық поштаңыз',
        msg: 'Хабарлама',
        send: 'Поштамен жіберу',
        eEmail: 'Дұрыс электрондық пошта мекенжайын енгізіңіз.',
        eMsg: 'Хабарламаны жазыңыз.',
        ok: 'Хабарламаңызбен пошта қолданбасы ашылады.',
        priv: 'Құпиялылық туралы мәлімдеме: бұл сайтта телефон нөмірі, үй мекенжайы, бағалар және жеке құжаттар жарияланбайды. Байланыс тек электрондық пошта арқылы жүзеге асады — нысан пошта клиентін ашады және деректерді серверде сақтамайды.'
      },
      foot: '© 2026 Erbolek Erasyl. Құпиялылық: телефон нөмірі, мекенжай, бағалар және құжаттар жарияланбайды.'
    }
  };
  function readPref(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function writePref(key, val) { try { localStorage.setItem(key, val); } catch (e) { /* storage unavailable */ } }
  function initialLang() {
    var s = readPref('lang');
    if (LANGS.indexOf(s) > -1) return s;
    var n = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return LANGS.indexOf(n) > -1 ? n : 'en';
  }
  function initialTheme() {
    var s = readPref('theme');
    if (THEMES.indexOf(s) > -1) return s;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
    return 'light';
  }
  function applyTheme(th) {
    document.documentElement.setAttribute('data-theme', th);
  }
  function formHtml(f) {
    return '<form id="cf" novalidate><label>' + f.email + '<input id="em" type="email" autocomplete="email" required></label>' +
      '<label>' + f.msg + '<textarea id="ms" required></textarea></label>' +
      '<p class="err" id="er" role="alert"></p><button class="send" type="submit">' + f.send + '</button></form>' +
      '<p class="note">' + f.priv + '</p>';
  }
  function bindForm(f) {
    var form = document.getElementById('cf');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var em = document.getElementById('em'), ms = document.getElementById('ms'), er = document.getElementById('er');
      var okMail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em.value.trim());
      var okMsg = ms.value.trim().length > 0;
      em.setAttribute('aria-invalid', String(!okMail));
      ms.setAttribute('aria-invalid', String(!okMsg));
      er.className = 'err';
      if (!okMail) { er.textContent = f.eEmail; em.focus(); return; }
      if (!okMsg) { er.textContent = f.eMsg; ms.focus(); return; }
      er.className = 'err ok';
      er.textContent = f.ok;
      var body = ms.value.trim() + '\n\n' + em.value.trim();
      window.location.href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent('Website message') + '&body=' + encodeURIComponent(body);
    });
  }
  function render(l, th, focusSelector) {
    applyTheme(th);
    var t = T[l], page = document.body.getAttribute('data-page'), pg = t.p[page] || t.p.notfound;
    var h = pg[0], b = pg[1];
    document.documentElement.setAttribute('lang', l);
    document.title = h === NAME ? NAME + ' | ' + t.nav[0][1] : h + ' | ' + NAME;
    var meta = document.querySelector('meta[name=description]');
    if (meta) meta.setAttribute('content', (h + '. ' + b.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim().slice(0, 155));
    if (page === 'contact') b += formHtml(t.f);
    var nav = t.nav.map(function (n) { return '<li><a href="' + n[0] + '.html"' + (n[0] === page ? ' aria-current="page"' : '') + '>' + n[1] + '</a></li>'; }).join('');
    var lang = LANGS.map(function (x) { return '<button type="button" data-l="' + x + '" lang="' + x + '" aria-pressed="' + (x === l) + '">' + x.toUpperCase() + '</button>'; }).join('');
    var themeBtns = THEMES.map(function (x) { return '<button type="button" data-th="' + x + '" aria-pressed="' + (x === th) + '">' + t.th[x] + '</button>'; }).join('');
    document.getElementById('app').innerHTML =
      '<a class="skip" href="#main">' + t.skip + '</a><header><a class="brand" href="index.html">' + NAME + '</a>' +
      '<div class="controls"><div class="theme" role="group" aria-label="' + t.tl + '">' + themeBtns + '</div>' +
      '<div class="lang" role="group" aria-label="' + t.ll + '">' + lang + '</div></div>' +
      '<nav aria-label="' + t.menu + '"><ul>' + nav + '</ul></nav></header>' +
      '<main id="main" tabindex="-1"><h1>' + h + '</h1>' + b + '</main><footer><p>' + t.foot + '</p></footer>';
    Array.prototype.forEach.call(document.querySelectorAll('.lang button'), function (btn) {
      btn.addEventListener('click', function () {
        var nextLang = btn.getAttribute('data-l');
        writePref('lang', nextLang);
        render(nextLang, readPref('theme') || th, '.lang [data-l="' + nextLang + '"]');
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll('.theme button'), function (btn) {
      btn.addEventListener('click', function () {
        var nextTheme = btn.getAttribute('data-th');
        writePref('theme', nextTheme);
        render(l, nextTheme, '.theme [data-th="' + nextTheme + '"]');
      });
    });
    bindForm(t.f);
    if (focusSelector) { var cur = document.querySelector(focusSelector); if (cur) cur.focus(); }
  }
  render(initialLang(), initialTheme(), null);
})();
