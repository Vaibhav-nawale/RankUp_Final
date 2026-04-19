import { state } from './state.js';
import { completeAChallenge } from './dailyChallenges.js';
import { gateSubjects, gateBank, memoryPairs, logicPuzzles, syntaxPuzzles, archPuzzles } from './gamesData.js';

// Inject Games CSS safely
if (!document.getElementById("games-css")) {
  const style = document.createElement("style");
  style.id = "games-css";
  style.innerHTML = `
    .mcq-option { display: block; width: 100%; padding: 16px 20px; margin-bottom: 12px; background: rgba(255,255,255,0.05); border: 2px solid rgba(255,255,255,0.1); border-radius: 12px; text-align: left; font-size: 1.05rem; cursor: pointer; color: white; transition: 0.2s; }
    .mcq-option:hover { background: rgba(0,245,212,0.1); border-color: var(--cyan); }
    .mcq-option.correct { background: rgba(0, 245, 212, 0.2); border-color: var(--cyan); }
    .mcq-option.wrong { background: rgba(247, 37, 133, 0.2); border-color: var(--pink); }

    /* Premium Gamified Cards */
    .game-hub-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px; margin-top: 20px; margin-bottom: 40px; }
    .game-card { background: rgba(0, 0, 0, 0.5); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); border: 1px solid rgba(0, 245, 212, 0.3); border-top: 2px solid rgba(0, 245, 212, 0.8); border-radius: 20px; padding: 30px 24px; text-align: center; transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1); position: relative; overflow: hidden; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6), inset 0 0 20px rgba(0, 245, 212, 0.1); display: flex; flex-direction: column; align-items: center; justify-content: center; z-index: 10; cursor: pointer; }
    .game-card:hover { transform: translateY(-10px) scale(1.05); border-color: rgba(0, 245, 212, 1); box-shadow: 0 20px 50px rgba(0, 245, 212, 0.3), inset 0 0 40px rgba(0, 245, 212, 0.2); z-index: 20; background: rgba(0, 0, 0, 0.6); backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px); }
    .game-card::before { content: ''; position: absolute; top: -50%; left: -50%; width: 200%; height: 200%; background: radial-gradient(circle at top, rgba(0, 245, 212, 0.15), transparent 70%); pointer-events: none; z-index: -1; transition: opacity 0.4s; opacity: 0.5; }
    .game-card:hover::before { opacity: 1; background: radial-gradient(circle at top, rgba(255, 190, 11, 0.2), transparent 70%); }
    .game-title { font-size: 1.25rem; font-weight: 800; color: white; margin-bottom: 8px; font-family: var(--font); text-shadow: 0 2px 4px rgba(0,0,0,0.8); }
    .game-desc { font-size: 0.85rem; color: rgba(255,255,255,0.9); line-height: 1.5; font-family: var(--mono); text-shadow: 0 1px 3px rgba(0,0,0,0.8); }
    
    /* Advanced Cyber Core Animations */
    .core-wrap { position: relative; width: 140px; height: 140px; margin: 20px auto 30px; display: flex; align-items: center; justify-content: center; perspective: 1000px; }
    .core-hub { position: relative; z-index: 5; font-size: 3rem; filter: drop-shadow(0 0 10px var(--cyan)); animation: float-hub 3s ease-in-out infinite; transition: 0.3s; width: 80px; height: 80px; display: flex; align-items: center; justify-content: center; }
    .core-ring { position: absolute; top: 0; left: 0; width: 100%; height: 100%; border-radius: 50%; transform-style: preserve-3d; transition: 0.3s; }
    .r1 { border: 3px solid rgba(0, 245, 212, 0.4); border-top-color: var(--cyan); animation: spin-ring1 4s linear infinite; }
    .r2 { border: 2px dashed rgba(247, 37, 133, 0.4); border-right-color: var(--pink); animation: spin-ring2 6s linear infinite; width: 120%; height: 120%; top: -10%; left: -10%; opacity: 0.7; }
    .r3 { border: 2px dotted rgba(255, 190, 11, 0.3); animation: spin-ring3 10s linear infinite; width: 140%; height: 140%; top: -20%; left: -20%; opacity: 0.5; }
    
    .game-card:hover .core-hub { filter: drop-shadow(0 0 30px white); transform: scale(1.15); }
    .game-card:hover .r1 { border-color: rgba(0, 245, 212, 1); animation-duration: 2s; box-shadow: 0 0 20px var(--cyan); }
    .game-card:hover .r2 { border-color: var(--pink); border-right-color: transparent; animation-duration: 3s; opacity: 1; }
    .game-card:hover .r3 { opacity: 0.8; animation-duration: 5s; box-shadow: inset 0 0 20px var(--yellow); border-color: var(--yellow); }

    .style-pink .core-hub { filter: drop-shadow(0 0 10px var(--pink)); }
    .style-pink .r1 { border-color: rgba(247, 37, 133, 0.4); border-top-color: var(--pink); }
    .style-pink:hover .r1 { border-color: rgba(247, 37, 133, 1); box-shadow: 0 0 15px var(--pink); }

    .style-yellow .core-hub { filter: drop-shadow(0 0 10px var(--yellow)); }
    .style-yellow .r1 { border-color: rgba(255, 190, 11, 0.4); border-top-color: var(--yellow); }
    .style-yellow:hover .r1 { border-color: rgba(255, 190, 11, 1); box-shadow: 0 0 15px var(--yellow); }

    .style-purple .core-hub { filter: drop-shadow(0 0 10px #8338ec); }
    .style-purple .r1 { border-color: rgba(131, 56, 236, 0.4); border-top-color: #8338ec; }
    .style-purple:hover .r1 { border-color: rgba(131, 56, 236, 1); box-shadow: 0 0 15px #8338ec; }

    .core-hub img { width: 100%; height: 100%; object-fit: contain; filter: drop-shadow(0 0 8px var(--cyan)); transition: 0.3s; transform: scale(1.4); }
    .game-card:hover .core-hub img { filter: drop-shadow(0 0 25px white); transform: scale(1.6); }
    .style-pink .core-hub img { filter: drop-shadow(0 0 8px var(--pink)); }
    .style-yellow .core-hub img { filter: drop-shadow(0 0 8px var(--yellow)); }
    .style-purple .core-hub img { filter: drop-shadow(0 0 8px #8338ec); }

    @keyframes float-hub { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
    @keyframes spin-ring1 { 0% { transform: rotateX(60deg) rotateY(0deg); } 100% { transform: rotateX(60deg) rotateY(360deg); } }
    @keyframes spin-ring2 { 0% { transform: rotateX(0deg) rotateY(60deg); } 100% { transform: rotateX(360deg) rotateY(60deg); } }
    @keyframes spin-ring3 { 0% { transform: rotateZ(0deg) rotateX(70deg); } 100% { transform: rotateZ(360deg) rotateX(70deg); } }

    .memory-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin: 30px auto; max-width: 640px; perspective: 1000px; }
    .mem-card { height: 100px; cursor: pointer; position: relative; transform-style: preserve-3d; transition: transform 0.5s; }
    .mem-card.flipped { transform: rotateY(180deg); }
    .mem-card-face { position: absolute; width: 100%; height: 100%; backface-visibility: hidden; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 0.85rem; padding: 10px; text-align: center; border: 2px solid rgba(255,255,255,0.1); }
    .mem-front { background: rgba(0,0,0,0.4); text-shadow: 0 0 10px rgba(0,245,212,0.5); font-size: 2rem; color: var(--cyan); }
    .mem-back { background: rgba(0,245,212,0.15); transform: rotateY(180deg); border-color: var(--cyan); color: white; }
    .mem-card.matched .mem-back { background: rgba(0,245,212,0.4); border-color: white; box-shadow: 0 0 15px rgba(0,245,212,0.5); }
    @media (max-width: 600px) { .memory-grid { grid-template-columns: repeat(3, 1fr); } .mem-card { height: 80px; font-size: 0.7rem; } }

    .logic-shell { max-width: 980px; margin: 0 auto; }
    .logic-topbar { display: flex; justify-content: space-between; gap: 14px; align-items: center; margin-bottom: 18px; font-family: var(--mono); flex-wrap: wrap; }
    .logic-board { display: grid; grid-template-columns: minmax(260px, 0.9fr) minmax(300px, 1.1fr); gap: 18px; align-items: start; }
    .logic-panel { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.09); border-radius: 12px; padding: 18px; }
    .logic-panel-title { color: var(--yellow); font-family: var(--mono); font-size: 0.78rem; margin-bottom: 12px; text-transform: uppercase; }
    .logic-prompt { color: rgba(255,255,255,0.72); line-height: 1.5; margin-bottom: 16px; }
    .logic-block-bank, .logic-flow { display: flex; flex-direction: column; gap: 10px; }
    .logic-block { width: 100%; border: 1px solid rgba(0,245,212,0.28); background: rgba(0,245,212,0.08); color: white; border-radius: 8px; padding: 12px 14px; text-align: left; cursor: grab; font-family: var(--mono); font-size: 0.85rem; line-height: 1.35; }
    .logic-block:active { cursor: grabbing; }
    .logic-slot { min-height: 58px; border: 1px dashed rgba(255,255,255,0.18); background: rgba(0,0,0,0.22); border-radius: 8px; display: grid; grid-template-columns: 34px 1fr; align-items: stretch; overflow: hidden; }
    .logic-slot.over { border-color: var(--cyan); background: rgba(0,245,212,0.07); }
    .logic-slot-num { display: flex; align-items: center; justify-content: center; color: var(--cyan); border-right: 1px solid rgba(255,255,255,0.08); font-family: var(--mono); }
    .logic-slot-body { min-width: 0; display: flex; align-items: center; padding: 8px; color: rgba(255,255,255,0.42); font-size: 0.85rem; }
    .logic-slot .logic-block { cursor: pointer; border-color: rgba(247,37,133,0.24); background: rgba(247,37,133,0.08); }
    .logic-actions { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 16px; }
    .logic-feedback { margin-top: 14px; color: rgba(255,255,255,0.72); line-height: 1.5; }
    .logic-feedback.good { color: var(--cyan); }
    .logic-feedback.bad { color: var(--pink); }

    .syntax-shell { max-width: 940px; margin: 0 auto; }
    .syntax-topbar { display: flex; justify-content: space-between; gap: 14px; align-items: center; margin-bottom: 18px; font-family: var(--mono); flex-wrap: wrap; }
    .syntax-panel { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,190,11,0.18); border-radius: 12px; padding: 20px; }
    .syntax-title { color: var(--yellow); font-family: var(--mono); font-size: 0.8rem; margin-bottom: 10px; text-transform: uppercase; }
    .syntax-prompt { color: rgba(255,255,255,0.74); line-height: 1.5; margin-bottom: 16px; }
    .syntax-code { display: flex; flex-direction: column; gap: 8px; margin-top: 14px; }
    .syntax-line { display: grid; grid-template-columns: 42px 1fr; width: 100%; border: 1px solid rgba(255,255,255,0.08); background: rgba(0,0,0,0.24); color: white; border-radius: 8px; padding: 0; text-align: left; cursor: crosshair; overflow: hidden; font-family: var(--mono); }
    .syntax-line:hover { border-color: rgba(255,190,11,0.5); background: rgba(255,190,11,0.08); }
    .syntax-line-num { display: flex; align-items: center; justify-content: center; color: var(--yellow); border-right: 1px solid rgba(255,255,255,0.08); padding: 12px 0; }
    .syntax-line-text { padding: 12px 14px; line-height: 1.45; }
    .syntax-line.correct-shot { border-color: var(--cyan); background: rgba(0,245,212,0.12); }
    .syntax-line.wrong-shot { border-color: var(--pink); background: rgba(247,37,133,0.12); }
    .syntax-feedback { margin-top: 16px; line-height: 1.5; color: rgba(255,255,255,0.74); }
    .syntax-feedback.good { color: var(--cyan); }
    .syntax-feedback.bad { color: var(--pink); }
    .syntax-actions { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 18px; }

    .arch-shell { max-width: 980px; margin: 0 auto; }
    .arch-topbar { display: flex; justify-content: space-between; gap: 14px; align-items: center; margin-bottom: 18px; font-family: var(--mono); flex-wrap: wrap; }
    .arch-panel { background: rgba(255,255,255,0.03); border: 1px solid rgba(131,56,236,0.22); border-radius: 12px; padding: 20px; }
    .arch-title { color: #a071ff; font-family: var(--mono); font-size: 0.82rem; margin-bottom: 10px; text-transform: uppercase; }
    .arch-prompt { color: rgba(255,255,255,0.74); line-height: 1.5; margin-bottom: 18px; }
    .arch-board { display: grid; grid-template-columns: minmax(220px, 1fr) minmax(180px, 0.85fr) minmax(220px, 1fr); gap: 14px; align-items: stretch; }
    .arch-column { display: flex; flex-direction: column; gap: 10px; }
    .arch-node { width: 100%; min-height: 58px; border: 1px solid rgba(255,255,255,0.09); background: rgba(0,0,0,0.24); color: white; border-radius: 8px; padding: 12px 14px; text-align: left; cursor: pointer; font-family: var(--mono); line-height: 1.35; }
    .arch-node:hover { border-color: rgba(131,56,236,0.58); background: rgba(131,56,236,0.1); }
    .arch-node.selected { border-color: var(--cyan); background: rgba(0,245,212,0.11); box-shadow: 0 0 0 1px rgba(0,245,212,0.22); }
    .arch-node.connected { border-color: rgba(0,245,212,0.32); }
    .arch-map { border: 1px dashed rgba(255,255,255,0.12); border-radius: 8px; padding: 12px; min-height: 100%; background: rgba(0,0,0,0.16); }
    .arch-map-title { color: rgba(255,255,255,0.5); font-family: var(--mono); font-size: 0.72rem; margin-bottom: 10px; text-transform: uppercase; }
    .arch-link { display: flex; align-items: center; justify-content: space-between; gap: 8px; border: 1px solid rgba(131,56,236,0.18); border-radius: 8px; padding: 9px 10px; margin-bottom: 8px; color: rgba(255,255,255,0.78); background: rgba(131,56,236,0.07); font-size: 0.82rem; }
    .arch-link span { min-width: 0; overflow-wrap: anywhere; }
    .arch-remove { border: 0; background: rgba(247,37,133,0.16); color: var(--pink); border-radius: 8px; padding: 4px 8px; cursor: pointer; }
    .arch-feedback { margin-top: 16px; line-height: 1.5; color: rgba(255,255,255,0.74); }
    .arch-feedback.good { color: var(--cyan); }
    .arch-feedback.bad { color: var(--pink); }
    .arch-actions { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 18px; }
    @media (max-width: 800px) { .logic-board, .arch-board { grid-template-columns: 1fr; } }
  `;
  document.head.appendChild(style);
}

