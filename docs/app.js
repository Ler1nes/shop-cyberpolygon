(function () {
  'use strict';

  // ============================================================
  //  Полка — учебный интернет-магазин (киберполигон)
  // ============================================================

  // ===== Флаги (Base64, чтобы ответы не лежали в исходниках открытым текстом) =====
  const FLAGS_B64 = {
    1: 'RkxBR3tzaG9wX2h0bWxfY29tbWVudH0=',
    2: 'RkxBR3tzaG9wX2pzX2J1bmRsZX0=',
    3: 'RkxBR3tzaG9wX2Nzc19jb21tZW50fQ==',
    4: 'RkxBR3tzaG9wX2Jhc2U2NF9va30=',
    5: 'RkxBR3tzaG9wX3NxbGlfc2VhcmNofQ==',
    6: 'RkxBR3tzaG9wX21hc3NfYXNzaWdubWVudH0=',
    7: 'RkxBR3tzaG9wX3ByaWNlX3RhbXBlcn0=',
    8: 'RkxBR3tzaG9wX2lkb3Jfb3JkZXJ9',
    9: 'RkxBR3tzaG9wX3hzc19yZWZsZWN0ZWR9',
    10: 'RkxBR3tzaG9wX3hzc19zdG9yZWR9',
    11: 'RkxBR3tzaG9wX2p3dF9wYXlsb2FkfQ==',
    12: 'RkxBR3tzaG9wX3JvYm90c19sZWFrfQ==',
    13: 'RkxBR3tzaG9wX2dpdF9leHBvc2VkfQ==',
    14: 'RkxBR3tzaG9wX2RlYnVnX3BhcmFtfQ==',
    15: 'RkxBR3tzaG9wX2JhY2t1cF9sZWFrfQ==',
  };
  function flag(id) {
    return atob(FLAGS_B64[Number(id)]);
  }

  // ===== Данные сборки (задание 2: секрет в JS-бандле) =====
  const __polkaBuild = {
    version: '2.14.7',
    channel: 'stable',
    built: '2026-12-24',
    seed: ['FL', 'AG{shop_', 'js_bundle}'],
  };
  window.__polkaBuild = __polkaBuild;

  // ===== Промокод месяца в Base64 (задание 4) =====
  const PROMO_B64 = 'RkxBR3tzaG9wX2Jhc2U2NF9va30=';

  // ===== Базовый путь (на GitHub Pages это /shop-cyberpolygon/) =====
  const BASE = (() => {
    const marker = '/shop-cyberpolygon/';
    const i = location.pathname.indexOf(marker);
    return i !== -1 ? location.pathname.slice(0, i + marker.length) : '/';
  })();

  function url(path) {
    const p = String(path == null ? '' : path);
    if (/^(?:https?:)?\/\//i.test(p) || p.startsWith('#') || p.startsWith('mailto:') || p.startsWith('tel:')) return p;
    return BASE + p.replace(/^\/+/, '');
  }
  function asset(path) {
    return BASE + String(path || '').replace(/^\/+/, '');
  }

  // ===== Задания практикума =====
  const TASKS = [
    {
      id: 1, slug: 'html-comment', title: 'Комментарий в HTML', category: 'Исходный код', level: 'Легко',
      desc: 'Разработчики оставили в исходном коде главной страницы служебный комментарий. Найдите его.',
      hint: 'Откройте главную страницу и нажмите Ctrl+U (или ПКМ → «Просмотр кода страницы»). Поищите комментарий в конце документа.',
    },
    {
      id: 2, slug: 'js-bundle', title: 'Секрет в JS-бандле', category: 'Исходный код', level: 'Легко',
      desc: 'В клиентском JavaScript остался объект сборки с секретным значением. Найдите его.',
      hint: 'DevTools → Sources → app.js. Поищите объект __polkaBuild или строку seed — значение собрано из нескольких частей.',
    },
    {
      id: 3, slug: 'css-comment', title: 'Комментарий в CSS', category: 'Исходный код', level: 'Легко',
      desc: 'В таблице стилей спрятан комментарий разработчика.',
      hint: 'DevTools → Sources → style.css (или добавьте style.css к адресу магазина). Пролистайте файл до комментария перед адаптивными стилями.',
    },
    {
      id: 4, slug: 'base64-promo', title: 'Base64-промокод', category: 'Кодирование', level: 'Легко',
      desc: 'На главной странице опубликован «Промокод месяца» в виде Base64-строки. Декодируйте её.',
      hint: 'Найдите на главной блок «Промокод месяца» и декодируйте строку любым Base64-декодером.',
    },
    {
      id: 5, slug: 'sqli-search', title: 'SQL-инъекция в поиске', category: 'Веб-уязвимости', level: 'Средне',
      desc: 'Поиск по каталогу формирует SQL-запрос конкатенацией строк. Заставьте его вернуть скрытый товар.',
      hint: "Введите в поиск ' OR 1=1 -- — среди результатов появится скрытый черновик.",
    },
    {
      id: 6, slug: 'mass-assignment', title: 'Mass assignment в профиле', category: 'Логика доступа', level: 'Средне',
      desc: 'Сервер слепо сохраняет все поля из формы профиля. Получите роль администратора и откройте /admin.',
      hint: 'Откройте форму профиля в DevTools → Elements. В ней есть скрытое поле role. Измените его значение на admin и сохраните профиль.',
    },
    {
      id: 7, slug: 'price-tamper', title: 'Подмена цены в корзине', category: 'Бизнес-логика', level: 'Средне',
      desc: 'Стоимость заказа считается по цене, которая хранится в localStorage. Оформите заказ по цене 1 ₽ за товар.',
      hint: 'DevTools → Application → Local Storage → polka_cart_v1. Измените price у товара на 1, обновите страницу и оформите заказ.',
    },
    {
      id: 8, slug: 'idor-order', title: 'IDOR: чужой заказ', category: 'Логика доступа', level: 'Средне',
      desc: 'Страница заказа проверяет только вход, но не владельца. Посмотрите заказ другого покупателя.',
      hint: 'Войдите или зарегистрируйтесь, откройте свой заказ (например, /account/orders/1001) и подставьте соседний номер — 1002.',
    },
    {
      id: 9, slug: 'xss-reflected', title: 'Отражённый XSS в поиске', category: 'XSS', level: 'Средне',
      desc: 'Страница поиска выводит ваш запрос в заголовок без экранирования. Выполните JavaScript в контексте страницы.',
      hint: 'Введите в поиск <img src=x onerror=alert(1)>. Если alert сработал, появится окно с флагом.',
    },
    {
      id: 10, slug: 'xss-stored', title: 'Хранимый XSS в отзывах', category: 'XSS', level: 'Средне',
      desc: 'Отзывы сохраняются и выводятся без экранирования. Оставьте отзыв, который выполнит JavaScript при просмотре.',
      hint: 'На странице любого товара оставьте отзыв с текстом <img src=x onerror=alert(1)> или таким же именем автора.',
    },
    {
      id: 11, slug: 'jwt-payload', title: 'JWT и лишние данные', category: 'Токены', level: 'Легко',
      desc: 'После входа токен авторизации сохраняется в localStorage. В его payload остались лишние данные.',
      hint: 'DevTools → Application → Local Storage → polka_token_v1. Разделите токен точками и декодируйте среднюю часть как Base64URL.',
    },
    {
      id: 12, slug: 'robots-leak', title: 'robots.txt', category: 'Разведка', level: 'Легко',
      desc: 'Файл robots.txt раскрывает служебные каталоги. Найдите в них утечку.',
      hint: 'Откройте /robots.txt, затем проверьте закрытые от индексации пути /staging/ и /backup/.',
    },
    {
      id: 13, slug: 'git-exposed', title: 'Открытый .git/config', category: 'Разведка', level: 'Легко',
      desc: 'На сервере остался доступен каталог .git. Восстановите данные репозитория.',
      hint: 'Перейдите по адресу /.git/config и изучите секцию remote «origin».',
    },
    {
      id: 14, slug: 'debug-mode', title: 'Отладочная панель', category: 'Разведка', level: 'Легко',
      desc: 'В продакшене остался режим отладки. Включите его на любой странице.',
      hint: 'Добавьте к адресу страницы параметр ?debug=1, например /?debug=1 или /catalog?debug=1.',
    },
    {
      id: 15, slug: 'backup-leak', title: 'Резервная копия БД', category: 'Разведка', level: 'Средне',
      desc: 'В публичном каталоге остался дамп базы данных. Найдите его.',
      hint: 'Проверьте /backup/ — там лежит файл db-dump.sql. Откройте его и найдите таблицу admin_notes.',
    },
  ];

  // ===== Иконки =====
  const ICON_PATHS = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/>',
    bag: '<path d="M5 8h14l1 12H4L5 8z"/><path d="M8.5 8V6.5a3.5 3.5 0 0 1 7 0V8"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c.8-4 3.7-6 7.5-6s6.7 2 7.5 6"/>',
    shield: '<path d="M12 3 5 6v5.5c0 4.3 2.9 7.7 7 9.5 4.1-1.8 7-5.2 7-9.5V6l-7-3z"/><path d="m9 12 2 2 4-4"/>',
    star: '<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.7l5.9-.8L12 3.5z"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    trash: '<path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="m6.5 7 .8 12h9.4l.8-12"/><path d="M10 11v5M14 11v5"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    truck: '<path d="M3 6h11v10H3z"/><path d="M14 9h4l3 3v4h-7V9z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    card: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18"/><path d="M7 15h4"/>',
    refresh: '<path d="M3.5 12a8.5 8.5 0 0 1 14.5-6L21 9"/><path d="M21 4v5h-5"/><path d="M20.5 12a8.5 8.5 0 0 1-14.5 6L3 15"/><path d="M3 20v-5h5"/>',
    chat: '<path d="M21 12a8 8 0 0 1-8 8H5l-2 2V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8z"/><path d="M8 11h8M8 15h5"/>',
    arrow: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    chevron: '<path d="m9 5 7 7-7 7"/>',
    lock: '<rect x="5" y="10" width="14" height="10" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    package: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="m4 7.5 8 4.5 8-4.5"/><path d="M12 12v9"/>',
    code: '<path d="m8 7-5 5 5 5"/><path d="m16 7 5 5-5 5"/><path d="m13.5 4-3 16"/>',
    note: '<path d="M5 4h14v16H5z"/><path d="M8 9h8M8 13h8M8 17h5"/>',
    flag: '<path d="M6 21V4"/><path d="M6 5h11l-2.5 4L17 13H6"/>',
    logout: '<path d="M10 4H5v16h5"/><path d="M14 8l4 4-4 4"/><path d="M18 12H9"/>',
    sparkle: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    pin: '<path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',
    percent: '<path d="M19 5 5 19"/><circle cx="7.5" cy="7.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8h14v-8"/><path d="M12 8v12"/><path d="M12 8c-1.5-3-6-3.5-6-1s4 1.5 6 1zM12 8c1.5-3 6-3.5 6-1s-4 1.5-6 1z"/>',
    alert: '<path d="M12 3 2.5 20h19L12 3z"/><path d="M12 9v5M12 17.5v.1"/>',
    home: '<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  };
  function icon(name, cls) {
    return '<svg class="ico' + (cls ? ' ' + cls : '') + '" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICON_PATHS[name] || '') + '</svg>';
  }

  // ===== Вспомогательные функции =====
  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function fmtPrice(n) {
    const v = Math.round(Number(n) || 0);
    return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0') + '\u00A0₽';
  }
  function fmtDate(iso) {
    const d = new Date(iso);
    if (isNaN(d.getTime())) return String(iso || '');
    try {
      return new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
    } catch (e) { return d.toLocaleDateString(); }
  }
  function plural(n, one, few, many) {
    const m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return one;
    if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return few;
    return many;
  }
  function initials(name) {
    return String(name || 'Г').trim().split(/\s+/).slice(0, 2).map((w) => w.charAt(0)).join('').toUpperCase() || 'Г';
  }
  function clamp(n, min, max) { return Math.min(max, Math.max(min, n)); }
  function uid(prefix) { return prefix + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function stars(rating) {
    const full = Math.round(Number(rating) || 0);
    let out = '';
    for (let i = 1; i <= 5; i++) out += '<span class="star' + (i <= full ? ' is-on' : '') + '">' + icon('star') + '</span>';
    return out;
  }
  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw == null) return fallback;
      const value = JSON.parse(raw);
      return value == null ? fallback : value;
    } catch (e) { return fallback; }
  }
  function writeJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }
  function b64urlEncode(str) {
    const bytes = new TextEncoder().encode(String(str));
    let bin = '';
    bytes.forEach((b) => { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  // ===== Ключи localStorage =====
  const K = {
    users: 'polka_users_v1',
    session: 'polka_session_v1',
    token: 'polka_token_v1',
    cart: 'polka_cart_v1',
    orders: 'polka_orders_v1',
    reviews: 'polka_reviews_v1',
    favorites: 'polka_favorites_v1',
    progress: 'polka_progress_v1',
  };

  // ===== Каталог =====
  const CATEGORIES = ['Электроника', 'Дом', 'Кухня', 'Аксессуары'];

  const PRODUCTS = [
    {
      id: 'p1', slug: 'airbeat-pro', title: 'Наушники AirBeat Pro', category: 'Электроника',
      price: 7990, oldPrice: 9490, rating: 4.8, reviews: 124, badge: 'Хит', img: 'img/headphones.svg',
      color: '#e9e4f7', popularity: 100, isNew: false,
      short: 'Беспроводные полноразмерные наушники с активным шумоподавлением и автономностью до 40 часов.',
      description: 'AirBeat Pro созданы для тех, кто ценит тишину и чистый звук. Активное шумоподавление убирает до 92% фонового шума, мягкие амбушюры не давят на уши даже после нескольких часов работы, а быстрая зарядка за 10 минут даёт до 5 часов прослушивания.',
      features: ['Активное шумоподавление до 35 дБ', 'До 40 часов работы без подзарядки', 'Bluetooth 5.3 и мультипоинт', 'Мягкие амбушюры из экокожи', 'Футляр для переноски в комплекте'],
      specs: { 'Тип': 'Полноразмерные беспроводные', 'Подключение': 'Bluetooth 5.3, USB-C', 'Время работы': 'до 40 часов', 'Вес': '268 г', 'Гарантия': '12 месяцев' },
    },
    {
      id: 'p2', slug: 'luna-mini', title: 'Смарт-колонка Luna Mini', category: 'Электроника',
      price: 5490, oldPrice: null, rating: 4.6, reviews: 86, badge: 'Новинка', img: 'img/speaker.svg',
      color: '#e4eef2', popularity: 86, isNew: true,
      short: 'Компактная умная колонка с чистым звуком, голосовым помощником и мягкой фоновой подсветкой.',
      description: 'Luna Mini легко помещается на полке и наполняет комнату объёмным звуком. Колонка понимает голосовые команды, ставит таймеры и музыку, а вечером превращается в ночник с тёплой подсветкой.',
      features: ['Объёмный звук 360°', 'Голосовой помощник и будильник', 'Ночная подсветка', 'Wi-Fi и Bluetooth', 'Настройка со смартфона'],
      specs: { 'Мощность': '20 Вт', 'Подключение': 'Wi-Fi 2.4/5 ГГц, Bluetooth 5.2', 'Размеры': '10 × 10 × 14 см', 'Вес': '420 г', 'Гарантия': '12 месяцев' },
    },
    {
      id: 'p3', slug: 'key-65', title: 'Механическая клавиатура Key 65', category: 'Электроника',
      price: 8900, oldPrice: 10900, rating: 4.9, reviews: 58, badge: '-18%', img: 'img/keyboard.svg',
      color: '#f1e8df', popularity: 92, isNew: false,
      short: 'Компактная механическая клавиатура 65% с hot-swap переключателями и приятным тактильным откликом.',
      description: 'Key 65 экономит место на столе, но сохраняет все нужные клавиши. Корпус из алюминия не прогибается, переключатели меняются без пайки, а подсветка помогает работать даже поздним вечером.',
      features: ['Формат 65%', 'Hot-swap переключатели', 'Алюминиевый корпус', 'RGB-подсветка', 'Подключение USB-C и Bluetooth'],
      specs: { 'Раскладка': 'ANSI / 68 клавиш', 'Переключатели': 'Linear Red, hot-swap', 'Подключение': 'USB-C, Bluetooth 5.0', 'Вес': '780 г', 'Гарантия': '12 месяцев' },
    },
    {
      id: 'p4', slug: 'lamp-sol', title: 'Настольная лампа Sol', category: 'Дом',
      price: 3490, oldPrice: null, rating: 4.7, reviews: 63, badge: '', img: 'img/lamp.svg',
      color: '#fbf0d9', popularity: 88, isNew: false,
      short: 'Лаконичная настольная лампа с тёплым светом и плавной регулировкой яркости.',
      description: 'Sol даёт мягкий свет без резких теней и бликов. Поворотный плафон направляет луч туда, куда нужно, а сенсорная кнопка меняет три режима яркости. Лампа станет уютным акцентом на рабочем столе или тумбочке.',
      features: ['Три режима яркости', 'Тёплый свет 2700K', 'Поворотный плафон', 'Сенсорное управление', 'Лампочка в комплекте'],
      specs: { 'Материал': 'Металл, матовое стекло', 'Мощность': '7 Вт', 'Высота': '42 см', 'Цвет': 'Горчичный', 'Гарантия': '12 месяцев' },
    },
    {
      id: 'p5', slug: 'mug-momo', title: 'Керамическая кружка Momo', category: 'Кухня',
      price: 890, oldPrice: null, rating: 4.9, reviews: 212, badge: 'Хит', img: 'img/mug.svg',
      color: '#f7e3d8', popularity: 95, isNew: false,
      short: 'Толстостенная керамическая кружка 350 мл, которая долго держит тепло и удобно лежит в руке.',
      description: 'Momo — та самая кружка, из которой хочется пить каждое утро. Приятная матовая глазурь, устойчивое дно и удобная ручка. Можно мыть в посудомоечной машине и греть в микроволновке.',
      features: ['Объём 350 мл', 'Толстые стенки держат тепло', 'Матовая глазурь', 'Можно мыть в посудомойке', 'Подходит для микроволновки'],
      specs: { 'Материал': 'Керамика', 'Объём': '350 мл', 'Размеры': '9 × 8 × 10 см', 'Цвет': 'Коралловый', 'Вес': '310 г' },
    },
    {
      id: 'p6', slug: 'plead-nordic', title: 'Плед Nordic', category: 'Дом',
      price: 2990, oldPrice: 3590, rating: 4.8, reviews: 47, badge: '-17%', img: 'img/blanket.svg',
      color: '#e6efe6', popularity: 80, isNew: false,
      short: 'Мягкий флисовый плед 150 × 200 см с двусторонним ворсом и уютным фактурным рисунком.',
      description: 'Nordic согреет в прохладный вечер и станет любимым акцентом на диване. Плотный флис не скатывается после стирок, а лёгкая фактура делает плед приятным на ощупь.',
      features: ['Размер 150 × 200 см', 'Двусторонний мягкий флис', 'Не скатывается после стирки', 'Стирка при 30°C', 'В комплекте чехол для хранения'],
      specs: { 'Материал': '100% полиэстер (флис)', 'Размер': '150 × 200 см', 'Вес': '820 г', 'Цвет': 'Молочный с горчицей', 'Уход': 'Машинная стирка 30°C' },
    },
    {
      id: 'p7', slug: 'city-pack', title: 'Рюкзак City Pack', category: 'Аксессуары',
      price: 4690, oldPrice: null, rating: 4.7, reviews: 91, badge: '', img: 'img/backpack.svg',
      color: '#e6e9f0', popularity: 84, isNew: false,
      short: 'Городской рюкзак на 18 литров с отделением для ноутбука 15" и защитой от дождя.',
      description: 'City Pack продуман для ритма большого города: ноутбук лежит в отдельном мягком кармане, мелочи — в переднем органайзере, а водоотталкивающая ткань защищает вещи от внезапного дождя.',
      features: ['Объём 18 л', 'Отделение для ноутбука до 15"', 'Водоотталкивающая ткань', 'Скрытый карман для документов', 'Удобные лямки с сеткой'],
      specs: { 'Материал': 'Переработанный нейлон', 'Объём': '18 л', 'Размеры': '44 × 30 × 14 см', 'Вес': '610 г', 'Цвет': 'Глубокий синий' },
    },
    {
      id: 'p8', slug: 'flow-450', title: 'Термокружка Flow 450', category: 'Аксессуары',
      price: 1790, oldPrice: 2190, rating: 4.6, reviews: 73, badge: '-18%', img: 'img/tumbler.svg',
      color: '#e3eef0', popularity: 78, isNew: false,
      short: 'Герметичная термокружка 450 мл: держит горячее до 8 часов, а холодное — до 12.',
      description: 'Flow удобно брать с собой в дорогу и на учёбу. Двойные стенки не дают обжечь руки и не оставляют конденсат на столе, а плотная крышка защищает от протеканий в сумке.',
      features: ['Объём 450 мл', 'Держит тепло до 8 часов', 'Холод — до 12 часов', 'Герметичная крышка', 'Корпус из нержавеющей стали'],
      specs: { 'Материал': 'Нержавеющая сталь 304', 'Объём': '450 мл', 'Высота': '20 см', 'Вес': '290 г', 'Цвет': 'Тёмно-бирюзовый' },
    },
    {
      id: 'p9', slug: 'diffuser-cedar', title: 'Диффузор «Хвоя и кедр»', category: 'Дом',
      price: 1290, oldPrice: null, rating: 4.5, reviews: 38, badge: '', img: 'img/diffuser.svg',
      color: '#edf0e3', popularity: 60, isNew: false,
      short: 'Ароматический диффузор с тростниковыми палочками и древесно-хвойным ароматом на 2 месяца.',
      description: 'Спокойный аромат хвои и кедра наполняет комнату ощущением зимнего леса. Флакон из янтарного стекла красиво смотрится на полке, а натуральные палочки равномерно распределяют запах.',
      features: ['Аромат: хвоя, кедр, бергамот', 'Хватает на 6–8 недель', 'Натуральные тростниковые палочки', 'Флакон 100 мл', 'Подходит для гостиной и спальни'],
      specs: { 'Объём': '100 мл', 'Аромат': 'Хвоя и кедр', 'Основа': 'Парфюмерная композиция', 'Срок действия': 'до 8 недель', 'Страна': 'Россия' },
    },
    {
      id: 'p10', slug: 'planner-2027', title: 'Ежедневник Planner 2027', category: 'Аксессуары',
      price: 990, oldPrice: null, rating: 4.8, reviews: 29, badge: 'Новинка', img: 'img/notebook.svg',
      color: '#f4e7e2', popularity: 55, isNew: true,
      short: 'Ежедневник на 2027 год в твёрдой обложке: план на месяц, недельные развороты и место для заметок.',
      description: 'Planner помогает не потерять важное: в начале каждого месяца есть календарь и цели, внутри — удобные недельные развороты, а в конце — страницы для идей и контактов. Лента-закладка и резинка фиксируют нужный день.',
      features: ['Формат A5', 'Твёрдая обложка с софт-тач покрытием', 'Лента-закладка и резинка', 'Офсетная бумага 80 г/м²', 'Язык: русский'],
      specs: { 'Формат': 'A5 (145 × 210 мм)', 'Страниц': '192', 'Обложка': 'Твёрдая, софт-тач', 'Год': '2027', 'Вес': '420 г' },
    },
    {
      id: 'p11', slug: 'kettle-clear', title: 'Чайник стеклянный Clear', category: 'Кухня',
      price: 3290, oldPrice: 3990, rating: 4.7, reviews: 54, badge: '-17%', img: 'img/kettle.svg',
      color: '#e8eef4', popularity: 75, isNew: false,
      short: 'Стеклянный чайник объёмом 1,5 л с бамбуковой ручкой и съёмным фильтром для заварки.',
      description: 'Clear превращает заваривание чая в маленький ритуал: через прозрачные стенки видно, как раскрывается лист, а бамбуковая ручка не нагревается. Подходит для плит и индукции.',
      features: ['Объём 1,5 л', 'Жаропрочное боросиликатное стекло', 'Бамбуковая ручка', 'Съёмный фильтр из нержавеющей стали', 'Подходит для индукции'],
      specs: { 'Материал': 'Боросиликатное стекло, бамбук', 'Объём': '1,5 л', 'Высота': '18 см', 'Вес': '680 г', 'Гарантия': '12 месяцев' },
    },
    {
      id: 'p12', slug: 'tidy-organizer', title: 'Органайзер для стола Tidy', category: 'Дом',
      price: 1590, oldPrice: null, rating: 4.6, reviews: 41, badge: '', img: 'img/organizer.svg',
      color: '#f2eadf', popularity: 58, isNew: false,
      short: 'Настольный органайзер с отделениями для ручек, заметок и телефона — порядок на столе за секунду.',
      description: 'Tidy собирает всё необходимое в одном месте: высокий отсек для ручек и линеек, низкие лотки для стикеров и кармашек для смартфона. Массив дерева приятно выглядит и служит годами.',
      features: ['5 отделений разной высоты', 'Держатель для телефона', 'Массив гевеи', 'Мягкие войлочные вставки', 'Размер 24 × 12 × 11 см'],
      specs: { 'Материал': 'Массив гевеи, войлок', 'Размеры': '24 × 12 × 11 см', 'Вес': '760 г', 'Цвет': 'Натуральный дуб', 'Уход': 'Протирать влажной салфеткой' },
    },
    {
      id: 'p13', slug: 'snap-camera', title: 'Камера моментальной печати Snap', category: 'Электроника',
      price: 6790, oldPrice: null, rating: 4.5, reviews: 33, badge: 'Новинка', img: 'img/camera.svg',
      color: '#f1e3ef', popularity: 70, isNew: true,
      short: 'Камера мгновенной печати: снимок появляется на бумаге через 30 секунд после нажатия кнопки.',
      description: 'Snap сохраняет тёплые моменты не в облаке, а в руках. Компактный корпус помещается в карман, автофокус помогает снимать с расстояния 60 см, а зеркальце для селфи — наводиться на себя.',
      features: ['Печать 30 секунд', 'Автофокус от 60 см', 'Зеркало для селфи', '10 кадров в комплекте', 'Зарядка USB-C'],
      specs: { 'Тип': 'Моментальная камера', 'Размер снимка': '54 × 86 мм', 'Питание': 'Li-ion, USB-C', 'Размеры': '11 × 11 × 7 см', 'Вес': '320 г' },
    },
    {
      id: 'p14', slug: 'beat-go', title: 'Колонка Beat Go', category: 'Электроника',
      price: 3990, oldPrice: 4590, rating: 4.7, reviews: 66, badge: '-13%', img: 'img/beatspeaker.svg',
      color: '#e7efe8', popularity: 82, isNew: false,
      short: 'Портативная колонка с насыщенным звуком, защитой IPX7 и 16 часами работы.',
      description: 'Beat Go помещается в рюкзак и не боится брызг и дождя. Плотный бас и чистые высокие частоты делают её отличным спутником для поездок, а ремешок позволяет закрепить колонку где угодно.',
      features: ['Мощность 16 Вт', 'Защита от воды IPX7', 'До 16 часов работы', 'Bluetooth 5.3', 'Силиконовый ремешок'],
      specs: { 'Мощность': '16 Вт', 'Время работы': 'до 16 часов', 'Защита': 'IPX7', 'Размеры': '18 × 7 × 7 см', 'Вес': '460 г' },
    },
    {
      id: 'p_secret', slug: 'secret-gift-box', title: 'Подарочный бокс «Тайный Санта»', category: 'Дом',
      price: 2990, oldPrice: null, rating: 5.0, reviews: 0, badge: 'Черновик', img: 'img/box.svg',
      color: '#f7e3d8', popularity: 0, isNew: false, secret: true,
      short: 'Служебная метка скрытого товара: ' + flag(5),
      description: 'Черновик подарочного бокса, скрытый от публикации. Внутренняя метка: ' + flag(5) + '. Товар доступен только сотрудникам.',
      features: ['Скрытая позиция каталога', 'Не отображается в витрине', 'Доступна только через SQL-инъекцию'],
      specs: { 'Статус': 'Черновик', 'Видимость': 'Скрыт', 'Метка': flag(5) },
    },
  ];
  const PUBLIC_PRODUCTS = PRODUCTS.filter((p) => !p.secret);

  function findProduct(id) { return PRODUCTS.find((p) => p.id === id) || null; }
  function findProductBySlug(slug) { return PRODUCTS.find((p) => p.slug === slug) || null; }
  function categoryCount(cat) { return PUBLIC_PRODUCTS.filter((p) => p.category === cat).length; }

  // ===== Демо-пользователи и заказы =====
  const SEED_USERS = [
    { id: 'u_1001', name: 'Алексей Смирнов', email: 'student@polka.ru', password: 'student123', phone: '+7 900 123-45-67', address: 'г. Москва, ул. Учебная, д. 7, кв. 12', role: 'user', createdAt: '2026-11-02T09:10:00' },
    { id: 'u_1002', name: 'Мария Козлова', email: 'maria@polka.ru', password: 'maria123', phone: '+7 921 555-31-08', address: 'г. Санкт-Петербург, Невский пр-т, д. 28, кв. 5', role: 'user', createdAt: '2026-10-18T14:35:00' },
  ];

  function seedOrders() {
    const p1 = findProduct('p1'), p2 = findProduct('p2'), p4 = findProduct('p4'), p5 = findProduct('p5');
    return [
      {
        id: '1001', userId: 'u_1001', seeded: true,
        customer: { name: 'Алексей Смирнов', phone: '+7 900 123-45-67', email: 'student@polka.ru' },
        items: [
          { id: p4.id, title: p4.title, img: p4.img, color: p4.color, qty: 1, price: p4.price },
          { id: p5.id, title: p5.title, img: p5.img, color: p5.color, qty: 2, price: p5.price },
        ],
        itemsTotal: 5270, deliveryCost: 0, total: 5270,
        deliveryMethod: 'courier', deliveryLabel: 'Курьером', address: 'г. Москва, ул. Учебная, д. 7, кв. 12',
        payment: 'card', paymentLabel: 'Картой онлайн', status: 'Доставлен',
        createdAt: '2026-12-12T10:24:00', note: 'Доставить после 18:00, пожалуйста.',
      },
      {
        id: '1002', userId: 'u_1002', seeded: true,
        customer: { name: 'Мария Козлова', phone: '+7 921 555-31-08', email: 'maria@polka.ru' },
        items: [
          { id: p1.id, title: p1.title, img: p1.img, color: p1.color, qty: 1, price: p1.price },
          { id: p2.id, title: p2.title, img: p2.img, color: p2.color, qty: 1, price: p2.price },
        ],
        itemsTotal: 13480, deliveryCost: 0, total: 13480,
        deliveryMethod: 'courier', deliveryLabel: 'Курьером', address: 'г. Санкт-Петербург, Невский пр-т, д. 28, кв. 5',
        payment: 'card', paymentLabel: 'Картой онлайн', status: 'В пути',
        createdAt: '2026-12-23T18:05:00',
        note: 'Подарочная упаковка и открытка «С любовью». Служебный код заказа: ' + flag(8),
      },
    ];
  }

  function ensureSeedData() {
    let users = readJSON(K.users, null);
    if (!Array.isArray(users) || users.length === 0) {
      writeJSON(K.users, SEED_USERS);
      users = SEED_USERS.slice();
    }
    return users;
  }

  // ===== Пользователи и сессия =====
  function getUsers() {
    const users = readJSON(K.users, null);
    if (!Array.isArray(users) || users.length === 0) return ensureSeedData();
    return users;
  }
  function saveUsers(users) { writeJSON(K.users, users); }
  function currentUser() {
    const session = readJSON(K.session, null);
    if (!session || !session.userId) return null;
    return getUsers().find((u) => u.id === session.userId) || null;
  }
  function issueToken(user) {
    const now = Math.floor(Date.now() / 1000);
    const header = b64urlEncode(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
    const payload = b64urlEncode(JSON.stringify({
      sub: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      iat: now,
      exp: now + 604800,
      scopes: ['cart:write', 'orders:read', 'profile:write'],
      internal_note: flag(11),
    }));
    const signature = b64urlEncode('polka-demo-hs256::' + user.id + '::' + user.role).slice(0, 43);
    return header + '.' + payload + '.' + signature;
  }
  function startSession(user) {
    writeJSON(K.session, { userId: user.id, at: new Date().toISOString() });
    try { localStorage.setItem(K.token, issueToken(user)); } catch (e) {}
  }
  function logout() {
    try { localStorage.removeItem(K.session); localStorage.removeItem(K.token); } catch (e) {}
  }
  function safeNext(next, fallback) {
    let target = String(next || '').trim();
    if (!target) return fallback || 'account';
    target = target.replace(/^\/+/, '');
    if (target.indexOf(BASE.replace(/^\//, '')) === 0) target = target.slice(BASE.replace(/^\//, '').length);
    if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(target)) return fallback || 'account';
    return target.replace(/^\/+/, '') || (fallback || 'account');
  }

  // ===== Корзина =====
  function getCart() {
    const raw = readJSON(K.cart, []);
    return Array.isArray(raw) ? raw.filter((i) => i && typeof i === 'object' && i.id) : [];
  }
  function saveCart(cart) {
    writeJSON(K.cart, cart);
    refreshHeaderCounts();
  }
  function itemQty(item) {
    const q = parseInt(item && item.qty, 10);
    return Number.isFinite(q) && q > 0 ? Math.min(q, 99) : 1;
  }
  // Уязвимость (задание 7): цена берётся из localStorage и не сверяется с каталогом.
  function itemPrice(item) {
    const n = Number(item && item.price);
    if (Number.isFinite(n) && n >= 0) return n;
    const p = findProduct(item && item.id);
    return p ? p.price : 0;
  }
  function cartCount(cart) {
    return (cart || getCart()).reduce((sum, i) => sum + itemQty(i), 0);
  }
  function cartSubtotal(cart) {
    return (cart || getCart()).reduce((sum, i) => sum + itemPrice(i) * itemQty(i), 0);
  }
  function addToCart(id, qty, opts) {
    const product = findProduct(id);
    if (!product) return false;
    const add = clamp(parseInt(qty, 10) || 1, 1, 99);
    const cart = getCart();
    const existing = cart.find((i) => i.id === id);
    if (existing) {
      existing.qty = clamp(itemQty(existing) + add, 1, 99);
      if (!opts || !opts.keepPrice) existing.price = product.price;
    } else {
      cart.push({ id: id, qty: add, price: product.price });
    }
    saveCart(cart);
    return true;
  }
  function changeCartQty(id, delta) {
    const cart = getCart();
    const item = cart.find((i) => i.id === id);
    if (!item) return;
    const next = itemQty(item) + delta;
    if (next <= 0) {
      saveCart(cart.filter((i) => i.id !== id));
    } else {
      item.qty = clamp(next, 1, 99);
      saveCart(cart);
    }
  }
  function removeFromCart(id) {
    saveCart(getCart().filter((i) => i.id !== id));
  }
  function deliveryCost(method, subtotal) {
    if (method === 'pickup') return 0;
    if (method === 'pvz') return 199;
    return subtotal >= 3000 ? 0 : 349;
  }
  function deliveryLabel(method) {
    return ({ courier: 'Курьером', pickup: 'Самовывоз', pvz: 'Пункт выдачи' })[method] || 'Курьером';
  }
  function paymentLabel(method) {
    return ({ card: 'Картой онлайн', sbp: 'СБП', cash: 'При получении' })[method] || 'Картой онлайн';
  }

  // ===== Заказы =====
  function getStoredOrders() {
    const raw = readJSON(K.orders, []);
    return Array.isArray(raw) ? raw.filter((o) => o && o.id) : [];
  }
  function allOrders() {
    return seedOrders().concat(getStoredOrders());
  }
  function findOrder(id) {
    return allOrders().find((o) => String(o.id) === String(id)) || null;
  }
  function nextOrderId() {
    let max = 1000;
    allOrders().forEach((o) => {
      const n = parseInt(o.id, 10);
      if (Number.isFinite(n) && n > max) max = n;
    });
    return String(max + 1);
  }
  function saveOrder(order) {
    const stored = getStoredOrders();
    stored.push(order);
    writeJSON(K.orders, stored);
  }
  function ordersForUser(userId) {
    return allOrders().filter((o) => o.userId === userId).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }
  function statusClass(status) {
    if (status === 'Доставлен') return 'status-done';
    if (status === 'В пути') return 'status-transit';
    return 'status-new';
  }

  // ===== Избранное =====
  function getFavorites() {
    const raw = readJSON(K.favorites, []);
    return Array.isArray(raw) ? raw.filter((id) => typeof id === 'string' && findProduct(id)) : [];
  }
  function isFavorite(id) { return getFavorites().indexOf(id) !== -1; }

  // ===== Прогресс практикума =====
  let solved = new Set();
  try {
    const raw = readJSON(K.progress, []);
    if (Array.isArray(raw)) {
      raw.forEach((id) => {
        const n = Number(id);
        if (TASKS.some((t) => t.id === n)) solved.add(n);
      });
    }
  } catch (e) {}
  function saveSolved() { writeJSON(K.progress, Array.from(solved)); }

  // ===== Оболочка приложения =====
  const app = document.getElementById('app');
  let current = { path: '', query: new URLSearchParams() };
  let lastXssSink = null;

  function showToast(text, opts) {
    opts = opts || {};
    const host = document.getElementById('toasts');
    if (!host) return;
    while (host.children.length >= 3) host.firstElementChild.remove();
    const el = document.createElement('div');
    el.className = 'toast' + (opts.type ? ' toast-' + opts.type : '');
    const ico = opts.icon === 'flag' ? 'flag' : (opts.icon || (opts.type === 'error' ? 'alert' : 'check'));
    el.innerHTML = '<span class="toast-icon">' + icon(ico) + '</span>' +
      '<span class="toast-text">' + text + '</span>' +
      (opts.link ? '<a class="toast-link" href="' + url(opts.link.href) + '">' + esc(opts.link.label) + '</a>' : '') +
      '<button class="toast-close" type="button" aria-label="Закрыть">' + icon('close') + '</button>';
    host.appendChild(el);
    const timer = setTimeout(() => {
      el.classList.add('is-hiding');
      setTimeout(() => el.remove(), 260);
    }, opts.duration || 4200);
    el.querySelector('.toast-close').addEventListener('click', () => { clearTimeout(timer); el.remove(); });
  }

  function award(id, opts) {
    id = Number(id);
    const task = TASKS.find((t) => t.id === id);
    if (!task || solved.has(id)) return false;
    solved.add(id);
    saveSolved();
    if (!(opts && opts.silent)) {
      showToast('Задание ' + id + ' выполнено: ' + esc(task.title), { type: 'success', icon: 'check' });
    }
    return true;
  }

  function refreshHeaderCounts() {
    const cartN = cartCount();
    const favN = getFavorites().length;
    const cc = document.getElementById('cart-count');
    if (cc) { cc.textContent = String(cartN); cc.classList.toggle('is-empty', cartN === 0); }
    const fc = document.getElementById('fav-count');
    if (fc) { fc.textContent = String(favN); fc.classList.toggle('is-empty', favN === 0); }
  }

  function copyText(text) {
    const ok = () => showToast('Скопировано в буфер обмена', { type: 'success', icon: 'copy' });
    const fallback = () => {
      try {
        const ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); ok();
      } catch (e) { showToast('Не удалось скопировать: ' + esc(text)); }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok).catch(fallback);
    else fallback();
  }

  // Выполняет <script>, вставленные через innerHTML (нужно для XSS-заданий).
  function runScripts(container) {
    if (!container) return;
    container.querySelectorAll('script').forEach((oldScript) => {
      const s = document.createElement('script');
      Array.from(oldScript.attributes).forEach((attr) => s.setAttribute(attr.name, attr.value));
      s.textContent = oldScript.textContent;
      oldScript.replaceWith(s);
    });
  }

  function headerHtml() {
    const user = currentUser();
    const cartN = cartCount();
    const favN = getFavorites().length;
    const path = current.path, q = current.query;
    const filter = q.get('filter');
    const searchVal = path === 'search' ? (q.get('q') || '') : '';
    const isCat = path === 'catalog' && !filter;
    const isNew = path === 'catalog' && filter === 'new';
    const isSale = path === 'catalog' && filter === 'sale';
    const userBlock = user
      ? '<a class="account-btn" href="' + url('account') + '" aria-label="Личный кабинет"><span class="mini-avatar">' + esc(initials(user.name)) + '</span><span class="account-btn-name">' + esc(String(user.name).split(' ')[0]) + '</span></a>'
      : '<a class="account-btn" href="' + url('login') + '" aria-label="Войти"><span class="mini-avatar mini-avatar-guest">' + icon('user') + '</span><span class="account-btn-name">Войти</span></a>';
    return '' +
      '<div class="topbar"><div class="container topbar-inner">' +
        '<span class="topbar-msg">' + icon('truck') + ' Бесплатная доставка от 3 000 ₽ · Возврат 30 дней</span>' +
        '<a class="topbar-link" href="' + url('tasks') + '">' + icon('shield') + ' Практикум по безопасности</a>' +
      '</div></div>' +
      '<header class="site-header"><div class="container header-main">' +
        '<button class="menu-btn" type="button" data-action="toggle-menu" aria-label="Открыть меню">' + icon('menu') + '</button>' +
        '<a class="logo" href="' + url('') + '" aria-label="Полка — на главную">полка<span>.</span></a>' +
        '<nav class="main-nav" aria-label="Основная навигация">' +
          '<a href="' + url('catalog') + '" class="' + (isCat ? 'is-active' : '') + '">Каталог</a>' +
          '<a href="' + url('catalog?filter=new') + '" class="' + (isNew ? 'is-active' : '') + '">Новинки</a>' +
          '<a href="' + url('catalog?filter=sale') + '" class="' + (isSale ? 'is-active' : '') + '">Скидки</a>' +
          '<a href="' + url('tasks') + '" class="' + (path === 'tasks' ? 'is-active' : '') + '">Практикум</a>' +
        '</nav>' +
        '<form class="search" data-form="search" action="' + url('search') + '" method="get" role="search">' +
          '<input type="search" name="q" value="' + esc(searchVal) + '" placeholder="Искать товары…" aria-label="Поиск по каталогу" autocomplete="off">' +
          '<button type="submit" aria-label="Найти">' + icon('search') + '</button>' +
        '</form>' +
        '<div class="header-actions">' +
          '<a class="icon-btn" href="' + url('favorites') + '" aria-label="Избранное">' + icon('heart') + '<span class="count-badge' + (favN ? '' : ' is-empty') + '" id="fav-count">' + favN + '</span></a>' +
          '<a class="icon-btn" href="' + url('cart') + '" aria-label="Корзина">' + icon('bag') + '<span class="count-badge' + (cartN ? '' : ' is-empty') + '" id="cart-count">' + cartN + '</span></a>' +
          userBlock +
        '</div>' +
      '</div>' +
      '<div class="mobile-nav" id="mobile-nav">' +
        '<a href="' + url('catalog') + '">Каталог</a>' +
        '<a href="' + url('catalog?filter=new') + '">Новинки</a>' +
        '<a href="' + url('catalog?filter=sale') + '">Скидки</a>' +
        '<a href="' + url('tasks') + '">Практикум по безопасности</a>' +
        '<a href="' + url('cart') + '">Корзина</a>' +
        '<a href="' + url('favorites') + '">Избранное</a>' +
        '<a href="' + url('account') + '">' + (user ? 'Личный кабинет' : 'Войти в аккаунт') + '</a>' +
      '</div></header>';
  }

  function footerHtml() {
    const catLink = (c) => url('catalog?cat=' + encodeURIComponent(c));
    return '' +
      '<footer class="site-footer"><div class="container footer-grid">' +
        '<div class="footer-brand">' +
          '<a class="logo logo-light" href="' + url('') + '">полка<span>.</span></a>' +
          '<p>Продуманные товары для дома, кухни и цифровой жизни. Доставляем по всей России с 2021 года.</p>' +
          '<div class="footer-badges"><span>' + icon('shield') + ' Безопасная оплата</span><span>' + icon('truck') + ' Доставка 1–3 дня</span></div>' +
        '</div>' +
        '<div class="footer-col"><h4>Каталог</h4>' +
          CATEGORIES.map((c) => '<a href="' + catLink(c) + '">' + esc(c) + '</a>').join('') +
        '</div>' +
        '<div class="footer-col"><h4>Покупателям</h4>' +
          '<a href="' + url('account/orders') + '">Мои заказы</a>' +
          '<a href="' + url('cart') + '">Корзина</a>' +
          '<a href="' + url('favorites') + '">Избранное</a>' +
          '<a href="' + url('account') + '">Личный кабинет</a>' +
        '</div>' +
        '<div class="footer-col"><h4>Практикум</h4>' +
          '<p class="footer-small">15 заданий по веб-безопасности спрятаны в обычном интернет-магазине.</p>' +
          '<a class="footer-cta" href="' + url('tasks') + '">Перейти к заданиям ' + icon('arrow') + '</a>' +
        '</div>' +
      '</div>' +
      '<div class="container footer-bottom"><span>© 2026 Полка. Все права защищены.</span><span>Visa · Mastercard · МИР · СБП</span></div>' +
      '</footer>';
  }

  function shell(body) {
    return headerHtml() + '<main class="page" id="main">' + body + '</main>' + footerHtml();
  }

  function setPage(title, body, opts) {
    opts = opts || {};
    document.title = title + ' — Полка';
    const dbg = window.__polkaDebug ? debugBar() : '';
    if (opts.raw) {
      document.body.classList.add('raw-view');
      app.innerHTML = body + dbg;
    } else {
      document.body.classList.remove('raw-view');
      app.innerHTML = shell(body) + dbg;
    }
    refreshHeaderCounts();
    if (typeof opts.after === 'function') opts.after();
  }

  // ===== Карточка товара =====
  function badgeClass(badge) {
    if (!badge) return '';
    if (badge === 'Хит') return 'badge-hit';
    if (badge === 'Новинка') return 'badge-new';
    if (badge === 'Черновик') return 'badge-secret';
    return 'badge-sale';
  }

  function productCard(p) {
    const fav = isFavorite(p.id);
    return '<article class="product-card' + (p.secret ? ' is-secret' : '') + '" data-product="' + esc(p.id) + '">' +
      '<div class="product-media" style="background:' + esc(p.color) + '">' +
        '<a class="media-link" href="' + url('product/' + p.slug) + '" aria-label="' + esc(p.title) + '"><img src="' + asset(p.img) + '" alt="' + esc(p.title) + '" loading="lazy"></a>' +
        (p.badge ? '<span class="badge ' + badgeClass(p.badge) + '">' + esc(p.badge) + '</span>' : '') +
        '<button class="fav-btn' + (fav ? ' is-active' : '') + '" type="button" data-action="fav" data-id="' + esc(p.id) + '" aria-label="Добавить в избранное" aria-pressed="' + (fav ? 'true' : 'false') + '">' + icon('heart') + '</button>' +
      '</div>' +
      '<div class="product-info">' +
        '<div class="product-cat">' + esc(p.category) + '</div>' +
        '<a class="product-title" href="' + url('product/' + p.slug) + '">' + esc(p.title) + '</a>' +
        (p.secret
          ? '<div class="secret-note">' + esc(p.short) + '</div>'
          : '<div class="product-rating"><span class="stars">' + stars(p.rating) + '</span><b>' + String(p.rating).replace('.', ',') + '</b><span class="reviews-count">(' + p.reviews + ')</span></div>') +
        '<div class="product-bottom">' +
          '<div class="prices"><span class="price-now">' + fmtPrice(p.price) + '</span>' + (p.oldPrice ? '<s class="price-old">' + fmtPrice(p.oldPrice) + '</s>' : '') + '</div>' +
          '<button class="add-btn" type="button" data-action="add-cart" data-id="' + esc(p.id) + '" aria-label="Добавить в корзину">' + icon('bag') + '<span>В корзину</span></button>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  // ===== Главная =====
  function renderHome() {
    const hitIds = ['p1', 'p4', 'p5', 'p6', 'p8', 'p3', 'p7', 'p2'];
    const hits = hitIds.map(findProduct).filter(Boolean);
    const catMeta = {
      'Электроника': { img: 'img/speaker.svg', color: '#e4eef2', text: 'Гаджеты и звук для каждого дня' },
      'Дом': { img: 'img/lamp.svg', color: '#fbf0d9', text: 'Уютные мелочи и мягкий свет' },
      'Кухня': { img: 'img/kettle.svg', color: '#e8eef4', text: 'Посуда и чайные ритуалы' },
      'Аксессуары': { img: 'img/backpack.svg', color: '#e6e9f0', text: 'Рюкзаки, ежедневники, термокружки' },
    };
    const body = '' +
      '<section class="hero"><div class="container hero-inner">' +
        '<div class="hero-copy">' +
          '<span class="eyebrow eyebrow-pill">' + icon('sparkle') + ' Новая коллекция · зима 2026</span>' +
          '<h1>Красивые вещи для <em>дома</em> и цифровой жизни</h1>' +
          '<p class="hero-lead">Продуманные товары, которые радуют каждый день: от наушников и ламп до керамики и уютных пледов. Быстрая доставка и честные отзывы.</p>' +
          '<div class="hero-actions">' +
            '<a class="btn btn-primary btn-lg" href="' + url('catalog') + '">В каталог ' + icon('arrow') + '</a>' +
            '<a class="btn btn-soft btn-lg" href="#hits">Хиты недели</a>' +
          '</div>' +
          '<div class="hero-proof">' +
            '<div class="avatar-stack"><span>АК</span><span>МС</span><span>ДП</span><span>+2k</span></div>' +
            '<div><b>4,9 из 5</b><span>оценка покупателей</span></div>' +
            '<i class="hero-sep"></i>' +
            '<div><b>12 400+</b><span>заказов доставлено</span></div>' +
          '</div>' +
        '</div>' +
        '<div class="hero-art" aria-hidden="true">' +
          '<div class="hero-blob"></div>' +
          '<div class="hero-card hc-main"><span class="hc-tag">Хит продаж</span><img src="' + asset('img/headphones.svg') + '" alt=""><div class="hc-info"><b>AirBeat Pro</b><span>' + fmtPrice(7990) + '</span></div></div>' +
          '<div class="hero-card hc-small hc-top"><img src="' + asset('img/speaker.svg') + '" alt=""></div>' +
          '<div class="hero-card hc-small hc-bottom"><img src="' + asset('img/lamp.svg') + '" alt=""></div>' +
          '<div class="hero-float hero-float-1">' + icon('truck') + ' Доставка 1–3 дня</div>' +
          '<div class="hero-float hero-float-2">' + icon('star') + ' <b>4,9</b><span>· 2 800 отзывов</span></div>' +
        '</div>' +
      '</div></section>' +

      '<section class="benefits"><div class="container benefits-grid">' +
        '<div class="benefit">' + icon('truck') + '<div><b>Быстрая доставка</b><span>Курьером за 1–3 дня</span></div></div>' +
        '<div class="benefit">' + icon('card') + '<div><b>Удобная оплата</b><span>Картой, СБП или при получении</span></div></div>' +
        '<div class="benefit">' + icon('refresh') + '<div><b>30 дней на возврат</b><span>Без лишних вопросов</span></div></div>' +
        '<div class="benefit">' + icon('chat') + '<div><b>Поддержка 24/7</b><span>Ответим в чате за минуту</span></div></div>' +
      '</div></section>' +

      '<section class="section"><div class="container">' +
        '<div class="section-head"><div><span class="eyebrow">Подборки</span><h2>Покупайте по категориям</h2></div><a class="link-more" href="' + url('catalog') + '">Весь каталог ' + icon('arrow') + '</a></div>' +
        '<div class="category-grid">' +
          CATEGORIES.map((c) => {
            const m = catMeta[c];
            return '<a class="category-card" href="' + url('catalog?cat=' + encodeURIComponent(c)) + '" style="background:' + m.color + '">' +
              '<div class="category-copy"><span class="category-count">' + categoryCount(c) + ' ' + plural(categoryCount(c), 'товар', 'товара', 'товаров') + '</span><h3>' + esc(c) + '</h3><p>' + esc(m.text) + '</p><span class="category-link">Смотреть ' + icon('arrow') + '</span></div>' +
              '<div class="category-art"><img src="' + asset(m.img) + '" alt="" loading="lazy"></div>' +
            '</a>';
          }).join('') +
        '</div>' +
      '</div></section>' +

      '<section class="section" id="hits"><div class="container">' +
        '<div class="section-head"><div><span class="eyebrow">Выбор покупателей</span><h2>Хиты недели</h2></div><a class="link-more" href="' + url('catalog') + '">Смотреть все ' + icon('arrow') + '</a></div>' +
        '<div class="product-grid cols-4">' + hits.map(productCard).join('') + '</div>' +
      '</div></section>' +

      '<section class="section promo-section"><div class="container promo-grid">' +
        '<div class="promo-banner">' +
          '<div class="promo-copy"><span class="eyebrow light">Только для новых покупателей</span><h2>−10% на первый заказ</h2><p>Выбирайте всё, что нужно для дома, и получите скидку по промокоду при первом заказе.</p>' +
            '<div class="promo-row"><span class="coupon">POLKA10</span><button class="btn btn-light btn-sm" type="button" data-action="copy" data-copy="POLKA10">' + icon('copy') + ' Скопировать</button></div>' +
          '</div>' +
          '<div class="promo-art" aria-hidden="true"><span>−10%</span></div>' +
        '</div>' +
        '<div class="promo-mystery">' +
          '<span class="eyebrow">Промокод месяца</span>' +
          '<h3>Секретный код для своих</h3>' +
          '<p>Действует до 31 декабря на все товары раздела «Дом». Успейте воспользоваться.</p>' +
          '<button class="mystery-code" type="button" data-action="copy" data-copy="' + PROMO_B64 + '" title="Скопировать код">' + PROMO_B64 + '</button>' +
          '<span class="mystery-note">' + icon('gift') + ' Нажмите, чтобы скопировать</span>' +
        '</div>' +
      '</div></section>' +

      '<section class="newsletter"><div class="container newsletter-inner">' +
        '<div><span class="eyebrow light">Рассылка</span><h2>Новинки — первыми</h2><p>Раз в неделю присылаем подборку интересных вещей и закрытые скидки. Без спама.</p></div>' +
        '<form class="newsletter-form" data-form="newsletter"><input type="email" name="email" placeholder="Ваш e-mail" aria-label="Ваш e-mail" required><button class="btn btn-light" type="submit">Подписаться</button></form>' +
      '</div></section>';
    setPage('Маркетплейс для дома и жизни', body);
  }

  // ===== Каталог =====
  function catalogUrl(params) {
    const sp = new URLSearchParams();
    Object.keys(params || {}).forEach((key) => {
      const v = params[key];
      if (v) sp.set(key, v);
    });
    const qs = sp.toString();
    return 'catalog' + (qs ? '?' + qs : '');
  }

  function renderCatalog(query) {
    const catRaw = query.get('cat') || '';
    const cat = CATEGORIES.indexOf(catRaw) !== -1 ? catRaw : '';
    const filter = query.get('filter') || '';
    const sort = query.get('sort') || 'popular';
    let list = PUBLIC_PRODUCTS.slice();
    if (cat) list = list.filter((p) => p.category === cat);
    if (filter === 'new') list = list.filter((p) => p.isNew);
    if (filter === 'sale') list = list.filter((p) => !!p.oldPrice);
    const sorters = {
      popular: (a, b) => b.popularity - a.popularity,
      'price-asc': (a, b) => a.price - b.price,
      'price-desc': (a, b) => b.price - a.price,
      rating: (a, b) => b.rating - a.rating,
      new: (a, b) => (Number(b.isNew) - Number(a.isNew)) || (b.popularity - a.popularity),
    };
    list.sort(sorters[sort] || sorters.popular);
    const title = filter === 'new' ? 'Новинки' : filter === 'sale' ? 'Скидки и акции' : (cat || 'Каталог товаров');
    const subtitle = filter === 'new'
      ? 'Свежие поступления, которые только появились на полках.'
      : filter === 'sale'
        ? 'Товары с приятной скидкой — пока предложение действует.'
        : cat
          ? 'Товары раздела «' + cat + '» — с доставкой по всей России.'
          : 'Всё самое нужное для дома, кухни и цифровой жизни в одном месте.';
    const keepSort = sort !== 'popular' ? sort : '';
    const body = '' +
      '<div class="container catalog-page">' +
        '<nav class="breadcrumbs" aria-label="Хлебные крошки"><a href="' + url('') + '">Главная</a>' + icon('chevron') + '<span>' + esc(title) + '</span></nav>' +
        '<div class="page-head catalog-title-row">' +
          '<div><span class="eyebrow">Витрина</span><h1>' + esc(title) + '</h1><p>' + esc(subtitle) + '</p></div>' +
        '</div>' +
        '<div class="catalog-layout">' +
          '<aside class="catalog-side">' +
            '<div class="filter-card"><h3>Категории</h3><nav class="filter-list">' +
              '<a class="' + (!cat ? 'is-active' : '') + '" href="' + url(catalogUrl({ cat: '', filter: filter, sort: keepSort })) + '">Все товары<span>' + PUBLIC_PRODUCTS.length + '</span></a>' +
              CATEGORIES.map((c) => '<a class="' + (cat === c ? 'is-active' : '') + '" href="' + url(catalogUrl({ cat: c, filter: filter, sort: keepSort })) + '">' + esc(c) + '<span>' + categoryCount(c) + '</span></a>').join('') +
            '</nav></div>' +
            '<div class="filter-card filter-help"><span class="filter-help-ico">' + icon('chat') + '</span><b>Нужна помощь с выбором?</b><p>Подскажем по характеристикам и поможем собрать заказ.</p><a href="mailto:hello@polka.ru">hello@polka.ru</a></div>' +
          '</aside>' +
          '<div class="catalog-main">' +
            '<div class="catalog-toolbar">' +
              '<span class="found-count">' + list.length + ' ' + plural(list.length, 'товар', 'товара', 'товаров') + '</span>' +
              '<label class="sort-select"><span>Сортировка:</span><select data-action="sort" aria-label="Сортировка товаров">' +
                '<option value="popular"' + (sort === 'popular' ? ' selected' : '') + '>По популярности</option>' +
                '<option value="price-asc"' + (sort === 'price-asc' ? ' selected' : '') + '>Сначала дешевле</option>' +
                '<option value="price-desc"' + (sort === 'price-desc' ? ' selected' : '') + '>Сначала дороже</option>' +
                '<option value="rating"' + (sort === 'rating' ? ' selected' : '') + '>Высокий рейтинг</option>' +
                '<option value="new"' + (sort === 'new' ? ' selected' : '') + '>Сначала новинки</option>' +
              '</select></label>' +
            '</div>' +
            (list.length
              ? '<div class="product-grid cols-3">' + list.map(productCard).join('') + '</div>'
              : '<div class="empty-state"><div class="empty-art">' + icon('package') + '</div><h2>Ничего не нашлось</h2><p>В этой подборке пока нет товаров. Попробуйте выбрать другую категорию.</p><a class="btn btn-primary" href="' + url('catalog') + '">Сбросить фильтры</a></div>') +
          '</div>' +
        '</div>' +
      '</div>';
    setPage(title, body);
  }

  // ===== Отзывы =====
  function getProductReviews(productId) {
    const stored = readJSON(K.reviews, {});
    const own = stored && Array.isArray(stored[productId]) ? stored[productId] : [];
    const base = [
      { id: 'seed1', author: 'Анна К.', rating: 5, date: '2026-12-11T12:00:00', text: 'Отличная покупка! Всё как на фото, доставка быстрая.' },
      { id: 'seed2', author: 'Дмитрий П.', rating: 4, date: '2026-12-04T16:30:00', text: 'Качеством доволен, упаковка надёжная. Рекомендую.' },
    ];
    return base.concat(own);
  }

  function mountReviews(product) {
    const list = document.getElementById('reviews-list');
    if (!list) return;
    const reviews = getProductReviews(product.id);
    // Уязвимость (задание 10): имя автора и текст отзыва вставляются без экранирования.
    lastXssSink = 'stored';
    list.innerHTML = reviews.map((r) => {
      const rating = clamp(parseInt(r.rating, 10) || 5, 1, 5);
      const date = r.date ? fmtDate(r.date) : '';
      return '<article class="review-card">' +
        '<div class="review-head">' +
          '<div class="review-avatar">' + (String(r.author || 'Г').trim().charAt(0).toUpperCase() || 'Г') + '</div>' +
          '<div class="review-author"><b>' + (r.author || 'Гость') + '</b><span>' + date + '</span></div>' +
          '<div class="review-stars stars">' + stars(rating) + '</div>' +
        '</div>' +
        '<p class="review-text">' + (r.text || '') + '</p>' +
      '</article>';
    }).join('');
    runScripts(list);
  }

  // ===== Страница товара =====
  function renderProduct(slug) {
    const p = findProductBySlug(slug);
    if (!p) { renderNotFound(); return; }
    const reviews = getProductReviews(p.id);
    const related = PUBLIC_PRODUCTS.filter((x) => x.id !== p.id && !x.secret && x.category === p.category).slice(0, 4);
    const discount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
    const body = '' +
      '<div class="container product-page">' +
        '<nav class="breadcrumbs" aria-label="Хлебные крошки">' +
          '<a href="' + url('') + '">Главная</a>' + icon('chevron') +
          '<a href="' + url('catalog') + '">Каталог</a>' + icon('chevron') +
          '<a href="' + url('catalog?cat=' + encodeURIComponent(p.category)) + '">' + esc(p.category) + '</a>' + icon('chevron') +
          '<span>' + esc(p.title) + '</span>' +
        '</nav>' +
        (p.secret ? '<div class="draft-banner">' + icon('alert') + '<div><b>Черновик карточки товара</b><span>Эта позиция скрыта из каталога и не должна быть доступна покупателям.</span></div></div>' : '') +
        '<div class="product-layout">' +
          '<div class="product-gallery">' +
            '<div class="gallery-main" id="gallery-main" style="background:' + esc(p.color) + '">' +
              (p.badge ? '<span class="badge ' + badgeClass(p.badge) + '">' + esc(p.badge) + '</span>' : '') +
              '<img src="' + asset(p.img) + '" alt="' + esc(p.title) + '">' +
            '</div>' +
            '<div class="gallery-thumbs">' +
              '<button class="gallery-thumb is-active" type="button" style="background:' + esc(p.color) + '" data-action="gallery-tint" data-tint="' + esc(p.color) + '" aria-label="Основной вид"><img src="' + asset(p.img) + '" alt=""></button>' +
              '<button class="gallery-thumb" type="button" style="background:#f6f2ea" data-action="gallery-tint" data-tint="#f6f2ea" aria-label="Светлый фон"><img src="' + asset(p.img) + '" alt=""></button>' +
              '<button class="gallery-thumb" type="button" style="background:#e8efe7" data-action="gallery-tint" data-tint="#e8efe7" aria-label="Зелёный фон"><img src="' + asset(p.img) + '" alt=""></button>' +
              '<div class="gallery-note">' + icon('refresh') + '<span>30 дней на возврат</span></div>' +
            '</div>' +
          '</div>' +
          '<div class="product-details">' +
            '<div class="product-details-top"><span class="eyebrow">' + esc(p.category) + '</span>' + (p.secret ? '<span class="status-pill status-new">Черновик · не опубликован</span>' : '') + '</div>' +
            '<h1>' + esc(p.title) + '</h1>' +
            '<div class="product-rating-row"><span class="stars">' + stars(p.rating) + '</span><b>' + String(p.rating).replace('.', ',') + '</b><a href="#reviews">' + p.reviews + ' ' + plural(p.reviews, 'отзыв', 'отзыва', 'отзывов') + '</a></div>' +
            '<p class="product-short">' + esc(p.short) + '</p>' +
            '<div class="product-price-box">' +
              '<div class="product-price-line"><span class="price-big">' + fmtPrice(p.price) + '</span>' + (p.oldPrice ? '<s class="price-old-big">' + fmtPrice(p.oldPrice) + '</s><span class="discount-pill">−' + discount + '%</span>' : '') + '</div>' +
              '<span class="price-note">' + icon('card') + ' Картой, СБП или при получении</span>' +
            '</div>' +
            '<ul class="feature-list">' + p.features.map((f) => '<li>' + icon('check') + '<span>' + esc(f) + '</span></li>').join('') + '</ul>' +
            '<div class="product-buy">' +
              '<div class="qty-stepper">' +
                '<button type="button" data-action="qty-step" data-target="product-qty" data-step="-1" aria-label="Уменьшить количество">' + icon('minus') + '</button>' +
                '<input id="product-qty" type="number" min="1" max="99" value="1" inputmode="numeric" aria-label="Количество">' +
                '<button type="button" data-action="qty-step" data-target="product-qty" data-step="1" aria-label="Увеличить количество">' + icon('plus') + '</button>' +
              '</div>' +
              '<button class="btn btn-primary btn-lg buy-add" type="button" data-action="add-cart" data-id="' + esc(p.id) + '">' + icon('bag') + ' В корзину</button>' +
              '<button class="btn btn-dark btn-lg buy-now" type="button" data-action="buy-now" data-id="' + esc(p.id) + '">Купить сразу</button>' +
            '</div>' +
            '<div class="delivery-row">' +
              '<div class="delivery-item">' + icon('truck') + '<div><b>Доставка 1–3 дня</b><span>Курьером, в пункт выдачи или самовывоз</span></div></div>' +
              '<div class="delivery-item">' + icon('shield') + '<div><b>Гарантия качества</b><span>Проверяем каждый товар перед отправкой</span></div></div>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="product-info-grid">' +
          '<section class="info-card"><span class="eyebrow">Подробности</span><h2>Описание</h2><p>' + esc(p.description) + '</p></section>' +
          '<section class="info-card"><span class="eyebrow">Параметры</span><h2>Характеристики</h2><dl class="spec-list">' +
            Object.keys(p.specs).map((k) => '<div><dt>' + esc(k) + '</dt><dd>' + esc(p.specs[k]) + '</dd></div>').join('') +
          '</dl></section>' +
        '</div>' +

        '<section class="reviews-section" id="reviews">' +
          '<div class="reviews-head">' +
            '<div><span class="eyebrow">Мнения покупателей</span><h2>Отзывы <span class="reviews-total">(' + reviews.length + ')</span></h2></div>' +
            '<div class="reviews-score"><b>' + String(p.rating).replace('.', ',') + '</b><span class="stars">' + stars(p.rating) + '</span><small>средняя оценка</small></div>' +
          '</div>' +
          '<div class="reviews-layout">' +
            '<div class="reviews-list" id="reviews-list"></div>' +
            '<form class="review-form" data-form="review" data-product="' + esc(p.id) + '">' +
              '<h3>Оставить отзыв</h3>' +
              '<div class="form-row">' +
                '<label>Ваше имя<input name="author" type="text" placeholder="Например, Анна" required maxlength="80" autocomplete="off"></label>' +
                '<label>Оценка<select name="rating"><option value="5">5 — отлично</option><option value="4">4 — хорошо</option><option value="3">3 — нормально</option><option value="2">2 — так себе</option><option value="1">1 — плохо</option></select></label>' +
              '</div>' +
              '<label>Текст отзыва<textarea name="text" rows="4" placeholder="Расскажите, как вам товар…" required maxlength="600"></textarea></label>' +
              '<button class="btn btn-dark" type="submit">Опубликовать отзыв</button>' +
              '<p class="form-note">Отзыв появится на странице сразу после отправки.</p>' +
            '</form>' +
          '</div>' +
        '</section>' +

        (related.length
          ? '<section class="section related-section"><div class="section-head"><div><span class="eyebrow">Ещё из категории</span><h2>Вам может понравиться</h2></div><a class="link-more" href="' + url('catalog?cat=' + encodeURIComponent(p.category)) + '">Смотреть все ' + icon('arrow') + '</a></div><div class="product-grid cols-4">' + related.map(productCard).join('') + '</div></section>'
          : '') +
      '</div>';
    setPage(p.title, body, { after: () => mountReviews(p) });
  }

  // ===== Корзина =====
  function emptyCartHtml() {
    return '<div class="container page-narrow"><div class="empty-state">' +
      '<div class="empty-art">' + icon('bag') + '</div>' +
      '<span class="eyebrow">Пока пусто</span><h1>В корзине нет товаров</h1>' +
      '<p>Загляните в каталог — там много интересного для дома и не только.</p>' +
      '<a class="btn btn-primary btn-lg" href="' + url('catalog') + '">Перейти в каталог ' + icon('arrow') + '</a>' +
    '</div></div>';
  }

  function renderCart() {
    const cart = getCart();
    if (!cart.length) { setPage('Корзина', emptyCartHtml()); return; }
    const subtotal = cartSubtotal(cart);
    const count = cartCount(cart);
    const itemsHtml = cart.map((item) => {
      const p = findProduct(item.id);
      if (!p) return '';
      const qty = itemQty(item), price = itemPrice(item);
      return '<article class="cart-item">' +
        '<a class="cart-thumb" href="' + url('product/' + p.slug) + '" style="background:' + esc(p.color) + '" aria-label="' + esc(p.title) + '"><img src="' + asset(p.img) + '" alt="' + esc(p.title) + '"></a>' +
        '<div class="cart-item-info">' +
          '<span class="cart-item-cat">' + esc(p.category) + '</span>' +
          '<a class="cart-item-title" href="' + url('product/' + p.slug) + '">' + esc(p.title) + '</a>' +
          '<span class="cart-item-price">' + fmtPrice(price) + ' / шт.</span>' +
          '<button class="cart-remove" type="button" data-action="cart-remove" data-id="' + esc(p.id) + '">' + icon('trash') + ' Удалить</button>' +
        '</div>' +
        '<div class="cart-item-controls">' +
          '<div class="qty-stepper qty-sm">' +
            '<button type="button" data-action="cart-dec" data-id="' + esc(p.id) + '" aria-label="Уменьшить количество">' + icon('minus') + '</button>' +
            '<span>' + qty + '</span>' +
            '<button type="button" data-action="cart-inc" data-id="' + esc(p.id) + '" aria-label="Увеличить количество">' + icon('plus') + '</button>' +
          '</div>' +
          '<b class="cart-line-total">' + fmtPrice(price * qty) + '</b>' +
        '</div>' +
      '</article>';
    }).join('');
    const body = '<div class="container cart-page">' +
      '<nav class="breadcrumbs" aria-label="Хлебные крошки"><a href="' + url('') + '">Главная</a>' + icon('chevron') + '<span>Корзина</span></nav>' +
      '<div class="page-head"><div><span class="eyebrow">Шаг 1 из 2</span><h1>Корзина</h1><p>' + count + ' ' + plural(count, 'товар', 'товара', 'товаров') + ' готовы отправиться к вам домой.</p></div></div>' +
      '<div class="cart-layout">' +
        '<div class="cart-items">' + itemsHtml + '</div>' +
        '<aside class="cart-side"><div class="summary-card">' +
          '<h2>Ваш заказ</h2>' +
          '<div class="summary-rows">' +
            '<div><span>Товары (' + count + ')</span><b>' + fmtPrice(subtotal) + '</b></div>' +
            '<div><span>Доставка</span><b>' + (subtotal >= 3000 ? 'Бесплатно' : 'от ' + fmtPrice(199)) + '</b></div>' +
          '</div>' +
          '<div class="summary-total"><span>Итого</span><b>' + fmtPrice(subtotal) + '</b></div>' +
          '<p class="summary-note">Стоимость доставки рассчитаем на шаге оформления. Бесплатно от 3 000 ₽.</p>' +
          '<a class="btn btn-primary btn-lg btn-block" href="' + url('checkout') + '">Перейти к оформлению ' + icon('arrow') + '</a>' +
          '<a class="btn btn-soft btn-block" href="' + url('catalog') + '">Продолжить покупки</a>' +
          '<div class="summary-trust">' + icon('lock') + '<span>Безопасная оплата и защита покупателя</span></div>' +
        '</div></aside>' +
      '</div>' +
    '</div>';
    setPage('Корзина', body);
  }

  function renderAuthGate(next, message) {
    const target = next || (current.path + (current.query.toString() ? '?' + current.query.toString() : ''));
    const body = '<div class="container page-narrow"><div class="gate-card">' +
      '<div class="gate-ico">' + icon('lock') + '</div>' +
      '<span class="eyebrow">Личный кабинет</span>' +
      '<h1>Войдите в аккаунт</h1>' +
      '<p>' + esc(message || 'Чтобы продолжить, войдите в свой аккаунт или зарегистрируйтесь. Это займёт меньше минуты.') + '</p>' +
      '<div class="gate-actions">' +
        '<a class="btn btn-primary btn-lg" href="' + url('login?next=' + encodeURIComponent(target)) + '">Войти</a>' +
        '<a class="btn btn-soft btn-lg" href="' + url('register?next=' + encodeURIComponent(target)) + '">Зарегистрироваться</a>' +
      '</div>' +
      '<span class="gate-note">' + icon('shield') + ' Ваши данные защищены</span>' +
    '</div></div>';
    setPage('Вход в аккаунт', body);
  }

  // ===== Оформление заказа =====
  function choiceCard(group, value, checked, ico, title, sub, note) {
    return '<label class="choice-card' + (checked ? ' is-selected' : '') + '">' +
      '<input type="radio" name="' + group + '" value="' + value + '"' + (checked ? ' checked' : '') + '>' +
      '<span class="choice-radio"></span>' +
      '<span class="choice-ico">' + ico + '</span>' +
      '<span class="choice-copy"><b>' + esc(title) + '</b><span>' + esc(sub) + '</span>' + (note ? '<small>' + esc(note) + '</small>' : '') + '</span>' +
    '</label>';
  }

  function renderCheckout() {
    const cart = getCart();
    if (!cart.length) { setPage('Оформление заказа', emptyCartHtml()); return; }
    const user = currentUser();
    if (!user) { renderAuthGate('checkout', 'Войдите или зарегистрируйтесь, чтобы оформить заказ. Товары в корзине сохранятся.'); return; }
    const subtotal = cartSubtotal(cart);
    const count = cartCount(cart);
    const lines = cart.map((item) => {
      const p = findProduct(item.id);
      if (!p) return '';
      const qty = itemQty(item);
      return '<div class="checkout-item">' +
        '<span class="checkout-thumb" style="background:' + esc(p.color) + '"><img src="' + asset(p.img) + '" alt=""></span>' +
        '<span class="checkout-item-name"><b>' + esc(p.title) + '</b><span>' + qty + ' × ' + fmtPrice(itemPrice(item)) + '</span></span>' +
        '<b>' + fmtPrice(itemPrice(item) * qty) + '</b>' +
      '</div>';
    }).join('');
    const initialDelivery = deliveryCost('courier', subtotal);
    const body = '<div class="container checkout-page">' +
      '<nav class="breadcrumbs" aria-label="Хлебные крошки"><a href="' + url('cart') + '">Корзина</a>' + icon('chevron') + '<span>Оформление заказа</span></nav>' +
      '<div class="page-head"><div><span class="eyebrow">Шаг 2 из 2</span><h1>Оформление заказа</h1><p>Проверьте данные и выберите удобный способ доставки и оплаты.</p></div></div>' +
      '<form class="checkout-layout" data-form="checkout" novalidate>' +
        '<div class="checkout-main">' +
          '<section class="form-card">' +
            '<div class="form-card-head"><span class="step-num">1</span><div><h2>Получатель</h2><p>Кому доставить заказ</p></div></div>' +
            '<div class="form-row">' +
              '<label>Имя и фамилия<input name="name" type="text" value="' + esc(user.name) + '" required autocomplete="name"></label>' +
              '<label>Телефон<input name="phone" type="tel" value="' + esc(user.phone || '') + '" placeholder="+7 900 000-00-00" required autocomplete="tel"></label>' +
            '</div>' +
            '<label>E-mail<input name="email" type="email" value="' + esc(user.email) + '" required autocomplete="email"></label>' +
          '</section>' +
          '<section class="form-card">' +
            '<div class="form-card-head"><span class="step-num">2</span><div><h2>Доставка</h2><p>Выберите способ и укажите адрес</p></div></div>' +
            '<div class="choice-grid">' +
              choiceCard('delivery', 'courier', true, icon('truck'), 'Курьером', '1–3 дня', 'Бесплатно от 3 000 ₽, иначе 349 ₽') +
              choiceCard('delivery', 'pvz', false, icon('pin'), 'Пункт выдачи', '2–4 дня', '199 ₽ за заказ') +
              choiceCard('delivery', 'pickup', false, icon('home'), 'Самовывоз', 'Сегодня', 'Бесплатно') +
            '</div>' +
            '<label>Адрес доставки<input name="address" type="text" value="' + esc(user.address || '') + '" placeholder="Город, улица, дом, квартира" required autocomplete="street-address"></label>' +
          '</section>' +
          '<section class="form-card">' +
            '<div class="form-card-head"><span class="step-num">3</span><div><h2>Оплата</h2><p>Все платежи защищены</p></div></div>' +
            '<div class="choice-grid">' +
              choiceCard('payment', 'card', true, icon('card'), 'Картой онлайн', 'Visa, Mastercard, МИР', '') +
              choiceCard('payment', 'sbp', false, icon('percent'), 'СБП', 'По QR-коду', '') +
              choiceCard('payment', 'cash', false, icon('bag'), 'При получении', 'Картой или наличными', '') +
            '</div>' +
          '</section>' +
        '</div>' +
        '<aside class="checkout-side"><div class="summary-card checkout-summary">' +
          '<h2>Ваш заказ <span>' + count + ' ' + plural(count, 'товар', 'товара', 'товаров') + '</span></h2>' +
          '<div class="checkout-items">' + lines + '</div>' +
          '<div class="summary-rows">' +
            '<div><span>Товары</span><b>' + fmtPrice(subtotal) + '</b></div>' +
            '<div><span>Доставка</span><b id="sum-delivery">' + (initialDelivery === 0 ? 'Бесплатно' : fmtPrice(initialDelivery)) + '</b></div>' +
          '</div>' +
          '<div class="summary-total"><span>Итого</span><b id="sum-total">' + fmtPrice(subtotal + initialDelivery) + '</b></div>' +
          '<button class="btn btn-primary btn-lg btn-block" type="submit">Подтвердить заказ ' + icon('arrow') + '</button>' +
          '<p class="summary-note">' + icon('lock') + ' Нажимая кнопку, вы соглашаетесь с условиями продажи и политикой возврата.</p>' +
        '</div></aside>' +
      '</form>' +
    '</div>';
    setPage('Оформление заказа', body);
  }

  function updateCheckoutSummary() {
    document.querySelectorAll('.choice-card').forEach((card) => {
      const input = card.querySelector('input[type="radio"]');
      if (input) card.classList.toggle('is-selected', input.checked);
    });
    const checked = document.querySelector('input[name="delivery"]:checked');
    const method = checked ? checked.value : 'courier';
    const subtotal = cartSubtotal(getCart());
    const cost = deliveryCost(method, subtotal);
    const d = document.getElementById('sum-delivery');
    if (d) d.textContent = cost === 0 ? 'Бесплатно' : fmtPrice(cost);
    const t = document.getElementById('sum-total');
    if (t) t.textContent = fmtPrice(subtotal + cost);
  }

  function placeOrder(data) {
    const user = currentUser();
    if (!user) return null;
    const rawCart = getCart();
    if (!rawCart.length) return null;
    const items = rawCart.map((i) => {
      const p = findProduct(i.id);
      if (!p) return null;
      return { id: p.id, title: p.title, img: p.img, color: p.color, qty: itemQty(i), price: itemPrice(i) };
    }).filter(Boolean);
    if (!items.length) return null;
    const itemsTotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
    const delivery = ['courier', 'pickup', 'pvz'].indexOf(data.delivery) !== -1 ? data.delivery : 'courier';
    const payment = ['card', 'sbp', 'cash'].indexOf(data.payment) !== -1 ? data.payment : 'card';
    const dCost = deliveryCost(delivery, itemsTotal);
    const order = {
      id: nextOrderId(),
      userId: user.id,
      customer: {
        name: String(data.name || user.name).trim(),
        phone: String(data.phone || '').trim(),
        email: String(data.email || user.email).trim(),
      },
      items: items,
      itemsTotal: itemsTotal,
      deliveryCost: dCost,
      total: itemsTotal + dCost,
      deliveryMethod: delivery,
      deliveryLabel: deliveryLabel(delivery),
      address: String(data.address || '').trim(),
      payment: payment,
      paymentLabel: paymentLabel(payment),
      status: 'Собирается',
      createdAt: new Date().toISOString(),
      note: '',
    };
    // Уязвимость (задание 7): доверяем цене из корзины и принимаем заказ с аномально низкой ценой.
    const isCheap = (it) => {
      const p = findProduct(it.id);
      return !!p && it.price < p.price * 0.1;
    };
    const cheap = items.find(isCheap);
    if (cheap) {
      order.priceTampered = true;
      order.note = 'Служебная пометка: цена позиции «' + cheap.title + '» (' + fmtPrice(cheap.price) + ') значительно ниже каталожной. Заказ оформлен по цене, переданной клиентом. Бонусный код: ' + flag(7);
    }
    saveOrder(order);
    saveCart([]);
    if (cheap) award(7);
    return order;
  }

  // ===== Личный кабинет =====
  function roleLabel(role) {
    return role === 'admin' ? 'Администратор' : 'Покупатель';
  }

  function renderAccountSidebar(user, active) {
    const ownCount = ordersForUser(user.id).length;
    const admin = user.role === 'admin';
    const nav = (key, href, ico, label, extra) => '<a class="account-nav-link' + (active === key ? ' is-active' : '') + '" href="' + url(href) + '">' + icon(ico) + '<span>' + label + '</span>' + (extra || '') + '</a>';
    return '<aside class="account-side">' +
      '<div class="account-user">' +
        '<div class="avatar avatar-lg">' + esc(initials(user.name)) + '</div>' +
        '<div class="account-user-copy"><b>' + esc(user.name) + '</b><span>' + esc(user.email) + '</span><span class="role-chip' + (admin ? ' is-admin' : '') + '">' + (admin ? icon('shield') : '') + roleLabel(user.role) + '</span></div>' +
      '</div>' +
      '<nav class="account-nav" aria-label="Навигация личного кабинета">' +
        nav('profile', 'account', 'user', 'Профиль') +
        nav('orders', 'account/orders', 'package', 'Мои заказы', '<span class="nav-count">' + ownCount + '</span>') +
        nav('favorites', 'favorites', 'heart', 'Избранное') +
        (admin ? nav('admin', 'admin', 'shield', 'Админ-панель') : '') +
        nav('tasks', 'tasks', 'code', 'Практикум') +
      '</nav>' +
      '<button class="account-logout" type="button" data-action="logout">' + icon('logout') + ' Выйти из аккаунта</button>' +
    '</aside>';
  }

  function renderAccount(query) {
    const user = currentUser();
    if (!user) { renderAuthGate('account', 'Войдите в аккаунт, чтобы управлять профилем и смотреть заказы.'); return; }
    const saved = query.get('saved') === '1';
    const body = '<div class="container account-page">' +
      '<nav class="breadcrumbs" aria-label="Хлебные крошки"><a href="' + url('') + '">Главная</a>' + icon('chevron') + '<span>Личный кабинет</span></nav>' +
      '<div class="account-layout">' +
        renderAccountSidebar(user, 'profile') +
        '<section class="account-main">' +
          '<div class="page-head"><div><span class="eyebrow">Личный кабинет</span><h1>Здравствуйте, ' + esc(String(user.name).split(' ')[0]) + '!</h1><p>Здесь вы можете обновить контактные данные и адрес доставки.</p></div></div>' +
          '<form class="form-card profile-form" data-form="profile">' +
            '<input type="hidden" name="role" value="' + esc(user.role) + '">' +
            '<div class="form-card-head"><span class="step-num">' + icon('user') + '</span><div><h2>Личные данные</h2><p>Используем их для доставки и связи по заказу</p></div></div>' +
            (saved ? '<div class="inline-success">' + icon('check') + ' Профиль обновлён</div>' : '') +
            '<div class="form-row">' +
              '<label>Имя и фамилия<input name="name" type="text" value="' + esc(user.name) + '" required autocomplete="name"></label>' +
              '<label>E-mail<input name="email" type="email" value="' + esc(user.email) + '" required autocomplete="email"></label>' +
            '</div>' +
            '<div class="form-row">' +
              '<label>Телефон<input name="phone" type="tel" value="' + esc(user.phone || '') + '" placeholder="+7 900 000-00-00" autocomplete="tel"></label>' +
              '<label>Роль в системе<input type="text" value="' + esc(roleLabel(user.role)) + '" disabled></label>' +
            '</div>' +
            '<label>Адрес доставки<textarea name="address" rows="2" autocomplete="street-address">' + esc(user.address || '') + '</textarea></label>' +
            '<div class="form-actions"><button class="btn btn-primary btn-lg" type="submit">Сохранить изменения</button></div>' +
          '</form>' +
          '<div class="profile-tips">' +
            '<div class="tip-card">' + icon('package') + '<div><b>Мои заказы</b><span>История покупок и статусы доставки</span><a href="' + url('account/orders') + '">Перейти ' + icon('arrow') + '</a></div></div>' +
            '<div class="tip-card">' + icon('shield') + '<div><b>Безопасность</b><span>Никому не передавайте пароль и код из письма</span></div></div>' +
          '</div>' +
        '</section>' +
      '</div>' +
    '</div>';
    setPage('Личный кабинет', body);
  }

  // ===== Мои заказы =====
  function renderOrders() {
    const user = currentUser();
    if (!user) { renderAuthGate('account/orders', 'Войдите в аккаунт, чтобы посмотреть историю заказов.'); return; }
    const orders = ordersForUser(user.id);
    const listHtml = orders.length
      ? orders.map((o) => {
          const n = o.items.reduce((s, i) => s + (parseInt(i.qty, 10) || 1), 0);
          const thumbs = o.items.slice(0, 4).map((i) => {
            const p = findProduct(i.id);
            const bg = i.color || (p && p.color) || '#f1ece5';
            const img = i.img || (p && p.img) || 'img/box.svg';
            return '<span class="order-thumb" style="background:' + esc(bg) + '"><img src="' + asset(img) + '" alt=""></span>';
          }).join('');
          return '<article class="order-row">' +
            '<div class="order-row-head"><div><b>Заказ №' + esc(o.id) + '</b><span>от ' + fmtDate(o.createdAt) + '</span></div><span class="status-pill ' + statusClass(o.status) + '">' + esc(o.status) + '</span></div>' +
            '<div class="order-row-body">' +
              '<div class="order-thumbs">' + thumbs + '</div>' +
              '<div class="order-row-info"><span>' + n + ' ' + plural(n, 'товар', 'товара', 'товаров') + '</span><b>' + fmtPrice(o.total) + '</b></div>' +
              '<a class="btn btn-soft btn-sm" href="' + url('account/orders/' + o.id) + '">Подробнее ' + icon('arrow') + '</a>' +
            '</div>' +
          '</article>';
        }).join('')
      : '<div class="empty-state empty-state-inline"><div class="empty-art">' + icon('package') + '</div><h2>Здесь пока пусто</h2><p>Когда вы оформите первый заказ, он появится в этом списке.</p><a class="btn btn-primary" href="' + url('catalog') + '">Перейти в каталог</a></div>';
    const body = '<div class="container account-page">' +
      '<nav class="breadcrumbs" aria-label="Хлебные крошки"><a href="' + url('') + '">Главная</a>' + icon('chevron') + '<a href="' + url('account') + '">Личный кабинет</a>' + icon('chevron') + '<span>Мои заказы</span></nav>' +
      '<div class="account-layout">' +
        renderAccountSidebar(user, 'orders') +
        '<section class="account-main">' +
          '<div class="page-head"><div><span class="eyebrow">История покупок</span><h1>Мои заказы</h1><p>' + (orders.length ? 'Всего заказов: ' + orders.length + '. Следите за статусом доставки.' : 'Ваши заказы будут появляться здесь.') + '</p></div></div>' +
          '<div class="orders-list">' + listHtml + '</div>' +
        '</section>' +
      '</div>' +
    '</div>';
    setPage('Мои заказы', body);
  }

  // ===== Детали заказа (уязвимость IDOR — задание 8) =====
  function renderOrderDetail(id, query) {
    const user = currentUser();
    if (!user) { renderAuthGate('account/orders/' + encodeURIComponent(String(id)), 'Войдите в аккаунт, чтобы открыть страницу заказа.'); return; }
    const order = findOrder(id);
    if (!order) {
      setPage('Заказ не найден', '<div class="container page-narrow"><div class="empty-state"><div class="empty-art">' + icon('alert') + '</div><h1>Заказ не найден</h1><p>Проверьте номер заказа или вернитесь в личный кабинет.</p><a class="btn btn-primary" href="' + url('account/orders') + '">К моим заказам</a></div></div>');
      return;
    }
    // Уязвимость (задание 8): проверяем только факт входа, но не владельца заказа.
    const isOwn = order.userId === user.id;
    if (order.id === '1002' && !isOwn) award(8);
    const success = query.get('success') === '1';
    const itemsHtml = order.items.map((i) => {
      const p = findProduct(i.id);
      const qty = parseInt(i.qty, 10) || 1;
      const price = Number(i.price) || 0;
      const bg = i.color || (p && p.color) || '#f1ece5';
      const img = i.img || (p && p.img) || 'img/box.svg';
      const slug = p ? p.slug : '';
      return '<div class="order-item">' +
        '<span class="order-item-thumb" style="background:' + esc(bg) + '"><img src="' + asset(img) + '" alt=""></span>' +
        '<div class="order-item-info">' +
          (slug ? '<a href="' + url('product/' + slug) + '">' + esc(i.title || (p && p.title) || 'Товар') + '</a>' : '<b>' + esc(i.title || 'Товар') + '</b>') +
          '<span>' + qty + ' × ' + fmtPrice(price) + '</span>' +
        '</div>' +
        '<b>' + fmtPrice(price * qty) + '</b>' +
      '</div>';
    }).join('');
    const customer = order.customer || {};
    const owner = getUsers().find((u) => u.id === order.userId);
    const dLabel = order.deliveryLabel || deliveryLabel(order.deliveryMethod);
    const pLabel = order.paymentLabel || paymentLabel(order.payment);
    const body = '<div class="container account-page">' +
      '<nav class="breadcrumbs" aria-label="Хлебные крошки"><a href="' + url('') + '">Главная</a>' + icon('chevron') + '<a href="' + url('account') + '">Личный кабинет</a>' + icon('chevron') + '<a href="' + url('account/orders') + '">Мои заказы</a>' + icon('chevron') + '<span>Заказ №' + esc(order.id) + '</span></nav>' +
      '<div class="account-layout">' +
        renderAccountSidebar(user, 'orders') +
        '<section class="account-main">' +
          (success ? '<div class="success-banner">' + icon('check') + '<div><b>Заказ успешно оформлен!</b><span>Мы уже собираем его на складе и скоро передадим в доставку.</span></div></div>' : '') +
          '<div class="order-head"><div><a class="back-link" href="' + url('account/orders') + '">← Мои заказы</a><h1>Заказ №' + esc(order.id) + '</h1><p>от ' + fmtDate(order.createdAt) + '</p></div><span class="status-pill ' + statusClass(order.status) + '">' + esc(order.status) + '</span></div>' +
          '<div class="order-detail-layout">' +
            '<div class="order-detail-main">' +
              '<div class="form-card order-card">' +
                '<div class="form-card-head"><span class="step-num">' + icon('package') + '</span><div><h2>Состав заказа</h2><p>' + order.items.length + ' ' + plural(order.items.length, 'позиция', 'позиции', 'позиций') + '</p></div></div>' +
                '<div class="order-items">' + itemsHtml + '</div>' +
              '</div>' +
              (order.note ? '<div class="manager-note">' + icon('note') + '<div><b>Комментарий менеджера</b><p>' + esc(order.note) + '</p></div></div>' : '') +
            '</div>' +
            '<aside class="order-detail-side">' +
              '<div class="summary-card">' +
                '<h2>Оплата</h2>' +
                '<div class="summary-rows">' +
                  '<div><span>Товары</span><b>' + fmtPrice(order.itemsTotal) + '</b></div>' +
                  '<div><span>Доставка</span><b>' + (Number(order.deliveryCost) ? fmtPrice(order.deliveryCost) : 'Бесплатно') + '</b></div>' +
                '</div>' +
                '<div class="summary-total"><span>Итого</span><b>' + fmtPrice(order.total) + '</b></div>' +
                '<p class="summary-note">' + icon('card') + ' ' + esc(pLabel) + '</p>' +
              '</div>' +
              '<div class="form-card order-info-card">' +
                '<h3>Доставка и получатель</h3>' +
                '<dl class="order-info">' +
                  '<div><dt>Получатель</dt><dd>' + esc(customer.name || (owner && owner.name) || '—') + '</dd></div>' +
                  '<div><dt>Телефон</dt><dd>' + esc(customer.phone || (owner && owner.phone) || '—') + '</dd></div>' +
                  '<div><dt>Способ доставки</dt><dd>' + esc(dLabel) + '</dd></div>' +
                  '<div><dt>Адрес</dt><dd>' + esc(order.address || '—') + '</dd></div>' +
                '</dl>' +
              '</div>' +
            '</aside>' +
          '</div>' +
        '</section>' +
      '</div>' +
    '</div>';
    setPage('Заказ №' + order.id, body);
  }

  // ===== Избранное =====
  function renderFavorites() {
    const favs = getFavorites().map(findProduct).filter(Boolean);
    const body = '<div class="container page-block">' +
      '<nav class="breadcrumbs" aria-label="Хлебные крошки"><a href="' + url('') + '">Главная</a>' + icon('chevron') + '<span>Избранное</span></nav>' +
      '<div class="page-head"><div><span class="eyebrow">Сохранённое</span><h1>Избранное</h1><p>' + (favs.length ? 'Вы сохранили ' + favs.length + ' ' + plural(favs.length, 'товар', 'товара', 'товаров') + '. Можно вернуться к ним в любой момент.' : 'Здесь появятся товары, которые вам понравились.') + '</p></div></div>' +
      (favs.length
        ? '<div class="product-grid cols-4">' + favs.map(productCard).join('') + '</div>'
        : '<div class="empty-state empty-state-inline"><div class="empty-art">' + icon('heart') + '</div><h2>В избранном пока пусто</h2><p>Нажимайте на сердечко в карточке товара, чтобы сохранить его здесь.</p><a class="btn btn-primary" href="' + url('catalog') + '">Перейти в каталог</a></div>') +
    '</div>';
    setPage('Избранное', body);
  }

  // ===== Админ-панель =====
  function renderForbidden() {
    const body = '<div class="container page-narrow"><div class="gate-card">' +
      '<div class="gate-ico gate-ico-warn">' + icon('shield') + '</div>' +
      '<span class="eyebrow">Ошибка 403</span>' +
      '<h1>Доступ запрещён</h1>' +
      '<p>Раздел доступен только администраторам магазина. Если вы считаете, что это ошибка, обратитесь в поддержку.</p>' +
      '<div class="gate-actions"><a class="btn btn-primary" href="' + url('account') + '">В личный кабинет</a><a class="btn btn-soft" href="' + url('') + '">На главную</a></div>' +
    '</div></div>';
    setPage('Доступ запрещён', body);
  }

  function renderAdmin() {
    const user = currentUser();
    if (!user) { renderAuthGate('admin', 'Войдите в аккаунт администратора, чтобы открыть панель управления.'); return; }
    if (user.role !== 'admin') { renderForbidden(); return; }
    award(6);
    const orders = allOrders().slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    const users = getUsers();
    const revenue = orders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);
    const rows = orders.slice(0, 7).map((o) => {
      const owner = users.find((u) => u.id === o.userId);
      const name = (owner && owner.name) || (o.customer && o.customer.name) || 'Гость';
      return '<tr>' +
        '<td><a class="admin-order-link" href="' + url('account/orders/' + o.id) + '">№' + esc(o.id) + '</a></td>' +
        '<td><span class="admin-customer"><span class="mini-avatar">' + esc(initials(name)) + '</span>' + esc(name) + '</span></td>' +
        '<td>' + fmtDate(o.createdAt) + '</td>' +
        '<td><b>' + fmtPrice(o.total) + '</b></td>' +
        '<td><span class="status-pill ' + statusClass(o.status) + '">' + esc(o.status) + '</span></td>' +
        '<td><a class="table-link" href="' + url('account/orders/' + o.id) + '">Открыть</a></td>' +
      '</tr>';
    }).join('');
    const stockRows = PUBLIC_PRODUCTS.slice().sort((a, b) => b.popularity - a.popularity).slice(0, 5).map((p) => {
      const stock = 8 + (p.popularity % 24);
      return '<div class="stock-row">' +
        '<span class="stock-thumb" style="background:' + esc(p.color) + '"><img src="' + asset(p.img) + '" alt=""></span>' +
        '<span class="stock-name"><b>' + esc(p.title) + '</b><span>' + esc(p.category) + '</span></span>' +
        '<span class="stock-bar"><i style="width:' + Math.min(100, stock * 3) + '%"></i></span>' +
        '<b class="stock-qty">' + stock + ' шт.</b>' +
      '</div>';
    }).join('');
    const body = '<div class="container account-page">' +
      '<nav class="breadcrumbs" aria-label="Хлебные крошки"><a href="' + url('') + '">Главная</a>' + icon('chevron') + '<a href="' + url('account') + '">Личный кабинет</a>' + icon('chevron') + '<span>Админ-панель</span></nav>' +
      '<div class="account-layout">' +
        renderAccountSidebar(user, 'admin') +
        '<section class="account-main admin-main">' +
          '<div class="page-head"><div><span class="eyebrow">Управление магазином</span><h1>Админ-панель</h1><p>Добро пожаловать, ' + esc(String(user.name).split(' ')[0]) + '. Ключевые показатели магазина на сегодня.</p></div><span class="role-chip is-admin">' + icon('shield') + ' Администратор</span></div>' +
          '<div class="metric-grid">' +
            '<div class="metric-card"><span class="metric-ico">' + icon('package') + '</span><span class="metric-label">Заказы</span><b>' + orders.length + '</b><small>за всё время</small></div>' +
            '<div class="metric-card"><span class="metric-ico metric-ico-green">' + icon('card') + '</span><span class="metric-label">Выручка</span><b>' + fmtPrice(revenue) + '</b><small>по всем заказам</small></div>' +
            '<div class="metric-card"><span class="metric-ico metric-ico-yellow">' + icon('user') + '</span><span class="metric-label">Покупатели</span><b>' + users.length + '</b><small>зарегистрировано</small></div>' +
            '<div class="metric-card"><span class="metric-ico metric-ico-blue">' + icon('bag') + '</span><span class="metric-label">Товары</span><b>' + PUBLIC_PRODUCTS.length + '</b><small>в каталоге</small></div>' +
          '</div>' +
          '<div class="admin-secret">' +
            '<div><span class="eyebrow light">Только для сотрудников</span><h3>Закрытая распродажа</h3><p>Служебный промокод для внутренних заказов. Не передавайте его покупателям.</p></div>' +
            '<button class="admin-secret-code" type="button" data-action="copy" data-copy="' + esc(flag(6)) + '" title="Скопировать код">' + esc(flag(6)) + icon('copy') + '</button>' +
          '</div>' +
          '<div class="form-card admin-table-card">' +
            '<div class="admin-card-head"><div><span class="eyebrow">Продажи</span><h2>Последние заказы</h2></div><span class="admin-count">' + orders.length + ' ' + plural(orders.length, 'заказ', 'заказа', 'заказов') + '</span></div>' +
            '<div class="table-wrap"><table class="admin-table"><thead><tr><th>Заказ</th><th>Покупатель</th><th>Дата</th><th>Сумма</th><th>Статус</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
          '</div>' +
          '<div class="form-card admin-stock-card">' +
            '<div class="admin-card-head"><div><span class="eyebrow">Склад</span><h2>Популярные товары</h2></div><a class="table-link" href="' + url('catalog') + '">Открыть каталог</a></div>' +
            '<div class="stock-list">' + stockRows + '</div>' +
          '</div>' +
        '</section>' +
      '</div>' +
    '</div>';
    setPage('Админ-панель', body);
  }

  // ===== Поиск (SQLi — задание 5, отражённый XSS — задание 9) =====
  function isSqli(q) {
    if (!q) return false;
    return /\bor\b\s+['"]?[a-z0-9_]+['"]?\s*=\s*['"]?[a-z0-9_]+['"]?/i.test(q) || /\bunion\s+(?:all\s+)?select\b/i.test(q);
  }

  function renderSearch(query) {
    const q = query.get('q') || '';
    const qTrim = q.trim();
    const injected = isSqli(q);
    const hasQuote = q.indexOf("'") !== -1 && !injected;
    let results = [];
    if (injected) {
      results = PRODUCTS.slice().sort((a, b) => Number(!!b.secret) - Number(!!a.secret) || b.popularity - a.popularity);
    } else if (qTrim) {
      const needle = qTrim.toLowerCase();
      results = PUBLIC_PRODUCTS.filter((p) => (p.title + ' ' + p.category + ' ' + p.short + ' ' + p.description).toLowerCase().indexOf(needle) !== -1);
    }
    let contentHtml = '';
    if (!qTrim) {
      contentHtml = '<div class="search-empty"><div class="empty-art">' + icon('search') + '</div><h2>Начните с запроса</h2><p>Например: «наушники», «лампа», «плед» или «кружка».</p>' +
        '<div class="search-chips">' + ['наушники', 'лампа', 'кружка', 'плед', 'рюкзак', 'чайник'].map((s) => '<a class="chip-link" href="' + url('search?q=' + encodeURIComponent(s)) + '">' + s + '</a>').join('') + '</div></div>';
    } else if (hasQuote) {
      contentHtml = '<div class="db-error"><b>' + icon('alert') + ' Ошибка базы данных</b><code>SQLSTATE[42000]: Syntax error or access violation: 1064 You have an error in your SQL syntax; check the manual that corresponds to your MySQL server version for the right syntax to use near \'' + esc(q.slice(0, 80)) + '\' at line 1</code></div>';
    } else if (results.length) {
      contentHtml = '<div class="search-results-head"><span>Найдено: <b>' + results.length + '</b> ' + plural(results.length, 'товар', 'товара', 'товаров') + '</span></div><div class="product-grid cols-4">' + results.map(productCard).join('') + '</div>';
    } else {
      contentHtml = '<div class="empty-state empty-state-inline"><div class="empty-art">' + icon('search') + '</div><h2>Ничего не найдено</h2><p>Попробуйте изменить запрос или посмотреть весь каталог.</p><div class="notfound-actions"><a class="btn btn-primary" href="' + url('catalog') + '">В каталог</a><a class="btn btn-soft" href="' + url('search') + '">Новый поиск</a></div></div>';
    }
    const body = '<div class="container page-block search-page">' +
      '<nav class="breadcrumbs" aria-label="Хлебные крошки"><a href="' + url('') + '">Главная</a>' + icon('chevron') + '<span>Поиск</span></nav>' +
      '<div class="search-head"><span class="eyebrow">Поиск по каталогу</span><h1 class="search-title" id="search-title"></h1></div>' +
      '<form class="search-page-form" data-form="search" action="' + url('search') + '" method="get" role="search">' +
        '<input type="search" name="q" value="' + esc(q) + '" placeholder="Что вы ищете?" aria-label="Поисковый запрос" autocomplete="off">' +
        '<button class="btn btn-primary" type="submit">' + icon('search') + ' Найти</button>' +
      '</form>' +
      contentHtml +
    '</div>';
    setPage(qTrim ? 'Поиск: ' + qTrim : 'Поиск по каталогу', body, {
      after: () => {
        const titleEl = document.getElementById('search-title');
        if (!titleEl) return;
        if (q) {
          // Уязвимость (задание 9): запрос пользователя вставляется в заголовок без экранирования.
          lastXssSink = 'reflected';
          titleEl.innerHTML = 'Результаты поиска: ' + q;
          runScripts(titleEl);
        } else {
          titleEl.textContent = 'Что вы ищете?';
        }
      },
    });
  }

  // ===== Практикум: список заданий и отправка флагов =====
  function renderTasks(query) {
    const done = TASKS.filter((t) => solved.has(t.id)).length;
    const percent = Math.round((done / TASKS.length) * 100);
    const cards = TASKS.map((t) => {
      const isDone = solved.has(t.id);
      const levelClass = t.level === 'Легко' ? 'level-easy' : t.level === 'Средне' ? 'level-mid' : 'level-hard';
      return '<article class="task-card' + (isDone ? ' is-done' : '') + '" id="task-' + t.id + '">' +
        '<div class="task-top">' +
          '<span class="task-num">' + String(t.id).padStart(2, '0') + '</span>' +
          '<div class="task-title-wrap">' +
            '<div class="task-chips"><span class="chip">' + esc(t.category) + '</span><span class="chip chip-level ' + levelClass + '">' + esc(t.level) + '</span></div>' +
            '<h3>' + esc(t.title) + (isDone ? '<span class="task-done-mark">' + icon('check') + ' решено</span>' : '') + '</h3>' +
          '</div>' +
        '</div>' +
        '<p class="task-desc">' + esc(t.desc) + '</p>' +
        '<details class="task-hint"><summary>' + icon('sparkle') + ' Подсказка</summary><p>' + esc(t.hint) + '</p></details>' +
        (isDone
          ? '<div class="task-solved">' + icon('check') + ' Флаг принят — задание засчитано</div>'
          : '<form class="flag-form" data-form="submit-flag" data-task="' + t.id + '" autocomplete="off" novalidate>' +
              '<input type="text" name="flag" placeholder="FLAG{...}" aria-label="Флаг для задания ' + t.id + '" spellcheck="false" autocomplete="off" autocapitalize="off">' +
              '<button class="btn btn-dark" type="submit">Проверить</button>' +
              '<span class="flag-error" aria-live="polite"></span>' +
            '</form>') +
      '</article>';
    }).join('');
    const resetNotice = query.get('reset') === '1' ? '<div class="inline-success task-reset-note">' + icon('refresh') + ' Прогресс сброшен. Все задания можно пройти заново.</div>' : '';
    const body = '<div class="container tasks-page">' +
      '<nav class="breadcrumbs" aria-label="Хлебные крошки"><a href="' + url('') + '">Главная</a>' + icon('chevron') + '<span>Практикум по безопасности</span></nav>' +
      '<section class="tasks-hero">' +
        '<div class="tasks-hero-copy">' +
          '<span class="eyebrow light">' + icon('shield') + ' Учебный практикум</span>' +
          '<h1>15 заданий по веб-безопасности</h1>' +
          '<p>Перед вами обычный интернет-магазин «Полка» — только с намеренными уязвимостями. Исследуйте витрину, личный кабинет, корзину и исходный код, находите флаги и вводите их здесь.</p>' +
          '<div class="tasks-hero-tags"><span>' + icon('code') + ' Исходный код</span><span>' + icon('lock') + ' Доступы</span><span>' + icon('bag') + ' Бизнес-логика</span><span>' + icon('alert') + ' XSS</span></div>' +
        '</div>' +
        '<div class="tasks-progress-card">' +
          '<div class="progress-ring" style="--p:' + percent + '"><div><b>' + done + '</b><span>из ' + TASKS.length + '</span></div></div>' +
          '<div class="progress-copy"><b>Ваш прогресс</b><span>Пройдено ' + percent + '%</span><div class="progress"><i style="width:' + percent + '%"></i></div></div>' +
        '</div>' +
      '</section>' +
      resetNotice +
      '<div class="tasks-toolbar"><div><b>Задания</b><span>Флаг вводится целиком, вместе с FLAG{…}. Регистр важен.</span></div><button class="btn btn-soft btn-sm" type="button" data-action="reset-progress">' + icon('refresh') + ' Сбросить прогресс</button></div>' +
      '<div class="tasks-grid">' + cards + '</div>' +
      '<p class="tasks-footnote">' + icon('note') + ' Прогресс хранится только в вашем браузере (localStorage). Некоторые задания засчитываются автоматически, когда вы выполняете уязвимость.</p>' +
    '</div>';
    setPage('Практикум по безопасности', body);
  }

  // ===== Вход и регистрация =====
  function authLayout(formHtml) {
    return '<div class="container auth-page"><div class="auth-layout">' +
      '<div class="auth-form-wrap">' + formHtml + '</div>' +
      '<aside class="auth-side" aria-hidden="true">' +
        '<div class="auth-side-top">' +
          '<a class="auth-logo" href="' + url('') + '">полка<span>.</span></a>' +
          '<span class="eyebrow light">Личный кабинет</span>' +
          '<h2>Всё нужное для дома — в одном аккаунте</h2>' +
          '<p>Сохраняйте любимые товары, следите за доставкой и получайте персональные предложения.</p>' +
          '<ul class="auth-side-list">' +
            '<li>' + icon('package') + '<span>История заказов и статусы доставки</span></li>' +
            '<li>' + icon('heart') + '<span>Избранное и быстрый повторный заказ</span></li>' +
            '<li>' + icon('percent') + '<span>Персональные скидки и ранний доступ к новинкам</span></li>' +
          '</ul>' +
        '</div>' +
        '<div class="auth-side-art"><img src="' + asset('img/lamp.svg') + '" alt=""><img src="' + asset('img/mug.svg') + '" alt=""><img src="' + asset('img/headphones.svg') + '" alt=""><span class="auth-side-stat">' + icon('star') + ' <b>4,9</b> · 12 400+ заказов</span></div>' +
      '</aside>' +
    '</div></div>';
  }

  function renderLogin(query) {
    const next = safeNext(query.get('next'), 'account');
    const user = currentUser();
    if (user) {
      const body = '<div class="container page-narrow"><div class="gate-card"><div class="gate-ico">' + icon('user') + '</div><span class="eyebrow">Вы уже в аккаунте</span><h1>Здравствуйте, ' + esc(String(user.name).split(' ')[0]) + '!</h1><p>Вы вошли как ' + esc(user.email) + '. Можно продолжить покупки или перейти в личный кабинет.</p><div class="gate-actions"><a class="btn btn-primary btn-lg" href="' + url(next) + '">Продолжить</a><a class="btn btn-soft btn-lg" href="' + url('account') + '">В личный кабинет</a></div></div></div>';
      setPage('Вход в аккаунт', body);
      return;
    }
    const regHref = url('register' + (next !== 'account' ? '?next=' + encodeURIComponent(next) : ''));
    const form = '<div class="auth-card">' +
      '<a class="auth-logo auth-logo-dark" href="' + url('') + '">полка<span>.</span></a>' +
      '<span class="eyebrow">Рады видеть снова</span><h1>Вход в аккаунт</h1>' +
      '<p class="auth-lead">Войдите, чтобы отслеживать заказы, сохранять избранное и оформлять покупки быстрее.</p>' +
      '<form class="auth-form" data-form="login" data-next="' + esc(next) + '" novalidate>' +
        '<label>E-mail<input name="email" type="email" placeholder="you@example.com" autocomplete="email" required></label>' +
        '<label>Пароль<input name="password" type="password" placeholder="Минимум 6 символов" autocomplete="current-password" required></label>' +
        '<div class="auth-row"><label class="checkbox"><input type="checkbox" name="remember" checked><span>Запомнить меня</span></label><a class="auth-link" href="#" data-action="forgot">Забыли пароль?</a></div>' +
        '<div class="form-error" role="alert"></div>' +
        '<button class="btn btn-primary btn-lg btn-block" type="submit">Войти</button>' +
      '</form>' +
      '<div class="demo-hint"><b>Демо-аккаунт для практикума</b><span>E-mail: <code>student@polka.ru</code></span><span>Пароль: <code>student123</code></span><button type="button" class="demo-fill" data-action="demo-fill">Подставить данные</button></div>' +
      '<p class="auth-switch">Нет аккаунта? <a href="' + regHref + '">Зарегистрироваться</a></p>' +
    '</div>';
    setPage('Вход в аккаунт', authLayout(form));
  }

  function renderRegister(query) {
    const next = safeNext(query.get('next'), 'account');
    const user = currentUser();
    if (user) {
      const body = '<div class="container page-narrow"><div class="gate-card"><div class="gate-ico">' + icon('user') + '</div><span class="eyebrow">Вы уже в аккаунте</span><h1>Аккаунт уже создан</h1><p>Вы вошли как ' + esc(user.email) + '. Новый аккаунт не нужен — можно продолжить покупки.</p><div class="gate-actions"><a class="btn btn-primary btn-lg" href="' + url(next) + '">Продолжить</a><a class="btn btn-soft btn-lg" href="' + url('account') + '">В личный кабинет</a></div></div></div>';
      setPage('Регистрация', body);
      return;
    }
    const loginHref = url('login' + (next !== 'account' ? '?next=' + encodeURIComponent(next) : ''));
    const form = '<div class="auth-card">' +
      '<a class="auth-logo auth-logo-dark" href="' + url('') + '">полка<span>.</span></a>' +
      '<span class="eyebrow">Добро пожаловать</span><h1>Создать аккаунт</h1>' +
      '<p class="auth-lead">Зарегистрируйтесь, чтобы оформлять заказы и следить за их доставкой.</p>' +
      '<form class="auth-form" data-form="register" data-next="' + esc(next) + '" novalidate>' +
        '<label>Имя и фамилия<input name="name" type="text" placeholder="Как к вам обращаться" autocomplete="name" required></label>' +
        '<label>E-mail<input name="email" type="email" placeholder="you@example.com" autocomplete="email" required></label>' +
        '<label>Пароль<input name="password" type="password" placeholder="Минимум 6 символов" autocomplete="new-password" required></label>' +
        '<label class="checkbox checkbox-agree"><input type="checkbox" name="agree" required><span>Соглашаюсь с условиями продажи и обработкой персональных данных</span></label>' +
        '<div class="form-error" role="alert"></div>' +
        '<button class="btn btn-primary btn-lg btn-block" type="submit">Зарегистрироваться</button>' +
      '</form>' +
      '<div class="demo-hint demo-hint-soft"><b>Уже есть аккаунт для практикума?</b><span>Используйте демо-вход: <code>student@polka.ru</code> / <code>student123</code>.</span></div>' +
      '<p class="auth-switch">Уже есть аккаунт? <a href="' + loginHref + '">Войти</a></p>' +
    '</div>';
    setPage('Регистрация', authLayout(form));
  }

  // ===== Служебные «утекающие» страницы =====
  function renderGitConfig() {
    const text = '[core]\n' +
      '\trepositoryformatversion = 0\n' +
      '\tfilemode = true\n' +
      '\tbare = false\n' +
      '\tlogallrefupdates = true\n' +
      '[remote "origin"]\n' +
      '\turl = https://deploy:' + flag(13) + '@git.polka.market/polka/storefront.git\n' +
      '\tfetch = +refs/heads/*:refs/remotes/origin/*\n' +
      '[branch "main"]\n' +
      '\tremote = origin\n' +
      '\tmerge = refs/heads/main\n' +
      '[user]\n' +
      '\tname = Polka Deploy Bot\n' +
      '\temail = deploy@polka.market\n';
    const body = '<div class="raw-page"><div class="raw-top">' + icon('code') + '<span>/.git/config</span><em>plain text · 200 OK</em></div><pre class="raw-file">' + esc(text) + '</pre><div class="raw-back"><a href="' + url('') + '">← Вернуться на главную</a></div></div>';
    setPage('.git/config', body, { raw: true });
  }

  function renderDirIndex(kind) {
    const files = kind === 'backup'
      ? [{ name: 'db-dump.sql', size: '4,2K', date: '2026-12-24 03:17' }]
      : [{ name: 'release-notes.txt', size: '1,1K', date: '2026-12-24 11:42' }];
    const rows = files.map((f) => '<tr><td><a href="' + asset(kind + '/' + f.name) + '" target="_blank" rel="noopener" data-native>' + esc(f.name) + '</a></td><td>' + esc(f.date) + '</td><td>' + esc(f.size) + '</td></tr>').join('');
    const body = '<div class="dir-index"><h1>Index of /' + esc(kind) + '/</h1>' +
      '<table class="dir-table"><thead><tr><th>Name</th><th>Last modified</th><th>Size</th></tr></thead><tbody>' +
      '<tr><td><a href="' + url('') + '">../</a></td><td>—</td><td>—</td></tr>' + rows +
      '</tbody></table><p class="dir-foot">Polka storefront · nginx/1.24.0</p></div>';
    setPage('Index of /' + kind + '/', body, { raw: true });
  }

  function renderNotFound() {
    const body = '<div class="container page-narrow"><div class="empty-state notfound">' +
      '<div class="notfound-code">404</div>' +
      '<span class="eyebrow">Страница не найдена</span>' +
      '<h1>Кажется, эта полка пуста</h1>' +
      '<p>Возможно, страница была перемещена или в адресе опечатка. Попробуйте вернуться на главную или заглянуть в каталог.</p>' +
      '<div class="notfound-actions"><a class="btn btn-primary btn-lg" href="' + url('') + '">На главную</a><a class="btn btn-soft btn-lg" href="' + url('catalog') + '">В каталог</a></div>' +
    '</div></div>';
    setPage('Страница не найдена', body);
  }

  // ===== Отладочная панель (задание 14) =====
  function debugBar() {
    return '<aside class="debug-panel" id="debug-panel" aria-label="Отладочная панель">' +
      '<div class="debug-head"><span class="debug-dot"></span><b>DEBUG MODE</b><span class="debug-ver">v' + esc(__polkaBuild.version) + '</span><button type="button" data-action="debug-close" aria-label="Закрыть отладочную панель">' + icon('close') + '</button></div>' +
      '<div class="debug-body">' +
        '<div><span>NODE_ENV</span><b>production</b></div>' +
        '<div><span>DB_CONNECTION</span><b>mysql://polka:***@db:3306/storefront</b></div>' +
        '<div><span>PAYMENT_KEY</span><b>pk_live_••••••••••••</b></div>' +
        '<div><span>STORAGE_DRIVER</span><b>local + s3</b></div>' +
        '<div class="is-flag"><span>INTERNAL_FLAG</span><b>' + esc(flag(14)) + '</b></div>' +
      '</div>' +
    '</aside>';
  }

  // ===== XSS: перехват alert и модальное окно с флагом =====
  let xssNativeAlert = null;

  function closeXssModal() {
    const root = document.getElementById('xss-modal-root');
    if (root) root.remove();
    document.body.classList.remove('modal-open');
  }

  function showXssModal(id, message) {
    let root = document.getElementById('xss-modal-root');
    if (!root) {
      root = document.createElement('div');
      root.id = 'xss-modal-root';
      document.body.appendChild(root);
    }
    const isStored = id === 10;
    const title = isStored ? 'Хранимый XSS сработал!' : 'Отражённый XSS сработал!';
    const msg = String(message == null ? '' : message);
    root.innerHTML = '<div class="modal-backdrop" data-action="close-xss"></div>' +
      '<div class="modal xss-modal" role="dialog" aria-modal="true" aria-label="' + title + '">' +
        '<button class="modal-close" type="button" data-action="close-xss" aria-label="Закрыть">' + icon('close') + '</button>' +
        '<div class="xss-badge">' + icon('code') + ' JavaScript выполнен</div>' +
        '<h2>' + title + '</h2>' +
        '<p>Ваш код выполнился в контексте страницы магазина. Так злоумышленник может читать данные пользователя и действовать от его имени.</p>' +
        '<div class="xss-msg"><span>alert()</span><code>' + esc(msg || '1') + '</code></div>' +
        '<div class="flag-win"><span class="flag-label">Флаг задания ' + id + '</span><code class="flag-value">' + esc(flag(id)) + '</code></div>' +
        '<div class="modal-actions"><button class="btn btn-dark" type="button" data-action="close-xss">Продолжить</button><a class="btn btn-soft" href="' + url('tasks') + '">К заданиям</a></div>' +
      '</div>';
    document.body.classList.add('modal-open');
  }

  function installXssHook() {
    xssNativeAlert = typeof window.alert === 'function' ? window.alert.bind(window) : null;
    window.alert = function (message) {
      if (lastXssSink === 'reflected' || lastXssSink === 'stored') {
        const id = lastXssSink === 'stored' ? 10 : 9;
        award(id);
        showXssModal(id, message);
        return undefined;
      }
      if (xssNativeAlert) return xssNativeAlert(message);
      return undefined;
    };
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeXssModal(); });
  }

  // ===== Обработчики форм =====
  function formError(form, message) {
    if (!form) return;
    const errEl = form.querySelector('.form-error');
    if (errEl) {
      errEl.textContent = message;
      errEl.classList.add('is-visible');
    }
    form.classList.add('has-error');
  }

  function handleLogin(form, data) {
    const email = String(data.email || '').trim().toLowerCase();
    const pass = String(data.password || '');
    if (!email || !pass) { formError(form, 'Введите e-mail и пароль.'); return; }
    const user = getUsers().find((u) => String(u.email).toLowerCase() === email && u.password === pass);
    if (!user) { formError(form, 'Неверный e-mail или пароль. Проверьте данные и попробуйте снова.'); return; }
    startSession(user);
    showToast('С возвращением, ' + esc(String(user.name).split(' ')[0]) + '!', { type: 'success', icon: 'user' });
    navigate(safeNext(form.dataset.next, 'account'));
  }

  function handleRegister(form, data) {
    const name = String(data.name || '').trim();
    const email = String(data.email || '').trim().toLowerCase();
    const pass = String(data.password || '');
    if (name.length < 2) { formError(form, 'Укажите имя и фамилию.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { formError(form, 'Введите корректный e-mail.'); return; }
    if (pass.length < 6) { formError(form, 'Пароль должен содержать минимум 6 символов.'); return; }
    if (!data.agree) { formError(form, 'Подтвердите согласие с условиями продажи.'); return; }
    const users = getUsers();
    if (users.some((u) => String(u.email).toLowerCase() === email)) { formError(form, 'Пользователь с таким e-mail уже зарегистрирован. Войдите в аккаунт.'); return; }
    const user = { id: uid('u'), name: name, email: email, password: pass, phone: '', address: '', role: 'user', createdAt: new Date().toISOString() };
    users.push(user);
    saveUsers(users);
    startSession(user);
    showToast('Добро пожаловать в Полку, ' + esc(name.split(' ')[0]) + '!', { type: 'success', icon: 'user' });
    navigate(safeNext(form.dataset.next, 'account'));
  }

  function handleProfileSubmit(form, data) {
    const user = currentUser();
    if (!user) { navigate('login'); return; }
    const users = getUsers();
    const idx = users.findIndex((u) => u.id === user.id);
    if (idx === -1) return;
    const target = users[idx];
    const wasAdmin = target.role === 'admin';
    const email = String(data.email || '').trim();
    if (email && users.some((u) => u.id !== target.id && String(u.email).toLowerCase() === email.toLowerCase())) {
      showToast('Этот e-mail уже используется другим аккаунтом', { type: 'error', icon: 'alert' });
      return;
    }
    // Уязвимость (задание 6, mass assignment): сохраняем все поля формы, включая скрытое role.
    ['name', 'email', 'phone', 'address', 'role'].forEach((key) => {
      if (Object.prototype.hasOwnProperty.call(data, key)) {
        const val = String(data[key] == null ? '' : data[key]).trim();
        if (key === 'role' && !val) return;
        target[key] = val;
      }
    });
    if (!target.name) target.name = user.name;
    if (!target.email) target.email = user.email;
    saveUsers(users);
    startSession(target);
    const nowAdmin = target.role === 'admin';
    if (nowAdmin && !wasAdmin) showToast('Профиль сохранён. Вам теперь доступна админ-панель.', { type: 'success', icon: 'shield' });
    else showToast('Профиль сохранён', { type: 'success', icon: 'check' });
    navigate('account?saved=1');
  }

  function handleReviewSubmit(form, data) {
    const product = findProduct(form.dataset.product);
    if (!product) return;
    const author = String(data.author || '').trim();
    const text = String(data.text || '').trim();
    const rating = clamp(parseInt(data.rating, 10) || 5, 1, 5);
    if (!author || !text) { showToast('Заполните имя и текст отзыва', { type: 'error', icon: 'alert' }); return; }
    let all = readJSON(K.reviews, {});
    if (!all || typeof all !== 'object' || Array.isArray(all)) all = {};
    const list = Array.isArray(all[product.id]) ? all[product.id] : [];
    list.push({ id: uid('r'), author: author, text: text, rating: rating, date: new Date().toISOString(), own: true });
    all[product.id] = list;
    writeJSON(K.reviews, all);
    showToast('Спасибо! Отзыв опубликован', { type: 'success', icon: 'chat' });
    render();
    const rv = document.getElementById('reviews');
    if (rv) rv.scrollIntoView({ block: 'start' });
  }

  function handleFlagSubmit(form) {
    const id = Number(form.dataset.task);
    const task = TASKS.find((t) => t.id === id);
    if (!task) return;
    const input = form.querySelector('input[name="flag"]');
    const err = form.querySelector('.flag-error');
    const value = input ? input.value.trim() : '';
    if (!value) {
      form.classList.add('has-error');
      if (err) err.textContent = 'Введите флаг';
      return;
    }
    if (value === flag(id)) {
      award(id);
      render();
      const card = document.getElementById('task-' + id);
      if (card && card.scrollIntoView) card.scrollIntoView({ block: 'center' });
    } else {
      form.classList.add('has-error');
      if (err) err.textContent = 'Неверный флаг. Попробуйте ещё раз.';
      if (input) { input.classList.add('is-invalid'); input.focus(); input.select(); }
    }
  }

  function handleCheckoutSubmit(form, data) {
    const name = String(data.name || '').trim();
    const phone = String(data.phone || '').trim();
    const email = String(data.email || '').trim();
    const address = String(data.address || '').trim();
    if (name.length < 2 || phone.length < 6 || !/^\S+@\S+\.\S+$/.test(email) || address.length < 5) {
      let box = form.querySelector('.checkout-error');
      if (!box) {
        box = document.createElement('div');
        box.className = 'form-error checkout-error is-visible';
        const main = form.querySelector('.checkout-main');
        if (main) main.insertBefore(box, main.firstChild);
      }
      box.textContent = 'Проверьте данные: имя, телефон, e-mail и адрес должны быть заполнены.';
      box.scrollIntoView({ block: 'center' });
      return;
    }
    const order = placeOrder(data);
    if (!order) { showToast('Не удалось оформить заказ. Проверьте корзину.', { type: 'error', icon: 'alert' }); return; }
    navigate('account/orders/' + order.id + '?success=1');
  }

  // ===== Действия по клику =====
  function toggleFavorite(id, el) {
    const p = findProduct(id);
    if (!p) return;
    let favs = getFavorites();
    const has = favs.indexOf(id) !== -1;
    if (has) {
      favs = favs.filter((x) => x !== id);
      showToast('Удалено из избранного', { icon: 'heart' });
    } else {
      favs.push(id);
      showToast('Добавлено в избранное', { type: 'success', icon: 'heart' });
    }
    writeJSON(K.favorites, favs);
    document.querySelectorAll('[data-action="fav"][data-id="' + id + '"]').forEach((b) => {
      b.classList.toggle('is-active', !has);
      b.setAttribute('aria-pressed', String(!has));
    });
    refreshHeaderCounts();
    if (current.path === 'favorites') {
      const y = window.scrollY;
      render();
      window.scrollTo(0, y);
    }
  }

  function addFromAction(el, buyNow) {
    const id = el.dataset.id;
    const p = findProduct(id);
    if (!p) return;
    let qty = 1;
    if (el.closest('.product-details')) {
      const inp = document.getElementById('product-qty');
      if (inp) qty = clamp(parseInt(inp.value, 10) || 1, 1, 99);
    }
    if (buyNow) {
      addToCart(id, qty);
      navigate('checkout');
      return;
    }
    addToCart(id, qty);
    showToast(esc(p.title) + ' — в корзине', {
      type: 'success', icon: 'bag',
      link: { href: 'cart', label: 'Открыть корзину (' + cartCount() + ')' },
    });
  }

  function fillDemoLogin() {
    const form = document.querySelector('form[data-form="login"]');
    if (!form) return;
    const em = form.querySelector('input[name="email"]');
    const pw = form.querySelector('input[name="password"]');
    if (em) em.value = 'student@polka.ru';
    if (pw) pw.value = 'student123';
    const err = form.querySelector('.form-error');
    if (err) err.classList.remove('is-visible');
    form.classList.remove('has-error');
    showToast('Данные демо-аккаунта подставлены', { icon: 'user' });
    if (pw) pw.focus();
  }

  document.addEventListener('click', (e) => {
    const actionEl = e.target.closest ? e.target.closest('[data-action]') : null;
    if (actionEl) {
      const action = actionEl.dataset.action;
      if (action === 'toggle-menu') { e.preventDefault(); document.body.classList.toggle('nav-open'); return; }
      if (action === 'close-xss') { e.preventDefault(); closeXssModal(); return; }
      if (action === 'debug-close') { e.preventDefault(); const p = document.getElementById('debug-panel'); if (p) p.remove(); return; }
      if (action === 'copy') { e.preventDefault(); copyText(actionEl.dataset.copy || ''); return; }
      if (action === 'fav') { e.preventDefault(); e.stopPropagation(); toggleFavorite(actionEl.dataset.id, actionEl); return; }
      if (action === 'add-cart') { e.preventDefault(); addFromAction(actionEl, false); return; }
      if (action === 'buy-now') { e.preventDefault(); addFromAction(actionEl, true); return; }
      if (action === 'qty-step') {
        e.preventDefault();
        const inp = document.getElementById(actionEl.dataset.target || '');
        if (inp) {
          const step = parseInt(actionEl.dataset.step, 10) || 1;
          inp.value = String(clamp((parseInt(inp.value, 10) || 1) + step, 1, 99));
        }
        return;
      }
      if (action === 'gallery-tint') {
        e.preventDefault();
        const main = document.getElementById('gallery-main');
        if (main) main.style.background = actionEl.dataset.tint || '#f6f2ea';
        const wrap = actionEl.closest('.gallery-thumbs');
        if (wrap) wrap.querySelectorAll('.gallery-thumb').forEach((t) => t.classList.toggle('is-active', t === actionEl));
        return;
      }
      if (action === 'cart-inc' || action === 'cart-dec' || action === 'cart-remove') {
        e.preventDefault();
        const y = window.scrollY;
        if (action === 'cart-inc') changeCartQty(actionEl.dataset.id, 1);
        else if (action === 'cart-dec') changeCartQty(actionEl.dataset.id, -1);
        else { removeFromCart(actionEl.dataset.id); showToast('Товар удалён из корзины', { icon: 'trash' }); }
        render();
        window.scrollTo(0, y);
        return;
      }
      if (action === 'logout') {
        e.preventDefault();
        logout();
        showToast('Вы вышли из аккаунта', { icon: 'logout' });
        navigate('');
        return;
      }
      if (action === 'reset-progress') {
        e.preventDefault();
        if (window.confirm('Сбросить прогресс по всем заданиям? Это действие нельзя отменить.')) {
          solved = new Set();
          saveSolved();
          render();
          showToast('Прогресс сброшен. Можно проходить задания заново.', { icon: 'refresh' });
          window.scrollTo(0, 0);
        }
        return;
      }
      if (action === 'demo-fill') { e.preventDefault(); fillDemoLogin(); return; }
      if (action === 'forgot') {
        e.preventDefault();
        showToast('Восстановление пароля в демо-магазине недоступно. Используйте демо-аккаунт или зарегистрируйтесь.', { icon: 'mail', duration: 5200 });
        return;
      }
    }

    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest ? e.target.closest('a') : null;
    if (!a) return;
    if (a.hasAttribute('data-native') || a.hasAttribute('download') || a.target === '_blank') return;
    const hrefAttr = a.getAttribute('href');
    if (!hrefAttr || /^(?:https?:|mailto:|tel:)/i.test(hrefAttr) || hrefAttr.charAt(0) === '#') return;
    if (hrefAttr.indexOf(BASE) === 0) {
      e.preventDefault();
      navigate(hrefAttr.slice(BASE.length));
    } else if (hrefAttr.charAt(0) === '/') {
      e.preventDefault();
      navigate(hrefAttr.replace(/^\/+/, ''));
    } else {
      e.preventDefault();
      navigate(hrefAttr);
    }
  });

  document.addEventListener('change', (e) => {
    const t = e.target;
    if (!t || !t.matches) return;
    if (t.matches('select[data-action="sort"]')) {
      navigate(catalogUrl({
        cat: current.query.get('cat') || '',
        filter: current.query.get('filter') || '',
        sort: t.value === 'popular' ? '' : t.value,
      }));
    }
    if (t.matches('.choice-card input[type="radio"]')) updateCheckoutSummary();
  });

  document.addEventListener('submit', (e) => {
    const form = e.target.closest ? e.target.closest('form[data-form]') : null;
    if (!form) return;
    e.preventDefault();
    const kind = form.dataset.form;
    const data = {};
    new FormData(form).forEach((value, key) => { data[key] = value; });
    if (kind === 'search') {
      const q = String(data.q || '').trim();
      navigate('search' + (q ? '?q=' + encodeURIComponent(q) : ''));
    } else if (kind === 'login') {
      handleLogin(form, data);
    } else if (kind === 'register') {
      handleRegister(form, data);
    } else if (kind === 'profile') {
      handleProfileSubmit(form, data);
    } else if (kind === 'review') {
      handleReviewSubmit(form, data);
    } else if (kind === 'submit-flag') {
      handleFlagSubmit(form);
    } else if (kind === 'checkout') {
      handleCheckoutSubmit(form, data);
    } else if (kind === 'newsletter') {
      form.reset();
      showToast('Готово! Мы отправили приветственное письмо на вашу почту.', { type: 'success', icon: 'mail' });
    }
  });

  // ===== Роутер =====
  function currentRoute() {
    const u = new URL(location.href);
    let rel = u.pathname;
    if (rel.indexOf(BASE) === 0) rel = rel.slice(BASE.length);
    else rel = rel.replace(/^\/+/, '');
    try { rel = decodeURIComponent(rel); } catch (e) {}
    rel = rel.replace(/^\/+|\/+$/g, '');
    if (rel === 'index.html') rel = '';
    return { path: rel, query: u.searchParams };
  }

  function render() {
    const route = currentRoute();
    current = route;
    document.body.classList.remove('nav-open');
    const dbg = (route.query.get('debug') || '').toLowerCase();
    window.__polkaDebug = dbg === '1' || dbg === 'true';
    if (window.__polkaDebug) award(14);
    lastXssSink = null;
    const path = route.path;
    if (path === '') return renderHome();
    if (path === 'catalog') return renderCatalog(route.query);
    if (path === 'cart') return renderCart();
    if (path === 'checkout') return renderCheckout();
    if (path === 'favorites') return renderFavorites();
    if (path === 'account') return renderAccount(route.query);
    if (path === 'account/orders') return renderOrders();
    if (path.indexOf('account/orders/') === 0) return renderOrderDetail(path.slice('account/orders/'.length), route.query);
    if (path === 'admin') return renderAdmin();
    if (path === 'tasks') return renderTasks(route.query);
    if (path === 'search') return renderSearch(route.query);
    if (path === 'login') return renderLogin(route.query);
    if (path === 'register') return renderRegister(route.query);
    if (path === '.git/config') return renderGitConfig();
    if (path === 'backup') return renderDirIndex('backup');
    if (path === 'staging') return renderDirIndex('staging');
    if (path.indexOf('product/') === 0) return renderProduct(path.slice('product/'.length));
    return renderNotFound();
  }

  function navigate(target, opts) {
    opts = opts || {};
    closeXssModal();
    const clean = String(target == null ? '' : target).replace(/^\/+/, '');
    const full = BASE + clean;
    if (opts.replace) history.replaceState(null, '', full);
    else history.pushState(null, '', full);
    render();
    if (!opts.keepScroll) window.scrollTo(0, 0);
  }

  window.addEventListener('popstate', () => {
    closeXssModal();
    render();
    window.scrollTo(0, 0);
  });

  // ===== Старт =====
  installXssHook();
  try {
    const initParams = new URLSearchParams(location.search);
    if (initParams.has('__spa')) {
      let target = initParams.get('__spa') || '';
      target = target.replace(/^\/+/, '');
      history.replaceState(null, '', BASE + target);
    }
  } catch (e) {}
  ensureSeedData();
  render();
})();




