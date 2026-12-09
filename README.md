# Resident Evil: Turn-Based Combat Clone

A browser-based, turn-based survival horror mini-game inspired by **Resident Evil**. Play as **Grace**, equipped with the **Requiem** handgun and **Green Herbs**, to survive a tense encounter against an **Alpha Zombie**.

![Game Screenshot](./screenshots/gameplay.png)
*(Tip: Save a screenshot of your game inside a `screenshots` folder named `gameplay.png`, or remove this line until you add one!)*

---

## Features

- **Turn-Based Combat Loop:** Timed shooting sequences and delayed enemy counterattacks powered by React `useEffect` and `setTimeout`.
- **Animated Survival-Horror HUD:** Dark tactical interface featuring smooth CSS-transition health bars, status banners, and responsive button locking during active turns.
- **Resource Management:** Manage limited **Requiem** ammo (12 rounds) and **Green Herbs** (`+15 HP` healing) to outlast the Alpha Zombie.
- **Persistent Battle Log:** Automatically saves and restores combat history in the browser using `localStorage`, complete with a one-click log clear and battle reset.

---

## Tech Stack

- **Frontend:** React (Hooks: `useState`, `useEffect`)
- **Styling:** Custom CSS3 (Flexbox, CSS Transitions, Tactical Dark Theme)
- **Storage:** Browser `localStorage` API

---

## How to Run Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   ```
2. **Navigate to the project folder:**
   ```bash
   cd YOUR-REPO-NAME
   ```
3. **Install dependencies and start the dev server:**
   ```bash
   npm install
   npm run dev
   ```

---

## Version History

- **`v1.0.0`** — Core turn-based combat logic, ammo/healing mechanics, button locking, and `localStorage` persistence.
- **`v2.0.0`** — Survival-horror UI overhaul with animated health bars, tactical HUD layout, and polished button states.