let logicRender = null;

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function shuffle(items) {
  return [...items].sort(() => 0.5 - Math.random());
}

// =======================
// DATABASE MOCKS IMPORTED
// =======================

// =======================
// RENDERERS
// =======================
export function renderGames(render) {
  logicRender = render;

  const bgHTML = `
    <style>
      .theme-games::before {
        background-image: url('https://t4.ftcdn.net/jpg/02/98/90/73/240_F_298907359_ciqlDb1SVxmr3PIv5wKcYqZ1rvsX7E8a.jpg') !important;
        background-position: center !important;
        background-size: cover !important;
        background-attachment: fixed !important;
        animation: none !important;
      }
      .theme-games::after {
        background: rgba(0, 0, 0, 0.25) !important;
      }
    </style>
  `;

  if (state.activeGame === 'battle') return bgHTML + renderBattleGame();
  if (state.activeGame === 'memory') return bgHTML + renderMemoryGame();
  if (state.activeGame === 'logic') return bgHTML + renderLogicGame();
  if (state.activeGame === 'syntax') return bgHTML + renderSyntaxGame();
  if (state.activeGame === 'arch') return bgHTML + renderArchGame();

  // 1. Subject Selection Screen
  if (!state.activeGameSubject) {
    return bgHTML + `
      <div class="section-header">
        <div class="section-title">📚 Select <span class="accent">Training Domain</span></div>
        <div style="font-size: 0.8rem; color: var(--yellow)">GATE Syllabus - Target your weaknesses</div>
      </div>
      <div class="game-hub-grid">
        ${gateSubjects.map(sub => `
          <div class="game-card stagger-in" data-action="launch-subject" data-subject="${sub.id}" style="cursor: pointer; position: relative;">
            <div class="core-wrap">
              <div class="core-ring r3"></div>
              <div class="core-ring r2"></div>
              <div class="core-ring r1"></div>
              <div class="core-hub"><img src="${sub.icon}" alt="${sub.name}"></div>
            </div>
            <div class="game-title">${sub.name}</div>
            <div class="game-desc">${sub.desc}</div>
            <div style="margin-top: 16px; color: var(--cyan); font-weight: bold; font-family: var(--mono); font-size: 0.8rem;">ENTER FOLDER -></div>
          </div>
        `).join("")}
      </div>
    `;
  }

  // 2. Game Selection Hub (Targeted Subject)
  const subjectObj = gateSubjects.find(s => s.id === state.activeGameSubject);
  return bgHTML + `
    <div class="section-header" style="align-items: flex-start; flex-direction: column; gap: 8px;">
      <button class="btn btn-ghost" data-action="back-subject" style="font-size: 0.75rem; padding: 4px 10px;">← ALL DOMAINS</button>
      <div class="section-title">${subjectObj.icon} ${subjectObj.name} <span class="accent">Module</span></div>
      <div style="font-size: 0.8rem; color: var(--yellow)">Games filtered strictly for ${subjectObj.name} preparation.</div>
    </div>

    <div class="game-hub-grid">
      <!-- Game 1 -->
      <div class="game-card stagger-in style-yellow" data-action="launch-battle" style="animation-delay: 0.1s;">
        <div class="core-wrap"><div class="core-ring r3"></div><div class="core-ring r2"></div><div class="core-ring r1"></div><div class="core-hub"><img src="https://img.icons8.com/fluency/256/flash-on.png" alt="Battle"></div></div>
        <div class="game-title">Rapid Fire Battle</div>
        <div class="game-desc">Test your speed against AI-generated MCQs specific to ${subjectObj.name}.</div>
        <div style="margin-top: 16px; color: var(--cyan); font-weight: bold; font-family: var(--mono); font-size: 0.8rem;">START RUN -></div>
      </div>

      <!-- Game 2 -->
      <div class="game-card stagger-in" style="border-color: rgba(0, 245, 212, 0.2); animation-delay: 0.2s;" data-action="launch-memory">
        <div class="core-wrap"><div class="core-ring r3"></div><div class="core-ring r2"></div><div class="core-ring r1"></div><div class="core-hub"><img src="https://img.icons8.com/fluency/256/sd.png" alt="Memory"></div></div>
        <div class="game-title" style="color: var(--cyan)">Memory Matrix</div>
        <div class="game-desc">Match ${subjectObj.name} computational concepts and core formulas under pressure.</div>
        <div style="margin-top: 16px; color: var(--cyan); font-weight: bold; font-family: var(--mono); font-size: 0.8rem;">START RUN -></div>
      </div>

      <!-- Game 3 -->
      <div class="game-card stagger-in style-pink" style="border-color: rgba(247, 37, 133, 0.2); animation-delay: 0.3s;" data-action="launch-game" data-game="logic">
        <div class="core-wrap"><div class="core-ring r3"></div><div class="core-ring r2"></div><div class="core-ring r1"></div><div class="core-hub"><img src="https://img.icons8.com/fluency/256/puzzle.png" alt="Logic"></div></div>
        <div class="game-title" style="color: var(--pink)">Logic Flow Puzzle</div>
        <div class="game-desc">Drag and drop code blocks to build working algorithms for ${subjectObj.name}.</div>
        <div style="margin-top: 16px; color: var(--pink); font-weight: bold; font-family: var(--mono); font-size: 0.8rem;">PLAY PUZZLE -></div>
      </div>

      <!-- Game 4 -->
      <div class="game-card stagger-in style-yellow" style="border-color: rgba(255, 190, 11, 0.2); animation-delay: 0.4s;" data-action="launch-game" data-game="syntax">
        <div class="core-wrap"><div class="core-ring r3"></div><div class="core-ring r2"></div><div class="core-ring r1"></div><div class="core-hub"><img src="https://img.icons8.com/fluency/256/target.png" alt="Syntax"></div></div>
        <div class="game-title" style="color: var(--yellow)">Syntax Sniper</div>
        <div class="game-desc">Hunt down compilation errors and bugs in complex ${subjectObj.name} theory blocks.</div>
        <div style="margin-top: 16px; color: var(--yellow); font-weight: bold; font-family: var(--mono); font-size: 0.8rem;">START HUNT -></div>
      </div>

      <!-- Game 5 -->
      <div class="game-card stagger-in style-purple" style="border-color: rgba(131, 56, 236, 0.2); animation-delay: 0.5s;" data-action="launch-game" data-game="arch">
        <div class="core-wrap"><div class="core-ring r3"></div><div class="core-ring r2"></div><div class="core-ring r1"></div><div class="core-hub"><img src="https://img.icons8.com/fluency/256/blueprint.png" alt="Arch"></div></div>
        <div class="game-title" style="color: #8338ec">Architecture Builder</div>
        <div class="game-desc">Visually connect components to pass ${subjectObj.name} simulation tests.</div>
        <div style="margin-top: 16px; color: #8338ec; font-weight: bold; font-family: var(--mono); font-size: 0.8rem;">BUILD SYSTEM -></div>
      </div>
    </div>
  `;
}

