# 🚀 Rank - Up: Gamified Competitive Exam Prep

Rank - Up is a highly interactive, cyberpunk-themed learning platform designed to make competitive exam preparation engaging, addictive, and effective through gamification.

## 🎯 Problem Statement
Preparing for rigorous competitive exams (GATE, JEE, NEET, etc.) is often tedious, isolating, and overwhelmingly theoretical. Students frequently experience burnout, lack of motivation, and struggle to develop high-speed practical problem-solving skills under pressure.

## 💡 Solution
Rank - Up transforms the learning experience into an immersive, cyberpunk-style game. By integrating core exam concepts into rapid-fire battles, memory matrices, and logic puzzles, the platform keeps students engaged through streaks, global leaderboards, and peer-to-peer competition, making studying feel like leveling up in a video game.

## ✨ Features
* **🎮 Gamified Learning Hub:** Master concepts through interactive mini-games like *Rapid Fire Battle*, *Memory Matrix*, *Syntax Sniper*, and *Architecture Builder*.
* **📈 Dynamic Dashboard:** Track your daily streaks, XP, level progression, and daily challenges in a stunning glassmorphic interface.
* **🏆 Global Ranks:** Compete on real-time leaderboards to see where you stand among top players.
* **💬 Doubts Platform:** A community-driven forum to post questions and collaboratively solve complex problems.
* **🎖 Achievement Vault:** Unlock premium badges and showcase your expertise in specific domains.
* **👥 Friends & Real-Time Chat:** Add friends, see who's online, and communicate instantly through the integrated chat system.

## 🛠️ Tech Stack
* **Frontend:** HTML5, CSS3 (Custom Glassmorphism, Advanced Animations), Vanilla JavaScript (ES6 Modules)
* **Backend / Services:** Firebase Realtime Database (for chat and friend synchronization)
* **Design Pattern:** Component-based Vanilla JS rendering

## 📂 Project Structure
```text
├── anti/                   # Core application logic and styles
│   ├── dashboard.js        # Dashboard rendering & animations
│   ├── games.js            # Interactive game modules
│   ├── profile.js          # User profile and achievements
│   ├── friends.js          # Friends list and real-time chat
│   ├── doubts.js           # Community doubts platform
│   ├── leaderboard.js      # Global ranking system
│   ├── state.js            # Global state management
│   ├── firebaseSetup.js    # Firebase initialization and services
│   └── style.css           # Advanced cyberpunk UI styles
├── index.html              # Main application entry point
├── exam-selection.html     # Exam track selection portal
└── styles.css              # Base global styles
```

## 🚀 How to Run

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/rank-up.git
   cd rank-up
   ```

2. **Start a local development server**
   Since the project uses ES6 Modules, you must run it via a local web server (opening the HTML file directly in the browser will cause CORS errors).
   
   *Using VS Code:* Install the "Live Server" extension and click "Go Live" on `index.html`.
   
   *Using Python:*
   ```bash
   python -m http.server 3000
   ```
   
   *Using Node.js:*
   ```bash
   npx serve .
   ```

3. **Open the App**
   Navigate to `http://localhost:3000` (or the port provided by your server) in your browser.

## 📸 Screenshots
*(Replace the placeholder links below with actual images of your project)*

![Dashboard View](https://via.placeholder.com/800x400.png?text=Cyberpunk+Dashboard)
*The main gamified dashboard tracking XP and daily challenges.*

![Games Hub](https://via.placeholder.com/800x400.png?text=Games+Hub)
*The Games Hub featuring Rapid Fire Battle, Memory Matrix, and more.*

## 🔄 User Flow / Workflow
1. **Onboarding:** User selects their target exam track (e.g., GATE CSE, JEE Main).
2. **Dashboard:** User lands on the main dashboard, reviews daily challenges, and checks their current level and streak.
3. **Training:** User navigates to the Games Hub to practice specific subjects via interactive mini-games.
4. **Social & Competition:** User checks the Global Ranks, adds friends, and asks questions in the Doubts Platform.
5. **Progression:** Earning XP unlocks new levels and badges, continuously motivating the user.

## 🔮 Future Scope
* **AI-Generated Questions:** Integrate an LLM API to dynamically generate infinite variations of coding and aptitude questions.
* **Multiplayer Battles:** Implement real-time 1v1 PvP battles using WebSockets.
* **Mobile App:** Wrap the responsive web app in React Native or Flutter for native iOS/Android distribution.
* **Detailed Analytics:** Provide heatmaps and weak-point analysis to help students focus on specific sub-topics.

## 👥 Team Members
* **Vaibhav Nawale** - Full Stack Developer / UI Designer
* **Ayush Matkar** - Backend Developer
* **Bhakti Udage** - Content/Data Engineer
* **Shweta Pawar** - Fronted Developer
