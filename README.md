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

## Prompts

### Consolidated prompt

> Written with AI after the build, from my messages and the decisions we made in the dialogue.
> My original messages, word for word, are below it.

**Role.** Act as a senior creative developer, sound designer and game designer. Build a complete React application, not a demo.

**Vision.** Almaty is a city you can recognise with your eyes closed: the wind of Shymbulak, skates on Medeu, the hum of the Green Bazaar, a train under the ground. Turn this feeling into an experience. The player becomes a golden eagle above the real Almaty, hunts for places *by ear*, collects their sounds and composes the tune of their own city.

**1. A real city.** Do not draw an imaginary Almaty. Use open data without API keys: the true relief of the Alatau, OpenStreetMap buildings and streets, a satellite image. Calculate the position of the sun for Almaty and today's date. At night, light up windows and streets. Move the snow line with the season. Show the live temperature and PM2.5.

**2. A living eagle.** Build the golden eagle in code, feather by feather, with no model files. It soars, flaps, banks into turns and folds its wings when it speeds up. Steering must work with a keyboard, a mouse and a finger. A slow computer must not turn the flight into slow motion.

**3. Sound as the main mechanic.** Hide nine places. Each has its own voice, louder as you approach and heard from the side where it really is. Synthesise every sound in code with the Web Audio API and use no audio files: plucked strings with the Karplus-Strong algorithm for the dombra, filtered noise and oscillators for wind, river, metro, bazaar, skates and birds. The flight must never be silent.

**4. A reason to keep playing.** A found place gives its sound, a checked fact and a golden beam. Add a journal, eight badges, four ready mixes, rain and snow, a mixer, a postcard with a real picture of the flight, and a link that carries the whole mix without a server.

**5. Design.** Deep brand green, dark glass panels, large confident typography, few words. The city is the hero and the interface stays quiet. Use a font with an open licence that supports Kazakh.

**6. For everyone.** Kazakh, Russian and English. Phones from 320 px, portrait and landscape. Keyboard access, screen reader labels, reduced motion. Progress is saved in the browser.

**7. Engineering.** React 19 and Vite. Keep the flight model independent of React and of the map. No backend, no API keys, no tracking. Credit every data source.

**8. Done means:**
- the flight is smooth on an ordinary laptop, and the picture softens by itself on a slower one;
- nothing is cut off in any of the three languages;
- no weather server, no map, no WebGL, a broken link or damaged saved data never crash the app;
- sound starts only after the player presses Start, and mute is truly silent.

### My exact prompts

The project was made in a dialogue. These are the messages that shaped it, word for word and in order, with corrected spelling and a translation. The Almaty sound map was idea number 9 in a list suggested by the AI. The eagle game was its answer to my message 9.

| # | Word for word | Corrected | English |
|---|---|---|---|
| 1 | не дейді, бұл жаңа задача ше | Бұл жаңа тапсырмада не делінген? | What does this new assignment ask for? (with a screenshot) |
| 2 | Бізде дзайн стиль штрифтар бар сапалайн және жүз қырықтың. Ал сайтқа идеяны ойластыру креек деп ойлаймын ше | Бізде Sapaline мен JUZ40-тың дизайн стилі мен шрифттері бар. Ал сайттың идеясын ойластыру керек деп ойлаймын. | We have the design style and fonts of Sapaline and JUZ40. I think we need an idea for the site. |
| 3 | Идеялар ұсыншы маған тізімін | Маған идеялардың тізімін ұсыншы. | Give me a list of ideas. |
| 4 | алматы туралы не сайт ол | Алматы туралы сайт қандай болады? | What is the site about Almaty? |
| 5 | визуалын көрсете аласың ба | Визуалын көрсете аласың ба? | Can you show me how it would look? |
| 6 | үш тілде істе окей | Үш тілде жаса, жарай ма? | Make it in three languages, okay? |
| 7 | шынайы ете түсу керек деп ойлаймын | Шынайырақ ету керек деп ойлаймын. | I think it should be more realistic. |
| 8 | три д қылып | 3D қылып жаса. | Make it 3D. |
| 9 | Әуеннен де басқа қызық зат қосу керек секілді ше | Әуеннен бөлек тағы бір қызық нәрсе қосу керек сияқты. | Besides the tune, it needs something else interesting. |
| 10 | Иә, толық жаса | Иә, толық жаса. | Yes, build it fully. |
| 11 | че звук жоқ секілді ше | Дыбысы жоқ сияқты ғой. | There seems to be no sound. |
| 12 | дұрыс секілді бәрі шығарып даыйындап берші теза рада ридмимен бірге а то ноут қатып кетті ше | Бәрі дұрыс сияқты. README-мен бірге тез арада шығарып, дайындап берші, ноут қатып қалды. | It all looks right. Please release it quickly with the README, my laptop froze. |

## Data and licences

- Buildings, roads, water: [OpenFreeMap](https://openfreemap.org) © [OpenMapTiles](https://www.openmaptiles.org/), data from [OpenStreetMap](https://www.openstreetmap.org/copyright) (ODbL)
- Satellite image: [EOxCloudless](https://cloudless.eox.at) by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2024), used under its terms for non-commercial and university projects (CC BY-NC-SA 4.0). **Because of it this project is non-commercial.**
- Relief: [Terrain Tiles](https://registry.opendata.aws/terrain-tiles), SRTM data courtesy of the U.S. Geological Survey
- Weather and air quality: [Weather data by Open-Meteo.com](https://open-meteo.com/) (CC BY 4.0)
- Font: [Golos Text](https://github.com/googlefonts/golos-text) (SIL Open Font License 1.1)

## Sources of the facts

Wikipedia: [Almaty Tower](https://en.wikipedia.org/wiki/Almaty_Tower), [Abai Monument](https://ru.wikipedia.org/wiki/Памятник_Абаю_Кунанбаеву_(Алма-Ата)), [Ascension Cathedral](https://en.wikipedia.org/wiki/Ascension_Cathedral,_Almaty), [Green Bazaar](https://en.wikipedia.org/wiki/Green_Bazaar), [Panfilov Street](https://en.wikipedia.org/wiki/Panfilov_Street), [Almaly station](https://en.wikipedia.org/wiki/Almaly_(Almaty_Metro)), [Medeu](https://en.wikipedia.org/wiki/Medeu), [Shymbulak](https://en.wikipedia.org/wiki/Shymbulak), [Big Almaty Lake](https://en.wikipedia.org/wiki/Big_Almaty_Lake).