// --- BATTLE MCQ GAME ---
let battleTimerId = null;

function startBattleTimer(renderFn) {
  const g = state.battleState;
  if (!g || g.isOver || g.feedbackStatus) return;
  g.timeLeft = 5;
  clearInterval(battleTimerId);
  battleTimerId = setInterval(() => {
    const g = state.battleState;
    if (!g || g.isOver || g.feedbackStatus) {
      clearInterval(battleTimerId);
      return;
    }
    g.timeLeft--;
    if (g.timeLeft <= 0) {
      clearInterval(battleTimerId);
      g.feedbackStatus = "timeup";
      g.selectedAns = null;
      renderFn();
      setTimeout(() => proceedToNextBattleQuestion(renderFn), 2500);
    } else {
      renderFn();
    }
  }, 1000);
}

function proceedToNextBattleQuestion(renderFn) {
  const g = state.battleState;
  if (!g || g.isOver) return;
  g.feedbackStatus = null;
  g.selectedAns = null;
  g.currentQuestionIndex++;

  if (g.currentQuestionIndex >= g.total) {
    g.isOver = true;
    if (state.user) {
      state.user.xp += g.xpEarned;
      if (g.score >= Math.ceil(g.total / 2)) {
        const extraXp = completeAChallenge();
        state.user.xp += extraXp;
        if (extraXp > 0) state.xpPopup = `+${extraXp} Challenge Bonus!`;
      }
    }
  } else {
    g.currentQuestion = g.questions[g.currentQuestionIndex];
    startBattleTimer(renderFn);
  }
  renderFn();
}

