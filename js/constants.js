// ── CONSTANTS ──────────────────────────────────────────────────────────────
export const SUBJECTS = [
  { id: "apt", label: "Aptitude", icon: "🧮", color: "#00f5d4", nodes: 12, unlocked: 8 },
  { id: "reason", label: "Reasoning", icon: "🧠", color: "#f72585", nodes: 10, unlocked: 6 },
  { id: "verbal", label: "Verbal", icon: "📖", color: "#ffd60a", nodes: 8, unlocked: 8 },
  { id: "ds", label: "Data Structures", icon: "🌳", color: "#7b2fff", nodes: 15, unlocked: 4 },
  { id: "algo", label: "Algorithms", icon: "⚙️", color: "#ff6d00", nodes: 14, unlocked: 3 },
  { id: "dbms", label: "DBMS", icon: "🗄️", color: "#06d6a0", nodes: 9, unlocked: 5 },
];

export const BADGES = [
  // Consistency & Streaks
  { id: 1, icon: "🌱", label: "First Steps", earned: true, desc: "Completed your first daily challenge" },
  { id: 2, icon: "🔥", label: "3-Day Spark", earned: true, desc: "Maintained a 3-day continuous login streak" },
  { id: 3, icon: "☄️", label: "7-Day Streak", earned: true, desc: "Practiced 7 days in a row" },
  { id: 4, icon: "🌋", label: "30-Day Inferno", earned: false, desc: "Practiced 30 days in a row" },
  
  // Skill & Accuracy
  { id: 5, icon: "🎯", label: "Sharpshooter", earned: true, desc: "Answered 10 questions correctly in a row" },
  { id: 6, icon: "⚡", label: "Speed Demon", earned: true, desc: "Answered 10 questions under 10s each" },
  { id: 7, icon: "🌟", label: "Perfect Week", earned: false, desc: "100% accuracy for 7 days" },
  { id: 8, icon: "🧩", label: "Regex Whisperer", earned: false, desc: "Complete 10 Regex challenges perfectly" },

  // Exploration & Subjects
  { id: 9, icon: "📖", label: "Bookworm", earned: true, desc: "Completed 10 syllabus reading modules" },
  { id: 10, icon: "🛠️", label: "Bug Squasher", earned: false, desc: "Successfully solve 5 debugging challenges" },
  { id: 11, icon: "🧠", label: "Brain Master", earned: false, desc: "Complete all Reasoning nodes" },
  { id: 12, icon: "🧮", label: "Polymath", earned: false, desc: "Unlock at least 50% nodes in every subject" },
  { id: 13, icon: "👨‍💻", label: "Code Weaver", earned: false, desc: "Complete 10 Algorithmic Sprint challenges" },
  { id: 14, icon: "🛡️", label: "DOM Defender", earned: false, desc: "Pass 5 DOM Manipulation mini-bosses" },

  // Social & Competitive
  { id: 15, icon: "🏆", label: "Top 10 Contender", earned: false, desc: "Break into the top 10 on the Global Leaderboard" },
  { id: 16, icon: "👑", label: "Top Ranker", earned: false, desc: "Reach #1 on leaderboard" },
  { id: 17, icon: "⚔️", label: "Gladiator", earned: false, desc: "Win 50 Head-to-Head Battle Games" },
  { id: 18, icon: "💬", label: "Mentor", earned: false, desc: "Resolve 20 questions in the Doubts Platform" },
  { id: 19, icon: "🎓", label: "Grandmaster", earned: false, desc: "100% completion of all subject nodes" }
];

export const LEADERBOARD = [
  { rank: 1, name: "Arjun S.", xp: 9840, level: 24, avatar: "🦁", streak: 21 },
  { rank: 2, name: "Priya M.", xp: 9120, level: 23, avatar: "🐯", streak: 18 },
  { rank: 3, name: "Rohan K.", xp: 8760, level: 22, avatar: "🦊", streak: 15 },
  { rank: 4, name: "YOU", xp: 7430, level: 19, avatar: "⚡", streak: 12, isUser: true },
  { rank: 5, name: "Sneha P.", xp: 6980, level: 18, avatar: "🐺", streak: 9 },
  { rank: 6, name: "Kiran D.", xp: 6450, level: 17, avatar: "🦅", streak: 7 },
];

export const DAILY_CHALLENGES = [
  { id: "d1", title: "Aptitude Boss", subject: "apt", xp: 150, done: true, icon: "🧮" },
  { id: "d2", title: "Reasoning Raid", subject: "reason", xp: 120, done: false, icon: "🧠" },
  { id: "d3", title: "Code Sprint", subject: "ds", xp: 200, done: false, icon: "💻" },
];
