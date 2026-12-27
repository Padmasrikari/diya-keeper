# Diya Keeper: The Festival of Lights

A 2D canvas strategy game about keeping a neighbourhood's Diwali lamps burning through a magical wind.

## Gameplay
Each level lasts until the aarti. End with at least half the diyas lit to win.

| Mechanic | Trade-off |
|---|---|
| Wind gusts (warned 1.6 s ahead) | Decide which lane to defend |
| Clay cover | Blocks wind and spirits, but the flame runs out of air |
| Oil | Limited; unused pots score 50 each |
| Pass the flame | Relights a diya from a lit, uncovered neighbour |
| Pillars | Shelter the diya downwind |
| Wind spirits | Click twice to scatter |

Four levels add more diyas, stronger wind, spirits and twin gusts. A rangoli blooms as more lamps stay lit.

**Scoring:** 5 per lit diya per second, 100 per diya lit at the end, 50 per unused oil, 1000 for saving all. The best score is stored in `localStorage`.

**Controls:** click or tap; 1–3 tool, arrows select, Space use, P/Esc pause, M mute, R restart.

## Tech stack
HTML5, CSS3, vanilla JavaScript, Canvas API, Web Audio API. No build step or backend. Google Fonts is optional (system fallbacks).

## Run locally
Open `index.html`, or run `python -m http.server` and visit http://localhost:8000.

## Project structure
    index.html         screens and controls
    css/style.css      interface styling
    js/game.js         levels, rules, rendering, input, sound
    assets/favicon.svg icon

## Deploy to GitHub Pages
1. Create a public repository, for example `diya-keeper`.
2. In this folder:

        git init
        git add .
        git commit -m "Add Diya Keeper"
        git branch -M main
        git remote add origin https://github.com/YOUR-USERNAME/diya-keeper.git
        git push -u origin main

3. Open Settings > Pages, choose "Deploy from a branch", then `main` and `/ (root)`, and save.
4. After a few minutes, play at `https://YOUR-USERNAME.github.io/diya-keeper/`.

## Credits
Created by Padmasrikari Davu with AI assistance (Claude by Anthropic). Art is drawn in code and sounds are synthesised. Fonts: Yatra One and Mukta (Google Fonts, OFL).

## License
MIT, see [LICENSE](LICENSE).