function renderBattleGame() {
  const g = state.battleState;

  if (g.isOver || !g.currentQuestion) {
    return `
      <div class="card" style="text-align: center; padding: 40px; max-width: 500px; margin: 0 auto;">
        ${!g.currentQuestion && !g.isOver ? `<h3 style="color: var(--pink)">No questions available for this module yet!</h3><p style="opacity:0.7">Ask the dataset team to add more.</p>` : `
        <h2 style="color: var(--yellow); margin-bottom: 10px; font-size: 2rem;">BATTLE COMPLETE</h2>
        <div style="font-size: 4rem; margin: 20px 0;">⚡</div>
        <p style="font-size: 1.2rem; margin-bottom: 10px">Total Earned: <span style="color: var(--cyan); font-weight: bold">${g.xpEarned} XP</span></p>
        <p style="opacity: 0.7; margin-bottom: 30px">Correct: ${g.score} / ${g.total}</p>`}
        <button class="btn btn-primary" data-action="exit-game" style="font-size: 1.1rem; padding: 12px 30px">Return to Module</button>
      </div>
    `;
  }

  const q = g.currentQuestion;
  return `
    <div style="max-width: 600px; margin: 0 auto; text-align: center;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; font-family: var(--mono);">
        <div style="color: var(--yellow)">⚡ ${g.xpEarned} XP</div>
        <div style="color: ${g.timeLeft <= 2 ? 'var(--pink)' : 'var(--cyan)'}; font-weight: bold; font-size: 1.5rem; text-shadow: 0 0 10px currentColor;">⏱ ${g.timeLeft}s</div>
        <div style="color: var(--pink)">Q ${g.currentQuestionIndex + 1}/${g.total}</div>
      </div>

      <div class="card" style="padding: 30px; text-align: left;">
        <h3 style="margin-bottom: 24px; font-size: 1.3rem; line-height: 1.5">${q.q}</h3>
        <div>
          ${q.options.map(opt => {
    let btnStyle = "";
    if (g.feedbackStatus) {
      if (opt === q.ans) {
        btnStyle = "background: rgba(0, 255, 136, 0.2); border-color: var(--green); color: var(--green);";
      } else if (opt === g.selectedAns) {
        btnStyle = "background: rgba(247, 37, 133, 0.2); border-color: var(--pink); text-decoration: line-through; color: var(--pink);";
      } else {
        btnStyle = "opacity: 0.3;";
      }
    }
    return `
            <button class="mcq-option" ${g.feedbackStatus ? "disabled" : ""} style="${btnStyle}" data-action="answer-mcq" data-val="${opt}">
               ${opt}
            </button>
            `;
  }).join("")}
        </div>
        ${g.feedbackStatus ? `
          <div class="stagger-in" style="margin-top: 20px; text-align: center; font-weight: bold; font-size: 1.2rem; font-family: var(--mono); color: ${g.feedbackStatus === 'correct' ? 'var(--green)' : g.feedbackStatus === 'wrong' ? 'var(--pink)' : 'var(--yellow)'}">
             ${g.feedbackStatus === 'correct' ? '✅ Correct! +100 XP' : g.feedbackStatus === 'wrong' ? '❌ Wrong Answer Locked.' : '⏳ Time Expired!'}
          </div>
        ` : ''}
      </div>
      <button class="btn btn-ghost" data-action="exit-game" style="margin-top: 20px">← Abort Code</button>
    </div>
  `;
}

// --- MEMORY MATRIX GAME ---
function renderMemoryGame() {
  const m = state.memoryState;

  if (m.deck.length === 0) {
    return `
      <div class="card" style="text-align: center; padding: 40px; max-width: 500px; margin: 0 auto; border-color: var(--pink);">
        <h3 style="color: var(--pink)">No memory cards available for this module yet!</h3>
        <button class="btn btn-primary" data-action="exit-game" style="margin-top: 20px;">Return to Module</button>
      </div>
    `;
  }

  if (m.matchedCount === m.deck.length && m.deck.length > 0) {
    return `
      <div class="card" style="text-align: center; padding: 40px; max-width: 500px; margin: 0 auto; border-color: var(--cyan);">
        <h2 style="color: var(--cyan); margin-bottom: 10px; font-size: 2rem;">MATRIX CLEARED</h2>
        <div style="font-size: 4rem; margin: 20px 0;">🎴</div>
        <p style="font-size: 1.2rem; margin-bottom: 10px">Total Earned: <span style="color: var(--cyan); font-weight: bold">${m.deck.length * 25} XP</span></p>
        <p style="opacity: 0.7; margin-bottom: 30px">Concepts effectively locked into memory.</p>
        <button class="btn btn-primary" data-action="exit-game" style="font-size: 1.1rem; padding: 12px 30px">Complete Training</button>
      </div>
    `;
  }

  return `
    <div style="max-width: 640px; margin: 0 auto; text-align: center;">
      <div style="display: flex; justify-content: space-between; font-family: var(--mono);">
        <div style="color: var(--yellow)">⚡ Matrix Activated</div>
        <div style="color: var(--cyan)">Matched Pairs: ${m.matchedCount / 2} / ${m.deck.length / 2}</div>
      </div>
      
      <div class="memory-grid">
        ${m.deck.map((card, idx) => {
    const isFlipped = m.flipped.includes(idx) || m.matched.includes(idx);
    const isMatched = m.matched.includes(idx);
    return `
            <div class="mem-card ${isFlipped ? 'flipped' : ''} ${isMatched ? 'matched' : ''}" data-action="flip-card" data-idx="${idx}">
              <div class="mem-card-face mem-front">?</div>
              <div class="mem-card-face mem-back">${card.term}</div>
            </div>
          `;
  }).join("")}
      </div>
      <button class="btn btn-ghost" data-action="exit-game" style="margin-top: 10px">← Abort Code</button>
    </div>
  `;
}

