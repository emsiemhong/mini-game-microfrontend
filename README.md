# 🎮 Catch The Fruit — Micro-Frontend Mini Game (Iframe Architecture)

This project demonstrates micro-frontend architecture using an iframe.
The game runs as an independently developed application (game-app) and is
embedded inside a host UI which manages the global score.

## Key Micro-Frontend Concepts Shown:
- Independent deployment of the game and the host UI
- Cross-application communication using `window.postMessage`
- UI and logic isolation (host and game do not share code)
- Real-time integration of iframe micro-app events into host UI state

## Technologies:
- HTML, CSS, JavaScript
- Canvas API
- Iframe + postMessage communication
