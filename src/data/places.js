// Coordinates: OpenStreetMap / Wikipedia. Facts: see "Sources" in README.md.
// n = name, f = fact, s = sound. Order of languages: kk, ru, en.
export const PLACES = [
  { id: "kok", at: [76.97631, 43.22869], n: ["Көктөбе", "Кок-Тобе", "Kok-Tobe"], s: ["арқан жол", "канатная дорога", "cable car"],
    f: ["Төбедегі телемұнараның биіктігі 371,5 метр.", "Высота телебашни на холме 371,5 метра.", "The TV tower on this hill is 371.5 metres tall."] },
  { id: "dombra", at: [76.95749, 43.24311], n: ["Абай ескерткіші", "Памятник Абаю", "Abai Monument"], s: ["домбыра", "домбра", "dombra"],
    f: ["Ескерткіш 1960 жылы, Абайдың 115 жылдығына ашылды.", "Памятник открыли в 1960 году, к 115-летию Абая.", "Unveiled in 1960 for the 115th anniversary of Abai's birth."] },
  { id: "park", at: [76.95311, 43.25879], n: ["Вознесенск соборы", "Вознесенский собор", "Ascension Cathedral"], s: ["құстар", "птицы", "birds"],
    f: ["1904–1907 жылдары ағаштан салынған, биіктігі 56 метр.", "Построен из дерева в 1904–1907 годах, высота 56 метров.", "Built of wood in 1904–1907, it is 56 metres tall."] },
  { id: "bazar", at: [76.95519, 43.26367], n: ["Көк базар", "Зелёный базар", "Green Bazaar"], s: ["базар гуілі", "гул базара", "market hum"],
    f: ["Базардың тарихы 1875 жылғы Гостиный двордан басталады.", "История базара началась в 1875 году с Гостиного двора.", "The market goes back to the Gostiny Dvor of 1875."] },
  { id: "cafe", at: [76.94456, 43.25736], n: ["Панфилов көшесі", "Улица Панфилова", "Panfilov Street"], s: ["көше музыканты", "уличный музыкант", "busker"],
    f: ["2017 жылы жаңарып, бір бөлігі жаяу жүргіншілерге берілді.", "В 2017 году обновлена и стала частично пешеходной.", "Rebuilt in 2017 and partly given back to pedestrians."] },
  { id: "metro", at: [76.94585, 43.2514], n: ["Алмалы метросы", "Метро Алмалы", "Almaly Metro"], s: ["пойыз", "поезд", "train"],
    f: ["Станция 2011 жылғы 1 желтоқсанда, метромен бірге ашылды.", "Станция открылась 1 декабря 2011 года вместе с метро.", "Opened together with the metro on 1 December 2011."] },
  { id: "medeu", at: [77.05886, 43.15766], n: ["Медеу", "Медеу", "Medeu"], s: ["коньки", "коньки", "skates"],
    f: ["Мұз айдыны теңіз деңгейінен 1691 метр биікте, 1951 жылы ашылған.", "Каток на высоте 1691 метр, открыт в 1951 году.", "The rink lies at 1,691 metres and opened in 1951."] },
  { id: "shym", at: [77.0805, 43.1288], n: ["Шымбұлақ", "Шымбулак", "Shymbulak"], s: ["тау желі", "горный ветер", "mountain wind"],
    f: ["Шаңғы жолдары Талғар асуына, 3200 метрге дейін көтеріледі.", "Трассы поднимаются до Талгарского перевала, 3200 метров.", "The slopes climb to the Talgar Pass at 3,200 metres."] },
  { id: "lake", at: [76.98539, 43.05103], n: ["Үлкен Алматы көлі", "Большое Алматинское озеро", "Big Almaty Lake"], s: ["тау өзені", "горная река", "mountain river"],
    f: ["2511 метр биікте. Түсі маусымға қарай ақшыл жасылдан көкке ауысады.", "Высота 2511 метров. Цвет меняется по сезону, от зелёного до бирюзового.", "At 2,511 metres. Its colour shifts with the season from green to turquoise."] },
];
export const PLACE = Object.fromEntries(PLACES.map((p) => [p.id, p]));

export const MOODS = [
  { id: "dawn", n: ["Таңғы 6", "6 утра", "6 a.m."], t: 6, sky: "clear", g: "linear-gradient(135deg,#ffcf9a,#7a6fb0)", mix: { park: 75, medeu: 35, kok: 30 } },
  { id: "rain", n: ["Жаңбырлы кеш", "Дождливый вечер", "Rainy evening"], t: 18.2, sky: "rain", g: "linear-gradient(135deg,#ff9a5c,#8a3f76)", mix: { cafe: 60, metro: 35, dombra: 45 } },
  { id: "bazar", n: ["Базар күні", "Базарный день", "Bazaar day"], t: 12.5, sky: "clear", g: "linear-gradient(135deg,#bfe9ff,#2f86d6)", mix: { bazar: 80, cafe: 45, park: 40 } },
  { id: "exam", n: ["Сессия түні", "Ночь перед сессией", "Exam night"], t: 23.2, sky: "snow", g: "linear-gradient(135deg,#39508f,#081129)", mix: { shym: 50, dombra: 55, lake: 35 } },
];

export const BADGES = [
  { id: "first", n: ["Алғашқы олжа", "Первая находка", "First find"], d: ["Бір орынды тап", "Найди одно место", "Find one place"] },
  { id: "smog", n: ["Смогтан жоғары", "Выше смога", "Above the smog"], d: ["Қала үстінде 1600 метрге көтеріл", "Поднимись над городом на 1600 метров", "Climb to 1,600 metres over the city"] },
  { id: "peak", n: ["Шың иесі", "Хозяин вершин", "Peak master"], d: ["4000 метрден асып ұш", "Взлети выше 4000 метров", "Fly above 4,000 metres"] },
  { id: "low", n: ["Төбелерге тиіп", "Над самыми крышами", "Rooftop flyer"], d: ["Жерден 140 метрден төмен 4 секунд ұш", "Лети 4 секунды ниже 140 метров над землёй", "Stay below 140 metres over the ground for 4 seconds"] },
  { id: "night", n: ["Түнгі аңшы", "Ночной охотник", "Night hunter"], d: ["Қараңғыда бір орынды тап", "Найди место в темноте", "Find a place in the dark"] },
  { id: "dj", n: ["Қала диджейі", "Диджей города", "City DJ"], d: ["Төрт дыбысты қатар ойнат", "Включи четыре звука сразу", "Play four sounds at once"] },
  { id: "photo", n: ["Ашықхат", "Открытка", "Postcard"], d: ["Қаланы суретке түсір", "Сфотографируй город", "Take a picture of the city"] },
  { id: "all", n: ["Алматының бүркіті", "Беркут Алматы", "Eagle of Almaty"], d: ["Тоғыз орынның бәрін тап", "Найди все девять мест", "Find all nine places"] },
];