function renderLogicGame() {
  const l = state.logicState;

  if (!l || !l.puzzles || l.puzzles.length === 0) {
    return `
      <div class="card" style="text-align: center; padding: 40px; max-width: 520px; margin: 0 auto; border-color: var(--pink);">
        <h3 style="color: var(--pink)">No logic puzzles available for this module yet!</h3>
        <p style="opacity:0.7; margin-top: 10px;">Try General Aptitude, Algorithms, or DSA for the first live puzzle set.</p>
        <button class="btn btn-primary" data-action="exit-game" style="margin-top: 20px;">Return to Module</button>
      </div>
    `;
  }

  if (l.isComplete) {
    return `
      <div class="card" style="text-align: center; padding: 40px; max-width: 540px; margin: 0 auto; border-color: var(--cyan);">
        <h2 style="color: var(--cyan); margin-bottom: 10px; font-size: 2rem;">LOGIC FLOW CLEARED</h2>
        <div style="font-size: 4rem; margin: 20px 0;">ðŸ§©</div>
        <p style="font-size: 1.2rem; margin-bottom: 10px">Total Earned: <span style="color: var(--cyan); font-weight: bold">${l.xpEarned} XP</span></p>
        <p style="opacity: 0.7; margin-bottom: 30px">Puzzles solved: ${l.solvedCount} / ${l.puzzles.length}</p>
        <button class="btn btn-primary" data-action="exit-game" style="font-size: 1.1rem; padding: 12px 30px">Complete Training</button>
      </div>
    `;
  }

  const puzzle = l.puzzles[l.currentPuzzleIndex];
  const placedIds = l.slots.filter(Boolean);
  const remainingBlocks = l.blocks.filter(block => !placedIds.includes(block.id));
  const filledCount = placedIds.length;
  const feedbackClass = l.feedbackType === "good" ? "good" : l.feedbackType === "bad" ? "bad" : "";

  return `
    <div class="logic-shell">
      <div class="logic-topbar">
        <button class="btn btn-ghost" data-action="exit-game" style="font-size: 0.75rem; padding: 4px 10px;">â† MODULE</button>
        <div style="color: var(--yellow)">âš¡ ${l.xpEarned} XP earned</div>
        <div style="color: var(--cyan)">Puzzle ${l.currentPuzzleIndex + 1}/${l.puzzles.length}</div>
      </div>

      <div class="logic-board">
        <div class="logic-panel">
          <div class="logic-panel-title">${escapeHtml(puzzle.title)}</div>
          <div class="logic-prompt">${escapeHtml(puzzle.prompt)}</div>
          <div class="logic-panel-title">Available Blocks</div>
          <div class="logic-block-bank">
            ${remainingBlocks.length ? remainingBlocks.map(block => `
              <button class="logic-block" draggable="true" data-action="drag-logic-block" data-block="${block.id}">
                ${escapeHtml(block.text)}
              </button>
            `).join("") : `<div style="color: rgba(255,255,255,0.45); font-size: 0.9rem;">All blocks are in the flow.</div>`}
          </div>
        </div>

        <div class="logic-panel">
          <div class="logic-panel-title">Build The Flow</div>
          <div class="logic-flow">
            ${puzzle.answer.map((_, idx) => {
    const block = l.blocks.find(item => item.id === l.slots[idx]);
    return `
                <div class="logic-slot" data-action="drop-logic-slot" data-slot="${idx}">
                  <div class="logic-slot-num">${idx + 1}</div>
                  <div class="logic-slot-body">
                    ${block ? `
                      <button class="logic-block" draggable="true" data-action="drag-logic-block" data-block="${block.id}" title="Click to remove this block">
                        ${escapeHtml(block.text)}
                      </button>
                    ` : `Drop block here`}
                  </div>
                </div>
              `;
  }).join("")}
          </div>

          <div class="logic-actions">
            <button class="btn btn-primary" data-action="check-logic" ${filledCount === puzzle.answer.length ? "" : "disabled"}>Check Flow</button>
            <button class="btn btn-ghost" data-action="reset-logic">Reset</button>
            ${l.lastSolved ? `<button class="btn btn-primary" data-action="next-logic">Next Puzzle</button>` : ""}
          </div>

          ${l.feedback ? `<div class="logic-feedback ${feedbackClass}">${escapeHtml(l.feedback)}</div>` : ""}
        </div>
      </div>
    </div>
  `;
}

function startLogicGame(render) {
  const subjectPuzzles = logicPuzzles.filter(p => p.sub === state.activeGameSubject);
  const puzzles = subjectPuzzles.length ? subjectPuzzles : logicPuzzles.filter(p => p.sub === "Aptitude");
  const activePuzzles = puzzles.map(puzzle => ({
    ...puzzle,
    blocks: shuffle(puzzle.blocks)
  }));
  const firstPuzzle = activePuzzles[0];

  state.logicState = {
    puzzles: activePuzzles,
    currentPuzzleIndex: 0,
    blocks: firstPuzzle ? firstPuzzle.blocks : [],
    slots: firstPuzzle ? Array(firstPuzzle.answer.length).fill(null) : [],
    attempts: 0,
    solvedCount: 0,
    xpEarned: 0,
    feedback: "",
    feedbackType: "",
    lastSolved: false,
    isComplete: false
  };

  state.activeGame = 'logic';
  render();
}

function loadLogicPuzzle(index) {
  const puzzle = state.logicState.puzzles[index];
  state.logicState.currentPuzzleIndex = index;
  state.logicState.blocks = puzzle ? shuffle(puzzle.blocks) : [];
  state.logicState.slots = puzzle ? Array(puzzle.answer.length).fill(null) : [];
  state.logicState.attempts = 0;
  state.logicState.feedback = "";
  state.logicState.feedbackType = "";
  state.logicState.lastSolved = false;
}

function placeLogicBlock(blockId, slotIndex) {
  const l = state.logicState;
  if (!l || l.lastSolved) return;

  l.slots = l.slots.map(id => id === blockId ? null : id);
  l.slots[slotIndex] = blockId;
  l.feedback = "";
  l.feedbackType = "";
}

