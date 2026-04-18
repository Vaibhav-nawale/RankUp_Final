# 🚀 Rank - Up: Prototype Documentation

## 1. Prototype Overview
The Rank - Up prototype is a fully functioning **Web Application**. The core UI framework, state management, and real-time multiplayer features (via Firebase) are successfully implemented. Users can log in, navigate the application, play multiple interactive mini-games to earn XP, chat with friends in real-time, and view their standing on a global live leaderboard. The prototype serves as a highly polished vertical slice demonstrating the gamified competitive exam prep concept.

## 2. Implemented Features
* **Authentication & Profiles:** User login, customizable avatars, and achievement tracking.
* **Gamified Dashboard:** Real-time XP tracking, daily challenges, and dynamic level-up progress bars.
* **Interactive Games Hub (Fully Playable):**
  * *Rapid Fire Battle:* Multiple Choice Questions testing speed and accuracy.
  * *Memory Matrix:* Concept-matching card game.
  * *Logic Flow Puzzle:* Drag-and-drop algorithm builder.
  * *Syntax Sniper:* Code debugging mini-game.
  * *Architecture Builder:* Visual system design connector.
* **Real-Time Socials:** Live 1-on-1 chat, friend requests, and online status indicators.
* **Global Leaderboard:** Live ranking system driven by user XP.
* **Doubts Platform:** A forum to post exam-related questions and provide answers.

## 3. Modules / Screens Description
* **Exam Selection:** The onboarding screen where users select their target exam track (e.g., GATE CSE).
* **Dashboard:** The central hub. Displays current rank, daily score, daily challenge progress, and recommended modules.
* **Games Hub:** A visually distinct cyberpunk module where users select specific mini-games filtered by subject domains.
* **Leaderboard:** A scrollable, real-time ranked list of all platform users based on total XP.
* **Doubts Forum:** A Q&A section where users can submit questions with bounties, and others can answer.
* **Friends & Chat:** A sidebar to manage connections and a main panel for persistent, real-time messaging.
* **Profile:** Displays the user's specific stats, streak, bio, and unlocked premium achievement badges.

## 4. User Flow
1. **Launch:** The user opens the web application and selects their target exam (e.g., GATE CSE).
2. **Onboarding:** The user enters the Dashboard and observes their current Level 1 status and 0 XP.
3. **Training:** The user clicks on the Games Hub, selects "Data Structures", and plays *Memory Matrix*.
4. **Progression:** Upon completing the game, XP is immediately granted. The top navigation bar instantly reflects the new XP and potential level-ups.
5. **Socializing:** The user navigates to the Friends tab, adds a peer by username, and sends a chat message discussing the puzzle.
6. **Competition:** The user checks the Leaderboard to verify their new rank.

## 6. Demo Instructions
1. Clone the repository and run it using a local development server (e.g., VS Code Live Server or `npx serve .`).
2. Enter the platform through the `exam-selection.html` page.
3. Click "Continue to dashboard" on an available track (like GATE CSE).
4. Try playing a game: Click **Games Hub** -> **Rapid Fire Battle** and answer the MCQs to earn XP.
5. Test the Real-time Database: Open the app in two different browser windows/incognito mode, add each other as friends, and send a chat message to see it appear instantly.

## 7. Limitations
* **Static Question Banks:** Currently, the questions for the mini-games are hardcoded in the frontend JavaScript (`games.js`) rather than fetched dynamically from a backend database.
* **Local Session Auth:** While Firebase handles real-time data syncing, complex secure authentication (OAuth) is currently mocked or relies on simple username mapping for demonstration speed.

## 8. Future Improvements
* **AI Integration:** Dynamically generate infinite unique questions and logic puzzles using an LLM.
* **Live Multiplayer PvP:** Allow two friends to compete in a *Rapid Fire Battle* simultaneously in real-time.
* **Detailed Analytics:** Track exactly which subjects a user is failing and adapt the game difficulty automatically.

## 9. Known Issues
* Occasional UI layout shifts on extremely small mobile screens (below 350px width).
* Animations may cause brief repaints on older low-end devices due to heavy glassmorphism filters.
