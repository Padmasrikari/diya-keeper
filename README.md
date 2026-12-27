# 🪔 Diya Keeper: The Festival of Lights

### A Strategic 2D Game Inspired by the Indian Festival of Diwali

<p align="center">
  <strong>Keep the lights alive. Protect the neighbourhood. Celebrate Diwali.</strong>
</p>

---

## 🌟 Project Overview

**Diya Keeper: The Festival of Lights** is an original 2D browser-based strategy game inspired by the Indian festival of Diwali.

Diwali, widely celebrated as the Festival of Lights, symbolizes the victory of light over darkness. During this celebration, people illuminate their homes and neighbourhoods with traditional oil lamps known as diyas.

In Diya Keeper, a mysterious magical wind threatens to extinguish the lamps illuminating a traditional Indian neighbourhood.

The player takes on the responsibility of protecting these flames until the evening aarti. Through strategic decisions, limited resources, and careful planning, players must keep as many diyas burning as possible.

Unlike conventional festival games that focus on collecting objects or completing simple tasks, Diya Keeper introduces a strategy-based survival mechanic where players must balance wind protection, oil management, and flame restoration.

## 🎯 Project Objectives

- Create an interactive gaming experience inspired by Indian cultural traditions.
- Represent the significance of light through engaging gameplay.
- Introduce strategic decision-making through environmental challenges.
- Encourage resource management and planning.
- Combine traditional festival elements with modern browser-based game development.
- Create an accessible game that runs directly in a web browser.

## 🎮 Play the Game

**Live Demo:** https://padmasrikari.github.io/diya-keeper/

*The game is hosted using GitHub Pages.*

## ✨ Key Features

- **Four Progressive Levels:** Experience increasingly challenging environments and wind conditions.
- **Dynamic Wind System:** Anticipate wind gusts through visual warnings and protect vulnerable lamps.
- **Strategic Clay Covers:** Protect diyas from wind and wind spirits, while managing limited airflow.
- **Limited Oil Resources:** Refill lamps strategically to prevent their flames from disappearing.
- **Flame Transfer Mechanic:** Relight extinguished diyas using nearby burning lamps.
- **Wind Spirits:** Encounter magical spirits that threaten the flames.
- **Environmental Protection:** Use pillars to create natural wind shelters.
- **Animated Rangoli:** Watch the rangoli gradually bloom as more lamps remain illuminated.
- **Scoring System:** Earn points through survival, resource conservation, and successful completion.
- **Sound Effects:** Enjoy procedurally generated audio using the Web Audio API.
- **High Score Tracking:** Save your best score locally in the browser.
- **Responsive Interface:** Play using mouse, keyboard, or touch controls.

## 🕹️ Gameplay and Mechanics

### 1. Protect the Diyas

Each level contains several diyas distributed across three lanes.

Every diya has:
- Flame intensity.
- Oil level.
- Air supply.
- Protection status.

The objective is to maintain at least half of the diyas until the aarti.

### 2. Wind Gusts

Wind gusts periodically attack different lanes.

Players receive a visual warning approximately 1.6 seconds before the wind arrives.

The player must identify the threatened lane and select an appropriate defensive strategy.

### 3. Clay Cover

Clay covers protect diyas against incoming wind and wind spirits.

However, covering a diya restricts its airflow.

Therefore, players must decide when to protect a lamp and when to remove its cover.

### 4. Oil Management

Each diya gradually consumes oil.

Players receive a limited number of oil refills during each level.

Oil must be distributed carefully to prevent important flames from extinguishing.

Unused oil contributes additional points.

### 5. Pass the Flame

Players can transfer a flame from a nearby burning diya to an extinguished diya.

This mechanic helps restore lamps without requiring an additional oil refill.

However, the receiving diya must meet the flame-transfer conditions.

### 6. Wind Spirits

Magical wind spirits appear from the second level onward.

They move towards vulnerable diyas and threaten their flames.

Players can scatter these spirits by clicking them twice.

### 7. Pillars and Environmental Protection

Pillars provide shelter to diyas positioned downwind.

Players can use these environmental elements to plan their defensive strategy.

## 🏆 Levels and Progression

The game contains four progressively challenging levels.

| Level | Name | Duration | Challenge |
|---|---|---:|---|
| 1 | Courtyard Evening | 40 seconds | Introduction to wind and basic protection |
| 2 | Balcony Breeze | 50 seconds | Introduction of wind spirits |
| 3 | Rooftop Gale | 60 seconds | Stronger wind and simultaneous gusts |
| 4 | The Great Aandhi | 70 seconds | Maximum difficulty and resource management |

Each level introduces additional diyas, stronger wind conditions, and more challenging survival situations.

Successfully completing a level unlocks the next stage.

## ⭐ Scoring System

The scoring system rewards both survival and efficient resource management.

| Achievement | Points |
|---|---:|
| Each lit diya per second | 5 points |
| Each diya remaining lit at completion | 100 points |
| Each unused oil refill | 50 points |
| Saving every diya | 1,000 bonus points |

The highest score is stored locally using browser localStorage.

Players can replay levels to improve their performance.

## 🎛️ Controls

The game supports mouse, touch, and keyboard interaction.

| Key | Action |
|---|---|
| 1 | Select Clay Cover |
| 2 | Select Oil |
| 3 | Select Pass Flame |
| Arrow Keys | Select a diya |
| Space | Use selected tool |
| P / Esc | Pause or Resume |
| M | Toggle Sound |
| R | Restart Level |
| Mouse Click / Touch | Interact with game elements |

## 🛠️ Technology Stack

