export const LANGS = { kk: "ҚАЗ", ru: "РУС", en: "ENG" };
export const LANG_IDS = Object.keys(LANGS);

const kk = {
  title: "Алматы", sub: "бүркіт көзімен", intro: "Бүркіт болып нағыз Алматының үстінен ұш. Тоғыз орынды құлағыңмен тап, әрқайсысының дыбысын жинап, өз қалаңның әуенін құрастыр.",
  start: "Ұшуды бастау", cont: "Ұшуды жалғастыру", phones: "Құлаққаппен қызығырақ", loading: "Алматы жүктеліп жатыр", fly: "Ұшу", mix: "Микс", mode: "Режим", lang: "Тіл",
  moods: "Дайын микстер", mine: "Сенің миксің", empty: "Әзірге дыбыс жоқ. Картадан тапқан орныңды бас немесе дайын миксті таңда.", now: "Қазір", time: "Тәулік уақыты", vol: "дыбыс күші", sky: "Ауа райы", clear: "Ашық", rain: "Жаңбыр", snow: "Қар",
  alt: "биіктік", speed: "жылдамдық", found: "табылды", m: "м", km: "км", kmh: "км/сағ", next: "Келесі орын", plus: "Дыбыс қосылды:", done: "Бәрін таптың! Енді еркін ұш.", air: "Ауа, PM2.5", temp: "Температура",
  locked: "Бұл дыбысты алдымен тауып ал.", flyThere: "Соған ұшу", journal: "Күнделік", places: "Орындар", badges: "Белгілер", hidden: "Әлі табылған жоқ", photo: "Ашықхат", mute: "Дыбысты өшіру", unmute: "Дыбысты қосу", auto: "Өзі ұшсын", help: "Көмек", boost: "Екпін", close: "Жабу",
  save: "Сақтау", share: "Бөлісу", copied: "Сілтеме көшірілді", copyThis: "Сілтемені көшіріп ал:", gotMix: "Саған досың микс жіберді.", newBadge: "Жаңа белгі:", reset: "Басынан бастау", resetAsk: "Табылған орындар мен белгілер өшеді. Сенімдісің бе?", yes: "Иә, өшір", no: "Жоқ",
  h1: "Бағыттау", h1t: "← ↑ ↓ → батырмалары немесе WASD. Телефонда саусағыңмен, компьютерде тінтуірмен сүйре.", h2: "Екпін", h2t: "Space батырмасын басып тұр.", h3: "Құлақ түр", h3t: "Табылмаған орынға жақындаған сайын дыбысы күшейеді, сол жақта болса, сол құлағыңа естіледі.", h4: "Жарық бағандар", h4t: "Жасыл баған: әлі табылмаған орын. Алтын баған: сен тапқан орын.",
  noGl: "Бұл браузер 3D картаны аша алмайды. Chrome, Safari немесе Firefox-тың жаңа нұсқасын қолданып көр.", noMap: "Карта жүктелмеді. Интернетті тексеріп, қайта көр.", retry: "Қайталау", above: "Қала үстінде",
};
const ru = {
  title: "Алматы", sub: "глазами беркута", intro: "Стань беркутом и лети над настоящим Алматы. Найди девять мест на слух, собери их звуки и сложи мелодию своего города.",
  start: "Начать полёт", cont: "Продолжить полёт", phones: "В наушниках интереснее", loading: "Загружаем Алматы", fly: "Полёт", mix: "Микс", mode: "Режим", lang: "Язык",
  moods: "Готовые миксы", mine: "Твой микс", empty: "Пока звуков нет. Нажми на найденное место или выбери готовый микс.", now: "Сейчас", time: "Время суток", vol: "громкость", sky: "Погода", clear: "Ясно", rain: "Дождь", snow: "Снег",
  alt: "высота", speed: "скорость", found: "найдено", m: "м", km: "км", kmh: "км/ч", next: "Следующее место", plus: "Добавлен звук:", done: "Всё найдено! Летай свободно.", air: "Воздух, PM2.5", temp: "Температура",
  locked: "Сначала найди этот звук.", flyThere: "Лететь туда", journal: "Дневник", places: "Места", badges: "Награды", hidden: "Ещё не найдено", photo: "Открытка", mute: "Выключить звук", unmute: "Включить звук", auto: "Автополёт", help: "Помощь", boost: "Рывок", close: "Закрыть",
  save: "Сохранить", share: "Поделиться", copied: "Ссылка скопирована", copyThis: "Скопируй ссылку:", gotMix: "Друг прислал тебе микс.", newBadge: "Новая награда:", reset: "Начать заново", resetAsk: "Найденные места и награды сотрутся. Точно?", yes: "Да, стереть", no: "Нет",
  h1: "Управление", h1t: "Клавиши ← ↑ ↓ → или WASD. На телефоне веди пальцем, на компьютере мышью.", h2: "Рывок", h2t: "Держи пробел.", h3: "Слушай", h3t: "Чем ближе ненайденное место, тем громче его звук. Если оно слева, звук слышен слева.", h4: "Столбы света", h4t: "Зелёный столб: место ещё не найдено. Золотой: ты его нашёл.",
  noGl: "Этот браузер не может показать 3D-карту. Попробуй свежий Chrome, Safari или Firefox.", noMap: "Карта не загрузилась. Проверь интернет и попробуй снова.", retry: "Повторить", above: "Над городом",
};
const en = {
  title: "Almaty", sub: "through an eagle's eyes", intro: "Become a golden eagle and fly over the real Almaty. Find nine places by ear, collect their sounds and compose the tune of your own city.",
  start: "Start flying", cont: "Keep flying", phones: "Better with headphones", loading: "Loading Almaty", fly: "Fly", mix: "Mix", mode: "Mode", lang: "Language",
  moods: "Ready mixes", mine: "Your mix", empty: "No sounds yet. Tap a place you have found or pick a ready mix.", now: "Now", time: "Time of day", vol: "volume", sky: "Weather", clear: "Clear", rain: "Rain", snow: "Snow",
  alt: "altitude", speed: "speed", found: "found", m: "m", km: "km", kmh: "km/h", next: "Next place", plus: "Sound added:", done: "You found them all! Fly free.", air: "Air, PM2.5", temp: "Temperature",
  locked: "Find this sound first.", flyThere: "Fly there", journal: "Journal", places: "Places", badges: "Badges", hidden: "Not found yet", photo: "Postcard", mute: "Mute", unmute: "Unmute", auto: "Autopilot", help: "Help", boost: "Boost", close: "Close",
  save: "Save", share: "Share", copied: "Link copied", copyThis: "Copy this link:", gotMix: "A friend sent you a mix.", newBadge: "New badge:", reset: "Start over", resetAsk: "Your places and badges will be erased. Are you sure?", yes: "Yes, erase", no: "No",
  h1: "Steering", h1t: "Arrow keys or WASD. Drag with a finger on a phone or with the mouse on a computer.", h2: "Boost", h2t: "Hold the space bar.", h3: "Listen", h3t: "The closer a hidden place is, the louder it sounds. If it is on your left, you hear it on the left.", h4: "Beams of light", h4t: "A green beam marks a place you have not found. A golden one is yours.",
  noGl: "This browser cannot show the 3D map. Please try a recent Chrome, Safari or Firefox.", noMap: "The map did not load. Check your connection and try again.", retry: "Try again", above: "Over the city",
};
export const TEXT = { kk, ru, en };
