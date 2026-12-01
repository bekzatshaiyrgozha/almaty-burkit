# Алматы: бүркіт көзімен · Almaty through an eagle's eyes

Bonus task "AI only project". The whole application was generated with AI (Claude Code, model Claude Opus 5.5).

## The idea

You are a golden eagle above the **real** Almaty: real relief of the Alatau, real buildings and streets, real
sunlight for the current date, live temperature and air quality. Nine places are hidden in the city and in the
mountains. You hunt for them **by ear**: every place has its own sound, it gets louder when you come closer, and if it
is on your left you hear it on the left. Each place you find gives you its sound, and from these sounds you mix the
tune of your own Almaty and send it to a friend as a link.

So it is a flying game, a listening game, a map and a small music instrument at the same time.

## What you can do

- **Fly**: arrow keys or WASD, `Space` to boost, drag with the mouse or a finger. There is an autopilot too.
- **Find nine places**: Kok-Tobe, Abai Monument, Ascension Cathedral, Green Bazaar, Panfilov Street, Almaly metro, Medeu, Shymbulak, Big Almaty Lake. Green beams are hidden places, golden beams are yours.
- **Mix**: volume of every found sound, four ready mixes, rain and snow.
- **Move the sun**: drag the time of day. The position of the sun is calculated for Almaty and today's date. At night windows and streets light up.
- **Now**: the current time, weather and PM2.5 of Almaty.
- **Journal**: facts about the places and eight badges.
- **Postcard**: take a picture of the flight and save it.
- **Share**: the whole mix is stored in the link, there is no server.
- **Three languages**: Kazakh, Russian, English. Progress is kept in the browser.
- Works on phones (portrait and landscape), with keyboard and with reduced motion.

## How it is made

| Part | How |
|---|---|
| Interface | React 19 + Vite, a small store on `useSyncExternalStore` |
| 3D city | MapLibre GL: terrain, satellite image, extruded OpenStreetMap buildings with drawn windows, snow line by season |
| Eagle | Three.js, built feather by feather in code, no model files |
| Sound | Web Audio. **Everything is synthesised in code, there are no audio files**: plucked strings use the Karplus-Strong algorithm, wind, river, metro, bazaar and birds are made of filtered noise and oscillators |
| Flight | own flight model in `src/world/flight.js`, independent of the map and of React |
| Backend | none, no API keys |

What is real and what is drawn: positions, shapes and heights come from open data; windows, wall colours and the snow
line are drawn by the program. Where OpenStreetMap has no building height, a low house is drawn.

```
src/
  components/  React interface
  state/       store and actions
  world/       map style, light, eagle, flight, weather, the main loop
  audio/       sound synthesis and mixing
  lib/         sun position, share link, live weather, postcard
  data/        places, ready mixes, badges, texts in three languages
```

## Run locally

```bash
npm install
npm run dev
```

## My exact prompts

The project was made in a dialogue. These are my messages about it, word for word and in order (the idea of an Almaty
sound map was number 9 in a list suggested by the AI, the eagle game was its answer to "something other than a tune").

1. > не дейді, бұл жаңа задача ше *(with a screenshot of this assignment)*
2. > Бізде дзайн стиль штрифтар бар сапалайн және жүз қырықтың. Ал сайтқа идеяны ойластыру креек деп ойлаймын ше
3. > Идеялар ұсыншы маған тізімін
4. > алматы туралы не сайт ол
5. > визуалын көрсете аласың ба
6. > үш тілде істе окей
7. > шынайы ете түсу керек деп ойлаймын
8. > три д қылып
9. > Әуеннен де басқа қызық зат қосу керек секілді ше
10. > Иә, толық жаса
11. > че звук жоқ секілді ше
12. > дұрыс секілді бәрі шығарып даыйындап берші теза рада ридмимен бірге а то ноут қатып кетті ше

In English, in short: look at this new task; we have a design style and fonts, but we need an idea; give me a list of
ideas; what is the one about Almaty; can you show how it looks; make it in three languages; make it more realistic; make
it 3D; add something interesting besides the tune; yes, build it fully; it seems there is no sound; it looks right,
release it with a README.

## Data and licences

- Buildings, roads, water: [OpenFreeMap](https://openfreemap.org) © [OpenMapTiles](https://www.openmaptiles.org/), data from [OpenStreetMap](https://www.openstreetmap.org/copyright) (ODbL)
- Satellite image: [EOxCloudless](https://cloudless.eox.at) by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2024), used under its terms for non-commercial and university projects (CC BY-NC-SA 4.0). **Because of it this project is non-commercial.**
- Relief: [Terrain Tiles](https://registry.opendata.aws/terrain-tiles), SRTM data courtesy of the U.S. Geological Survey
- Weather and air quality: [Weather data by Open-Meteo.com](https://open-meteo.com/) (CC BY 4.0)
- Font: [Golos Text](https://github.com/googlefonts/golos-text) (SIL Open Font License 1.1)

## Sources of the facts

Wikipedia: [Almaty Tower](https://en.wikipedia.org/wiki/Almaty_Tower), [Abai Monument](https://ru.wikipedia.org/wiki/Памятник_Абаю_Кунанбаеву_(Алма-Ата)), [Ascension Cathedral](https://en.wikipedia.org/wiki/Ascension_Cathedral,_Almaty), [Green Bazaar](https://en.wikipedia.org/wiki/Green_Bazaar), [Panfilov Street](https://en.wikipedia.org/wiki/Panfilov_Street), [Almaly station](https://en.wikipedia.org/wiki/Almaly_(Almaty_Metro)), [Medeu](https://en.wikipedia.org/wiki/Medeu), [Shymbulak](https://en.wikipedia.org/wiki/Shymbulak), [Big Almaty Lake](https://en.wikipedia.org/wiki/Big_Almaty_Lake).