function renderSyntaxGame() {
  const s = state.syntaxState;

  if (!s || !s.puzzles || s.puzzles.length === 0) {
    return `
      <div class="card" style="text-align: center; padding: 40px; max-width: 520px; margin: 0 auto; border-color: var(--yellow);">
        <h3 style="color: var(--yellow)">No sniper targets available for this module yet!</h3>
        <p style="opacity:0.7; margin-top: 10px;">Try General Aptitude, Algorithms, or DSA for the first live target set.</p>
        <button class="btn btn-primary" data-action="exit-game" style="margin-top: 20px;">Return to Module</button>
      </div>
    `;
  }

  if (s.isComplete) {
    return `
      <div class="card" style="text-align: center; padding: 40px; max-width: 540px; margin: 0 auto; border-color: var(--yellow);">
        <h2 style="color: var(--yellow); margin-bottom: 10px; font-size: 2rem;">SNIPER RUN COMPLETE</h2>
        <div style="font-size: 4rem; margin: 20px 0;">Target</div>
        <p style="font-size: 1.2rem; margin-bottom: 10px">Total Earned: <span style="color: var(--cyan); font-weight: bold">${s.xpEarned} XP</span></p>
        <p style="opacity: 0.7; margin-bottom: 30px">Targets cleared: ${s.solvedCount} / ${s.puzzles.length}</p>
        <button class="btn btn-primary" data-action="exit-game" style="font-size: 1.1rem; padding: 12px 30px">Complete Training</button>
      </div>
    `;
  }

  const puzzle = s.puzzles[s.currentPuzzleIndex];
  const feedbackClass = s.feedbackType === "good" ? "good" : s.feedbackType === "bad" ? "bad" : "";
  const isFinalTarget = s.currentPuzzleIndex === s.puzzles.length - 1;

  return `
    <div class="syntax-shell">
      <div class="syntax-topbar">
        <button class="btn btn-ghost" data-action="exit-game" style="font-size: 0.75rem; padding: 4px 10px;"><- MODULE</button>
        <div style="color: var(--yellow)">XP ${s.xpEarned}</div>
        <div style="color: var(--cyan)">Target ${s.currentPuzzleIndex + 1}/${s.puzzles.length}</div>
      </div>

      <div class="syntax-panel">
        <div class="syntax-title">${escapeHtml(puzzle.title)}</div>
        <div class="syntax-prompt">${escapeHtml(puzzle.prompt)}</div>
        <div class="syntax-code">
          ${puzzle.lines.map((line, idx) => {
    const shotClass = s.selectedLine === idx
      ? (idx === puzzle.bugLine ? "correct-shot" : "wrong-shot")
      : "";
    return `
              <button class="syntax-line ${shotClass}" data-action="select-syntax-line" data-line="${idx}" ${s.lastSolved ? "disabled" : ""}>
                <span class="syntax-line-num">${idx + 1}</span>
                <span class="syntax-line-text">${escapeHtml(line)}</span>
              </button>
            `;
  }).join("")}
        </div>

        ${s.feedback ? `<div class="syntax-feedback ${feedbackClass}">${escapeHtml(s.feedback)}</div>` : ""}

        <div class="syntax-actions">
          ${s.lastSolved ? `<button class="btn btn-primary" data-action="next-syntax">${isFinalTarget ? "Finish Run" : "Next Target"}</button>` : `<button class="btn btn-ghost" data-action="reset-syntax">Reset Shot</button>`}
        </div>
      </div>
    </div>
  `;
}

function startSyntaxGame(render) {
  const subjectPuzzles = syntaxPuzzles.filter(p => p.sub === state.activeGameSubject);
  const puzzles = subjectPuzzles.length ? subjectPuzzles : syntaxPuzzles.filter(p => p.sub === "Aptitude");

  state.syntaxState = {
    puzzles: shuffle(puzzles),
    currentPuzzleIndex: 0,
    selectedLine: null,
    attempts: 0,
    solvedCount: 0,
    xpEarned: 0,
    feedback: "",
    feedbackType: "",
    lastSolved: false,
    isComplete: false
  };

  state.activeGame = 'syntax';
  render();
}

function loadSyntaxPuzzle(index) {
  state.syntaxState.currentPuzzleIndex = index;
  state.syntaxState.selectedLine = null;
  state.syntaxState.attempts = 0;
  state.syntaxState.feedback = "";
  state.syntaxState.feedbackType = "";
  state.syntaxState.lastSolved = false;
}

function renderArchGame() {
  const a = state.archState;

  if (!a || !a.puzzles || a.puzzles.length === 0) {
    return `
      <div class="card" style="text-align: center; padding: 40px; max-width: 520px; margin: 0 auto; border-color: #8338ec;">
        <h3 style="color: #a071ff">No architecture boards available for this module yet!</h3>
        <p style="opacity:0.7; margin-top: 10px;">Try General Aptitude, Algorithms, or DSA for the first live builder set.</p>
        <button class="btn btn-primary" data-action="exit-game" style="margin-top: 20px;">Return to Module</button>
      </div>
    `;
  }

  if (a.isComplete) {
    return `
      <div class="card" style="text-align: center; padding: 40px; max-width: 540px; margin: 0 auto; border-color: #8338ec;">
        <h2 style="color: #a071ff; margin-bottom: 10px; font-size: 2rem;">SYSTEM BUILT</h2>
        <div style="font-size: 4rem; margin: 20px 0;">ARCH</div>
        <p style="font-size: 1.2rem; margin-bottom: 10px">Total Earned: <span style="color: var(--cyan); font-weight: bold">${a.xpEarned} XP</span></p>
        <p style="opacity: 0.7; margin-bottom: 30px">Boards cleared: ${a.solvedCount} / ${a.puzzles.length}</p>
        <button class="btn btn-primary" data-action="exit-game" style="font-size: 1.1rem; padding: 12px 30px">Complete Training</button>
      </div>
    `;
  }

  const puzzle = a.puzzles[a.currentPuzzleIndex];
  const feedbackClass = a.feedbackType === "good" ? "good" : a.feedbackType === "bad" ? "bad" : "";
  const linkCount = Object.keys(a.connections).length;
  const isFinalBoard = a.currentPuzzleIndex === a.puzzles.length - 1;

  return `
    <div class="arch-shell">
      <div class="arch-topbar">
        <button class="btn btn-ghost" data-action="exit-game" style="font-size: 0.75rem; padding: 4px 10px;"><- MODULE</button>
        <div style="color: #a071ff">XP ${a.xpEarned}</div>
        <div style="color: var(--cyan)">Board ${a.currentPuzzleIndex + 1}/${a.puzzles.length}</div>
      </div>

      <div class="arch-panel">
        <div class="arch-title">${escapeHtml(puzzle.title)}</div>
        <div class="arch-prompt">${escapeHtml(puzzle.prompt)}</div>

        <div class="arch-board">
          <div class="arch-column">
            <div class="arch-title">${escapeHtml(puzzle.leftTitle)}</div>
            ${puzzle.left.map(node => `
              <button class="arch-node ${a.selectedLeft === node.id ? "selected" : ""} ${a.connections[node.id] ? "connected" : ""}" data-action="select-arch-left" data-node="${node.id}">
                ${escapeHtml(node.text)}
              </button>
            `).join("")}
          </div>

          <div class="arch-map">
            <div class="arch-map-title">Connection Map</div>
            ${linkCount ? Object.entries(a.connections).map(([leftId, rightId]) => `
              <div class="arch-link">
                <span>${escapeHtml(getArchNodeText(puzzle.left, leftId))} -> ${escapeHtml(getArchNodeText(puzzle.right, rightId))}</span>
                ${a.lastSolved ? "" : `<button class="arch-remove" data-action="remove-arch-link" data-node="${leftId}">x</button>`}
              </div>
            `).join("") : `<div style="color: rgba(255,255,255,0.45); font-size: 0.85rem;">Select a left component, then choose its matching component.</div>`}
          </div>

          <div class="arch-column">
            <div class="arch-title">${escapeHtml(puzzle.rightTitle)}</div>
            ${puzzle.right.map(node => `
              <button class="arch-node ${Object.values(a.connections).includes(node.id) ? "connected" : ""}" data-action="select-arch-right" data-node="${node.id}">
                ${escapeHtml(node.text)}
              </button>
            `).join("")}
          </div>
        </div>

        ${a.feedback ? `<div class="arch-feedback ${feedbackClass}">${escapeHtml(a.feedback)}</div>` : ""}

        <div class="arch-actions">
          <button class="btn btn-primary" data-action="check-arch" ${linkCount === puzzle.left.length ? "" : "disabled"}>Run Simulation</button>
          ${a.lastSolved ? `<button class="btn btn-primary" data-action="next-arch">${isFinalBoard ? "Finish Build" : "Next Board"}</button>` : `<button class="btn btn-ghost" data-action="reset-arch">Reset Links</button>`}
        </div>
      </div>
    </div>
  `;
}