The project uses lightweight web technologies without requiring a separate game engine.

| Technology | Purpose |
|---|---|
| HTML5 | Game structure and interface |
| CSS3 | Styling, layout and responsive design |
| JavaScript | Gameplay logic and interactions |
| HTML Canvas API | 2D graphics and animations |
| Web Audio API | Procedurally generated sound effects |
| LocalStorage API | Persistent high-score storage |
| Google Fonts | Festival-inspired typography |
| GitHub | Source code management |
| GitHub Pages | Public game deployment |

### Why These Technologies?

HTML5 Canvas provides a lightweight environment for rendering the game.

Vanilla JavaScript handles the game loop, player input, environmental events, scoring, and level progression.

Using these technologies eliminates the need for complicated installations, external game engines, or backend infrastructure.

## 🏗️ System Architecture

The game follows a lightweight client-side architecture.

**Game Architecture:**

1. **Presentation Layer**
   - HTML-based interface.
   - CSS styling.
   - Canvas-based rendering.

2. **Game Logic Layer**
   - Level management.
   - Diya state management.
   - Wind simulation.
   - Resource management.
   - Collision and interaction handling.
   - Scoring and progression.

3. **Input Layer**
   - Mouse interactions.
   - Touch interactions.
   - Keyboard controls.

4. **Audio Layer**
   - Web Audio API.
   - Sound effects.
   - Volume and mute controls.

5. **Storage Layer**
   - Browser LocalStorage.
   - Best-score persistence.

The game operates entirely in the browser and does not require a backend server.

## 📁 Project Structure

```text
diya-keeper/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   └── game.js
│
├── assets/
│   └── favicon.svg
│
├── screenshots/
│
├── README.md
│
└── LICENSE
```

### File Descriptions

- `index.html` – Contains the game interface, screens, buttons, and canvas.
- `css/style.css` – Defines the visual appearance, layout, typography, and responsive styling.
- `js/game.js` – Implements gameplay mechanics, level progression, rendering, scoring, user input, and sound.
- `assets/favicon.svg` – Contains the game favicon.
- `screenshots/` – Intended for game screenshots.
- `README.md` – Project documentation.
- `LICENSE` – MIT License.

## 💻 Installation and Setup

The game does not require any build tools or package installations.

### Prerequisites

- A modern web browser.
- Git (optional).
- A code editor such as Visual Studio Code (recommended).

### Method 1: Run Directly

1. Clone the repository:

```bash
git clone https://github.com/Padmasrikari/diya-keeper.git
```

2. Navigate to the project directory:

```bash
cd diya-keeper
```

3. Open `index.html` in your browser.

### Method 2: Run Using a Local Server

For a local development server, execute:

```bash
python -m http.server 8000
```

Open the following address in your browser:

```text
http://localhost:8000
```

## 🌐 Deployment

The project is deployed using GitHub Pages.

### Deployment Steps

1. Create a public GitHub repository.
2. Upload the project files to the repository root.
3. Navigate to **Settings → Pages**.
4. Select **Deploy from a branch**.
5. Choose the `main` branch.
6. Select the `/ (root)` directory.
7. Save the configuration.
8. Wait for GitHub Pages to publish the website.

The deployed game can be accessed through:

https://padmasrikari.github.io/diya-keeper/

## 🎨 Design Philosophy

The visual design draws inspiration from traditional Indian Diwali celebrations.

The interface uses:
- Deep purple backgrounds representing the evening atmosphere.
- Golden and warm orange tones representing diya flames.
- Traditional Indian-inspired typography.
- Glowing flame effects.
- Rangoli-inspired decorative elements.
- A festive neighbourhood environment.

The objective is to create an atmosphere that connects the gameplay experience with the cultural significance of Diwali.

## 💡 Innovation and Originality

The central innovation of Diya Keeper is its combination of environmental survival and strategic resource management.

Instead of treating diyas as simple collectible objects, the game makes each diya an element that requires continuous attention.

The following mechanics contribute to its originality:

- Predictive wind warnings that encourage planning.
- A trade-off between wind protection and airflow.
- Limited oil resources that require prioritization.
- Flame transfer between neighbouring lamps.
- Environmental shelter through pillars.
- Magical wind spirits that introduce additional threats.
- Visual rangoli progression based on successful lamp survival.

These elements make the festival theme an essential part of the gameplay rather than merely a decorative background.

## 🔮 Future Enhancements

Potential future improvements include:

- Additional festival-inspired neighbourhood environments.
- More interactive environmental obstacles.
- Additional power-ups and defensive tools.
- New wind patterns and weather conditions.
- Global leaderboards.
- More detailed player statistics.
- Additional visual effects and animations.
- Expanded accessibility options.
- Additional levels and difficulty modes.

## 👩‍💻 Developer

**Padmasrikari Davu**

B.Tech – Computer Science and Engineering (AI & ML)

GitHub: [@Padmasrikari](https://github.com/Padmasrikari)

## 🙏 Credits and Acknowledgements

- Developed by Padmasrikari Davu.
- AI assistance: Claude by Anthropic.
- Typography: Yatra One and Mukta from Google Fonts.
- Game graphics and animations are rendered programmatically using HTML Canvas and CSS.
- Sound effects are synthesized using the Web Audio API.

The project is inspired by the cultural traditions and celebrations of Diwali.

## 📜 License

This project is distributed under the MIT License.

See the [LICENSE](LICENSE) file for details.

---

<p align="center">
  🪔 <strong>Keep the flames alive. Let the neighbourhood shine!</strong> 🪔
</p>
