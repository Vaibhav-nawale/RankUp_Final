import { syncUserToFirestore, syncDoubtsToFirestore, syncChatsToFirestore, syncFriendsListToFirestore } from './firebaseSetup.js';

const defaultState = {
  tab: "login",
  user: null,
  profileUser: null,
  xpPopup: null,
  popupKey: 0,
  stats: null,
  achievements: [],
  notifications: [],

  // Game state
  quiz: {
    subject: "Aptitude",
    difficulty: "Medium",
    question: null,
    loading: false,
    selected: null,
    answered: false,
    timer: 30,
    combo: 0,
    score: 0,
    totalQ: 0,
    sessionDone: false,
    sessionXP: 0,
  },

  // Users Mock DB fallback
  users: [
    { username: "arjun", name: "Arjun S.", xp: 9840, level: 24, avatar: "A", streak: 21 },
    { username: "priya", name: "Priya M.", xp: 9120, level: 23, avatar: "P", streak: 18 },
    { username: "rohan", name: "Rohan K.", xp: 8760, level: 22, avatar: "R", streak: 15 },
    { username: "sneha", name: "Sneha P.", xp: 6980, level: 18, avatar: "S", streak: 9 },
  ],

  friendUsernames: ["priya", "rohan", "sneha"],
  activeFriend: "priya",
  friendChats: {},

  // Doubts Feed fallback
  doubts: [
    { id: 101, title: "How to derive the Schrödinger equation?", content: "I'm struggling with the step from the wave function to the time-independent form. Any tips?", subject: "Physics", author: "quantum_wiz", upvotes: 42, answers: 5, timestamp: Date.now() - 3600000 },
    { id: 102, title: "Difference between React state and props?", content: "Can someone explain when to use which? I'm building a simple counter app.", subject: "CS", author: "frontend_dev", upvotes: 28, answers: 12, timestamp: Date.now() - 7200000 },
    { id: 103, title: "Organic Chemistry: SN1 vs SN2 mechanisms", content: "What are the key factors that favor SN2 over SN1? Steric hindrance seems important.", subject: "Chemistry", author: "chem_king", upvotes: 15, answers: 3, timestamp: Date.now() - 10800000 }
  ],
};

const savedDB = localStorage.getItem("rankup_db");
const savedState = savedDB ? JSON.parse(savedDB) : {};

function removeLegacyPassword(user) {
  if (!user) return user;
  const { password, ...safeUser } = user;
  return safeUser;
}

export const state = {
  ...defaultState,
  ...savedState,
  user: removeLegacyPassword(savedState.user) || null,
  quiz: { ...defaultState.quiz, ...(savedState.quiz || {}) },
  users: (savedState.users || defaultState.users).map(removeLegacyPassword),
  stats: savedState.stats || defaultState.stats,
  achievements: savedState.achievements || defaultState.achievements,
  notifications: savedState.notifications || defaultState.notifications,
  friendUsernames: savedState.friendUsernames || defaultState.friendUsernames,
  activeFriend: savedState.activeFriend || defaultState.activeFriend,
  friendChats: { ...defaultState.friendChats, ...(savedState.friendChats || {}) },
  doubts: savedState.doubts || defaultState.doubts,
};

// Force safe tab routing on refresh
if (state.user) {
  state.tab = savedState.tab !== "login" ? (savedState.tab || "dashboard") : "dashboard";
} else {
  state.tab = "login";
}

state.xpPopup = null;

let saveTimeout = null;
export function saveDatabase() {
  localStorage.setItem("rankup_db", JSON.stringify(state));

  if (state.user?.uid) {
    if (saveTimeout) clearTimeout(saveTimeout);
    saveTimeout = setTimeout(() => {
      syncUserToFirestore(state.user).catch(console.error);
      syncDoubtsToFirestore(state.doubts).catch(console.error);
      syncChatsToFirestore(state.friendChats, state.user.uid).catch(console.error);
      syncFriendsListToFirestore(state.friendUsernames, state.user.uid).catch(console.error);
    }, 1500);
  }
}

export function getLevelInfo(xp) {
  const level = Math.floor(xp / 500) + 1;
  const levelXP = xp % 500;
  const nextLevelXP = 500;
  const xpPct = (levelXP / nextLevelXP) * 100;
  return { level, levelXP, nextLevelXP, xpPct };
}
