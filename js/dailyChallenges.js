// dailyChallenges.js
// This file contains a collection of daily JavaScript challenges.
// It is kept separate as per your request.
// Only 3 are exported, randomly chosen on page load.

const ALL_CHALLENGES = [
  { id: 'dc1', title: 'Bug Bounty', subject: 'debugging', xp: 150, done: false, icon: '🐞' },
  { id: 'dc2', title: 'Guess the Output', subject: 'quiz', xp: 100, done: false, icon: '🧠' },
  { id: 'dc3', title: 'Algorithmic Sprint', subject: 'algo', xp: 200, done: false, icon: '⏱️' },
  { id: 'dc4', title: 'Clean Code Refactor', subject: 'refactor', xp: 180, done: false, icon: '🧹' },
  { id: 'dc5', title: 'DOM Mini-Boss', subject: 'dom', xp: 250, done: false, icon: '🎨' },
  { id: 'dc6', title: 'Syllabus Scavenger', subject: 'reading', xp: 120, done: false, icon: '📖' },
  { id: 'dc7', title: 'Regex Crossword', subject: 'regex', xp: 300, done: false, icon: '🧩' },
  { id: 'dc8', title: 'Array Master', subject: 'coding', xp: 140, done: false, icon: '🛠️' },
  { id: 'dc9', title: 'Promise Chains', subject: 'async', xp: 160, done: false, icon: '⚡' }
];

// Simple array shuffle using Fisher-Yates
function shuffleArray(array) {
  let curId = array.length;
  while (0 !== curId) {
    let randId = Math.floor(Math.random() * curId);
    curId -= 1;
    let tmp = array[curId];
    array[curId] = array[randId];
    array[randId] = tmp;
  }
  return array;
}

// Exported state
export let currentDailyChallenges = [];

const STORAGE_KEY = "rankup_daily_challenges";

export function refreshChallenges() {
  currentDailyChallenges = shuffleArray([...ALL_CHALLENGES]).map(c => ({...c})).slice(0, 3);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(currentDailyChallenges));
}

export function completeAChallenge() {
  const notDone = currentDailyChallenges.find(c => !c.done);
  if (notDone) {
    notDone.done = true;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(currentDailyChallenges));
    return notDone.xp;
  }
  return 0;
}

function loadChallenges() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      currentDailyChallenges = JSON.parse(saved);
    } catch (e) {
      refreshChallenges();
    }
  } else {
    refreshChallenges();
  }
}

// Initialize on load
loadChallenges();
