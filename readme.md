# 15 Puzzle Game

A responsive browser-based implementation of the classic **15 Puzzle Game** built using **HTML, CSS, and Vanilla JavaScript**. The project focuses on modular JavaScript architecture, DOM manipulation, browser storage, and interactive gameplay without relying on any external libraries or frameworks.

---

## Features

* Interactive 15 Puzzle gameplay
* Solvable random puzzle generation
* Multiple board sizes (3×3, 4×4, 5×5)
* Difficulty levels (Easy, Medium, Hard)
* Move counter
* Real-time timer
* Local leaderboard using Browser LocalStorage
* Keyboard controls (Arrow Keys)
* Responsive design for desktop and mobile browsers
* Modular JavaScript codebase using ES Modules

---

## Technologies Used

* HTML5
* CSS3
* Vanilla JavaScript (ES6 Modules)
* Browser LocalStorage

---

## Project Structure

```text
15-puzzle/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── script.js
│   ├── board.js
│   ├── game.js
│   ├── timer.js
│   ├── leaderboard.js
│   └── keyboard.js
│
└── assets/
```

---

## How to Run

Since the project uses JavaScript ES Modules, opening `index.html` directly in the browser may not work because of module loading restrictions.

Run the project using a local development server.

### Option 1 (Recommended)

Use **VS Code Live Server**.

1. Install the Live Server extension.
2. Open the project folder.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

### Option 2

Use Python:

```bash
python -m http.server
```

or

```bash
python3 -m http.server
```

Then open:

```
http://localhost:8000
```

---

## Gameplay

1. Select the desired board size.
2. Choose a difficulty level.
3. Click **New Game**.
4. Arrange the numbered tiles into ascending order.
5. Complete the puzzle in the minimum possible time and moves.
6. Completed games are automatically stored in the local leaderboard.

---

## Keyboard Controls

| Key | Action                             |
| --- | ---------------------------------- |
| ↑   | Move tile below the empty space    |
| ↓   | Move tile above the empty space    |
| ←   | Move tile right of the empty space |
| →   | Move tile left of the empty space  |

---

## Project Highlights

* Random puzzle generation using valid moves to ensure every puzzle is solvable.
* Dynamic board generation supporting multiple puzzle dimensions.
* Persistent leaderboard using Browser LocalStorage.
* Modular architecture with separate modules for rendering, game logic, timing, leaderboard management, and keyboard input.

---

## Future Improvements

* Touch swipe controls
* Custom victory modal
* Tile movement animations
* Image-based puzzle mode
* Sound effects

---

## License

This project is developed for educational purposes.