function getArchNodeText(nodes, id) {
  const node = nodes.find(item => item.id === id);
  return node ? node.text : id;
}

function startArchGame(render) {
  const subjectPuzzles = archPuzzles.filter(p => p.sub === state.activeGameSubject);
  const puzzles = subjectPuzzles.length ? subjectPuzzles : archPuzzles.filter(p => p.sub === "Aptitude");
  const activePuzzles = puzzles.map(puzzle => ({
    ...puzzle,
    left: shuffle(puzzle.left),
    right: shuffle(puzzle.right)
  }));

  state.archState = {
    puzzles: activePuzzles,
    currentPuzzleIndex: 0,
    selectedLeft: null,
    connections: {},
    attempts: 0,
    solvedCount: 0,
    xpEarned: 0,
    feedback: "",
    feedbackType: "",
    lastSolved: false,
    isComplete: false
  };

  state.activeGame = 'arch';
  render();
}

function loadArchPuzzle(index) {
  state.archState.currentPuzzleIndex = index;
  state.archState.selectedLeft = null;
  state.archState.connections = {};
  state.archState.attempts = 0;
  state.archState.feedback = "";
  state.archState.feedbackType = "";
  state.archState.lastSolved = false;
}

// =======================
// ACTIONS
// =======================
export function handleGamesAction(event, render) {
  const actionTarget = event.target.closest("[data-action]");
  if (!actionTarget) return;

  const action = actionTarget.dataset.action;

  // -- Subject Routing --
  if (action === "launch-subject") {
    state.activeGameSubject = actionTarget.dataset.subject;
    render();
  }
  if (action === "back-subject") {
    state.activeGameSubject = null;
    state.activeGame = null;
    render();
  }

  // -- Launch Logic Flow Puzzle --
  if (action === "launch-game" && actionTarget.dataset.game === "logic") {
    startLogicGame(render);
  }

  // -- Launch Syntax Sniper --
  if (action === "launch-game" && actionTarget.dataset.game === "syntax") {
    startSyntaxGame(render);
  }

  // -- Launch Architecture Builder --
  if (action === "launch-game" && actionTarget.dataset.game === "arch") {
    startArchGame(render);
  }

  // -- Launch Battle (Dynamic Subject) --
  if (action === "launch-battle") {
    const subjectQuestions = gateBank.filter(q => q.sub === state.activeGameSubject);
    const shuffled = [...subjectQuestions].sort(() => 0.5 - Math.random()).slice(0, 5); // Take up to 5

    state.battleState = {
      questions: shuffled,
      currentQuestionIndex: 0,
      currentQuestion: shuffled[0] || null,
      score: 0,
      total: shuffled.length,
      xpEarned: 0,
      isOver: false,
      timeLeft: 5,
      feedbackStatus: null,
      selectedAns: null
    };
    state.activeGame = 'battle';
    if (state.battleState.currentQuestion) {
      startBattleTimer(render);
    }
    render();
  }

  // -- Play Battle --
  if (action === "answer-mcq") {
    const ans = actionTarget.dataset.val;
    const g = state.battleState;
    if (g.feedbackStatus) return;

    g.selectedAns = ans;
    if (ans === g.currentQuestion.ans) {
      g.score++;
      g.xpEarned += 100;
      g.feedbackStatus = "correct";
    } else {
      g.feedbackStatus = "wrong";
    }

    clearInterval(battleTimerId);
    render();
    setTimeout(() => proceedToNextBattleQuestion(render), 2500);
    return;
  }

  // -- Launch Memory (Dynamic Subject) --
  if (action === "launch-memory") {
    const subjectPairs = memoryPairs.filter(p => p.sub === state.activeGameSubject);
    const deck = [...subjectPairs].sort(() => 0.5 - Math.random());
    state.memoryState = {
      deck,
      flipped: [],
      matched: [],
      matchedCount: 0,
      isChecking: false
    };
    state.activeGame = 'memory';
    render();
  }

  // -- Play Memory --
  if (action === "flip-card") {
    const m = state.memoryState;
    if (m.isChecking || m.deck.length === 0) return;
    const idx = parseInt(actionTarget.dataset.idx);

    if (m.flipped.includes(idx) || m.matched.includes(idx)) return;

    m.flipped.push(idx);

    if (m.flipped.length === 2) {
      m.isChecking = true;
      render(); // show second card

      const card1 = m.deck[m.flipped[0]];
      const card2 = m.deck[m.flipped[1]];

      setTimeout(() => {
        if (card1.match === card2.match) {
          // It's a match!
          m.matched.push(...m.flipped);
          m.matchedCount += 2;
          if (m.matchedCount === m.deck.length && state.user) {
            state.user.xp += (m.deck.length * 25); // Dynamic XP scaling
            const extraXp = completeAChallenge();
            state.user.xp += extraXp;
            if (extraXp > 0) state.xpPopup = `+${extraXp} Challenge Bonus!`;
          }
        }
        m.flipped = [];
        m.isChecking = false;
        render();
      }, 1000);
      return;
    }
    render();
  }

  // -- Play Logic Flow Puzzle --
  if (action === "drag-logic-block" && actionTarget.closest(".logic-slot")) {
    const blockId = actionTarget.dataset.block;
    const l = state.logicState;
    if (!l || l.lastSolved) return;

    l.slots = l.slots.map(id => id === blockId ? null : id);
    l.feedback = "";
    l.feedbackType = "";
    render();
  }

  if (action === "reset-logic") {
    const l = state.logicState;
    if (!l) return;

    const puzzle = l.puzzles[l.currentPuzzleIndex];
    l.blocks = shuffle(puzzle.blocks);
    l.slots = Array(puzzle.answer.length).fill(null);
    l.feedback = "Flow reset. Try the order from input to output.";
    l.feedbackType = "";
    l.lastSolved = false;
    render();
  }

  if (action === "check-logic") {
    const l = state.logicState;
    if (!l || l.lastSolved) return;

    const puzzle = l.puzzles[l.currentPuzzleIndex];
    const isCorrect = puzzle.answer.every((blockId, idx) => l.slots[idx] === blockId);

    if (isCorrect) {
      const penalty = Math.min(l.attempts * 20, 80);
      const earned = Math.max(puzzle.xp - penalty, 60);
      l.xpEarned += earned;
      l.solvedCount++;
      l.lastSolved = true;
      l.feedback = `Perfect flow. You earned ${earned} XP for this puzzle.`;
      l.feedbackType = "good";
    } else {
      l.attempts++;
      l.feedback = "Not quite. Follow the data: read inputs first, transform step by step, then display the result.";
      l.feedbackType = "bad";
    }
    render();
  }

  if (action === "next-logic") {
    const l = state.logicState;
    if (!l || !l.lastSolved) return;

    const nextIndex = l.currentPuzzleIndex + 1;
    if (nextIndex >= l.puzzles.length) {
      l.isComplete = true;
      if (state.user) {
        state.user.xp += l.xpEarned;
        const extraXp = completeAChallenge();
        state.user.xp += extraXp;
        if (extraXp > 0) state.xpPopup = `+${extraXp} Challenge Bonus!`;
      }
    } else {
      loadLogicPuzzle(nextIndex);
    }
    render();
  }

  // -- Play Syntax Sniper --
  if (action === "select-syntax-line") {
    const s = state.syntaxState;
    if (!s || s.lastSolved) return;

    const selectedLine = parseInt(actionTarget.dataset.line, 10);
    const puzzle = s.puzzles[s.currentPuzzleIndex];
    s.selectedLine = selectedLine;

    if (selectedLine === puzzle.bugLine) {
      const penalty = Math.min(s.attempts * 15, 60);
      const earned = Math.max(puzzle.xp - penalty, 50);
      s.xpEarned += earned;
      s.solvedCount++;
      s.lastSolved = true;
      s.feedback = `Clean shot. ${puzzle.fix} You earned ${earned} XP.`;
      s.feedbackType = "good";
    } else {
      s.attempts++;
      s.feedback = "Missed shot. That line can still work. Look for the formula, boundary, or missing safety check.";
      s.feedbackType = "bad";
    }
    render();
  }

  if (action === "reset-syntax") {
    const s = state.syntaxState;
    if (!s || s.lastSolved) return;

    s.selectedLine = null;
    s.feedback = "";
    s.feedbackType = "";
    render();
  }

  if (action === "next-syntax") {
    const s = state.syntaxState;
    if (!s || !s.lastSolved) return;

    const nextIndex = s.currentPuzzleIndex + 1;
    if (nextIndex >= s.puzzles.length) {
      s.isComplete = true;
      if (state.user) {
        state.user.xp += s.xpEarned;
        const extraXp = completeAChallenge();
        state.user.xp += extraXp;
        if (extraXp > 0) state.xpPopup = `+${extraXp} Challenge Bonus!`;
      }
    } else {
      loadSyntaxPuzzle(nextIndex);
    }
    render();
  }

  // -- Play Architecture Builder --
  if (action === "select-arch-left") {
    const a = state.archState;
    if (!a || a.lastSolved) return;

    a.selectedLeft = actionTarget.dataset.node;
    a.feedback = "Now choose the matching component on the right.";
    a.feedbackType = "";
    render();
  }

  if (action === "select-arch-right") {
    const a = state.archState;
    if (!a || a.lastSolved) return;

    if (!a.selectedLeft) {
      a.feedback = "Select a component on the left first.";
      a.feedbackType = "bad";
      render();
      return;
    }

    const rightId = actionTarget.dataset.node;
    a.connections = Object.fromEntries(
      Object.entries(a.connections).filter(([, existingRight]) => existingRight !== rightId)
    );
    a.connections[a.selectedLeft] = rightId;
    a.selectedLeft = null;
    a.feedback = "Connection added. Build every link, then run the simulation.";
    a.feedbackType = "";
    render();
  }

  if (action === "remove-arch-link") {
    const a = state.archState;
    if (!a || a.lastSolved) return;

    delete a.connections[actionTarget.dataset.node];
    a.feedback = "Connection removed.";
    a.feedbackType = "";
    render();
  }

  if (action === "reset-arch") {
    const a = state.archState;
    if (!a || a.lastSolved) return;

    a.selectedLeft = null;
    a.connections = {};
    a.feedback = "Board reset. Rebuild the component map.";
    a.feedbackType = "";
    render();
  }

  if (action === "check-arch") {
    const a = state.archState;
    if (!a || a.lastSolved) return;

    const puzzle = a.puzzles[a.currentPuzzleIndex];
    const isCorrect = Object.entries(puzzle.answer).every(([leftId, rightId]) => a.connections[leftId] === rightId);

    if (isCorrect) {
      const penalty = Math.min(a.attempts * 20, 80);
      const earned = Math.max(puzzle.xp - penalty, 60);
      a.xpEarned += earned;
      a.solvedCount++;
      a.lastSolved = true;
      a.feedback = `Simulation passed. Every component is wired correctly. You earned ${earned} XP.`;
      a.feedbackType = "good";
    } else {
      a.attempts++;
      a.feedback = "Simulation failed. One or more components are wired to the wrong target.";
      a.feedbackType = "bad";
    }
    render();
  }

  if (action === "next-arch") {
    const a = state.archState;
    if (!a || !a.lastSolved) return;

    const nextIndex = a.currentPuzzleIndex + 1;
    if (nextIndex >= a.puzzles.length) {
      a.isComplete = true;
      if (state.user) {
        state.user.xp += a.xpEarned;
        const extraXp = completeAChallenge();
        state.user.xp += extraXp;
        if (extraXp > 0) state.xpPopup = `+${extraXp} Challenge Bonus!`;
      }
    } else {
      loadArchPuzzle(nextIndex);
    }
    render();
  }

  // -- Exit Gameplay --
  if (action === "exit-game") {
    if (typeof battleTimerId !== 'undefined') clearInterval(battleTimerId);
    state.activeGame = null;
    render();
  }
}

document.addEventListener("dragstart", (event) => {
  const block = event.target.closest('[data-action="drag-logic-block"]');
  if (!block || !event.dataTransfer) return;

  event.dataTransfer.setData("text/plain", block.dataset.block);
  event.dataTransfer.effectAllowed = "move";
});

document.addEventListener("dragover", (event) => {
  const slot = event.target.closest('[data-action="drop-logic-slot"]');
  if (!slot) return;

  event.preventDefault();
  slot.classList.add("over");
  if (event.dataTransfer) event.dataTransfer.dropEffect = "move";
});

document.addEventListener("dragleave", (event) => {
  const slot = event.target.closest('[data-action="drop-logic-slot"]');
  if (slot) slot.classList.remove("over");
});

document.addEventListener("drop", (event) => {
  const slot = event.target.closest('[data-action="drop-logic-slot"]');
  if (!slot || !event.dataTransfer) return;

  event.preventDefault();
  slot.classList.remove("over");

  const blockId = event.dataTransfer.getData("text/plain");
  const slotIndex = parseInt(slot.dataset.slot, 10);
  if (!blockId || Number.isNaN(slotIndex)) return;

  placeLogicBlock(blockId, slotIndex);
  if (logicRender) logicRender();
});
