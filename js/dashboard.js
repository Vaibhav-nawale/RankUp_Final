import { state, getLevelInfo } from './state.js';
import { SUBJECTS } from './constants.js';
import { currentDailyChallenges } from './dailyChallenges.js';

function buildFallbackDailySolved(totalSolved) {
  const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  let remaining = Math.max(totalSolved, 0);
  return labels.map((label, idx) => {
    const daysLeft = labels.length - idx;
    const count = Math.max(0, Math.floor(remaining / daysLeft) + (idx % 3 === 0 ? 1 : 0));
    remaining = Math.max(remaining - count, 0);
    return { label, count };
  });
}

function getDashboardProgress() {
  const stats = state.stats || {};
  const totalProblems = Number(stats.totalProblems || stats.problemTarget || 120);
  const solvedFromStats = Number(stats.problemsSolved || stats.totalQuestions || 0);
  const solvedFromXp = Math.floor((state.user?.xp || 0) / 100);
  const solved = Math.min(totalProblems, Math.max(solvedFromStats, solvedFromXp, 8));
  const remaining = Math.max(totalProblems - solved, 0);
  const solvedPct = totalProblems ? Math.round((solved / totalProblems) * 100) : 0;
  const daily = Array.isArray(stats.dailySolved) && stats.dailySolved.length
    ? stats.dailySolved.slice(-7)
    : buildFallbackDailySolved(solved);
  return { totalProblems, solved, remaining, solvedPct, daily };
}

// ─── GAMING CARD STYLES ONLY ──────────────────────────────────────────────────
if (!document.getElementById("dashboard-card-css")) {
  const style = document.createElement("style");
  style.id = "dashboard-card-css";
  style.innerHTML = `
    @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Rajdhani:wght@400;500;600;700&display=swap');

    /* ── CSS VARIABLES (only card-related) ── */
    :root {
      --neon-cyan: #00f5ff;
      --neon-pink: #ff2d78;
      --neon-gold: #ffd700;
      --neon-green: #39ff14;
      --neon-purple: #bf5fff;
      --bg-deep: #020b18;
      --bg-card: rgba(8, 20, 34, 0.85);
      --bg-card2: rgba(12, 29, 51, 0.9);
      --cyan: #00f5ff;
      --pink: #ff2d78;
      --yellow: #ffd700;
      --mono: 'Orbitron', monospace;
      --body: 'Rajdhani', sans-serif;
      --glow-c: 0 0 18px rgba(0,245,255,0.35);
      --glow-p: 0 0 18px rgba(255,45,120,0.35);
    }

    /* ── CARD STYLES (background preserved) ── */
    @keyframes scanMove { 0%{ top:-4px } 100%{ top:100% } }
    .card {
      background: var(--bg-card);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(0,245,255,.13);
      border-radius: 14px;
      padding: 18px 20px;
      transition: border-color .2s, transform .18s, box-shadow .2s;
      position: relative;
      overflow: hidden;
      font-family: var(--body);
    }
    .card::after {
      content: '';
      position: absolute;
      left: 0; right: 0; height: 3px;
      background: linear-gradient(90deg, transparent, rgba(0,245,255,.18), transparent);
      top: -4px;
      animation: scanMove 4s linear infinite;
      pointer-events: none;
    }

    .card::before, .progress-chart-card::before {
      content: '';
      position: absolute;
      top: 0; left: 0;
      width: 36px; height: 36px;
      border-top: 2px solid var(--neon-cyan);
      border-left: 2px solid var(--neon-cyan);
      border-radius: 0 0 6px 0;
      opacity: .6;
      pointer-events: none;
    }

    .card:hover {
      border-color: rgba(0,245,255,.38);
      transform: translateY(-3px);
      box-shadow: var(--glow-c);
    }

    /* Card title styling */
    .card-title {
      font-family: var(--mono);
      font-size: 0.65rem;
      letter-spacing: 3px;
      text-transform: uppercase;
      color: rgba(0,245,255,.6);
      margin-bottom: 14px;
      font-weight: 700;
    }

    /* Level card specific */
    .level-card {
      border-color: rgba(0,245,255,0.2);
    }
    
    .level-info {
      display: flex;
      gap: 16px;
      align-items: center;
    }
    
    .level-circle {
      width: 70px;
      height: 70px;
      border-radius: 50%;
      border: 2px solid var(--neon-cyan);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      box-shadow: var(--glow-c), inset 0 0 18px rgba(0,245,255,0.08);
      background: rgba(0,245,255,0.04);
      position: relative;
      flex-shrink: 0;
    }
    
    .level-circle::after {
      content: '';
      position: absolute;
      inset: 4px;
      border-radius: 50%;
      border: 1px solid rgba(0,245,255,0.2);
    }
    
    .level-num {
      font-family: var(--mono);
      font-size: 1.7rem;
      font-weight: 900;
      color: var(--neon-cyan);
      line-height: 1;
      text-shadow: var(--glow-c);
    }
    
    .level-label {
      font-size: 0.52rem;
      letter-spacing: 2px;
      color: rgba(0,245,255,0.5);
      font-family: var(--mono);
    }
    
    .level-details h2 {
      font-size: 0.92rem;
      font-weight: 700;
      color: #fff;
      margin-bottom: 2px;
      letter-spacing: 0.5px;
    }
    
    .level-details p {
      font-size: 0.72rem;
      color: rgba(255,255,255,0.45);
      margin-bottom: 9px;
    }
    
    .xp-bar-wrap {
      height: 5px;
      background: rgba(255,255,255,0.07);
      border-radius: 4px;
      overflow: hidden;
    }
    
    .xp-bar {
      height: 100%;
      background: linear-gradient(90deg, var(--neon-cyan), var(--neon-pink));
      border-radius: 4px;
      box-shadow: 0 0 10px rgba(0,245,255,0.6);
      transition: width 0.6s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .xp-labels {
      display: flex;
      justify-content: space-between;
      font-size: 0.62rem;
      color: rgba(255,255,255,0.3);
      margin-top: 4px;
      font-family: var(--mono);
    }

    /* Stat values */
    .stat-value {
      font-family: var(--mono);
      font-size: 2.2rem;
      font-weight: 900;
      margin: 4px 0 2px;
      color: var(--neon-cyan);
      text-shadow: var(--glow-c);
    }
    
    .stat-label {
      font-size: 0.74rem;
      color: rgba(255,255,255,0.45);
      margin-bottom: 4px;
    }
    
    .stat-sub {
      font-size: 0.7rem;
      color: var(--neon-green);
      font-weight: 600;
    }

    /* Section headers */
    .section-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin: 22px 0 10px;
      font-family: var(--body);
      position: relative;
      z-index: 2;
    }
    
    .section-title {
      font-family: var(--mono);
      font-size: 0.78rem;
      font-weight: 700;
      letter-spacing: 2px;
      text-transform: uppercase;
      color: rgba(255,255,255,0.85);
    }
    
    .section-title .accent {
      color: var(--neon-cyan);
    }
    
    .section-action {
      background: transparent;
      border: 1px solid rgba(0,245,255,0.35);
      color: var(--neon-cyan);
      padding: 5px 16px;
      border-radius: 6px;
      font-size: 0.7rem;
      font-family: var(--body);
      font-weight: 700;
      letter-spacing: 1.5px;
      text-transform: uppercase;
      cursor: pointer;
      transition: all 0.2s;
    }
    
    .section-action:hover {
      background: rgba(0,245,255,0.1);
      box-shadow: var(--glow-c);
    }

    /* ── PROGRESS GRID ── */
    .progress-analytics-grid {
      display: grid;
      grid-template-columns: minmax(260px, 0.85fr) minmax(320px, 1.15fr);
      gap: 14px;
      margin: 0 0 18px;
      position: relative; z-index: 2;
      font-family: var(--body);
    }
    @media (max-width: 820px) {
      .progress-analytics-grid { grid-template-columns: 1fr; }
      .problem-pie-wrap { grid-template-columns: 1fr; }
      .problem-pie { margin: 0 auto; }
    }
    
    .progress-chart-card {
      background: var(--bg-card);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(0,245,255,.1);
      border-radius: 14px;
      padding: 18px 20px;
      position: relative;
      overflow: hidden;
      transition: border-color .2s, box-shadow .2s;
      font-family: var(--body);
    }
    .progress-chart-card:hover {
      border-color: rgba(0,245,255,.28);
      box-shadow: 0 4px 28px rgba(0,245,255,.08);
    }
    .progress-chart-title {
      font-family: var(--mono);
      font-size: .65rem;
      letter-spacing: 3px;
      text-transform: uppercase;
      color: rgba(0,245,255,.55);
      margin-bottom: 16px;
    }

    /* ── PIE CHART ── */
    .problem-pie-wrap {
      display: grid;
      grid-template-columns: 160px 1fr;
      gap: 18px;
      align-items: center;
    }
    .problem-pie {
      width: 160px; height: 160px;
      border-radius: 50%;
      background: conic-gradient(var(--neon-cyan) var(--solved-deg), rgba(255,255,255,.07) 0);
      display: grid;
      place-items: center;
      box-shadow: var(--glow-c), inset 0 0 24px rgba(0,0,0,.5);
      position: relative;
    }
    .problem-pie::before {
      content: '';
      position: absolute;
      inset: 6px;
      border-radius: 50%;
      border: 1px solid rgba(0,245,255,.2);
    }
    .problem-pie-inner {
      width: 108px; height: 108px;
      border-radius: 50%;
      background: var(--bg-deep);
      border: 1px solid rgba(0,245,255,.15);
      display: flex; flex-direction: column;
      align-items: center; justify-content: center;
      box-shadow: inset 0 0 20px rgba(0,0,0,.6);
    }
    .problem-pie-number {
      color: #fff;
      font-size: 1.65rem;
      font-weight: 900;
      font-family: var(--mono);
      text-shadow: 0 0 16px rgba(0,245,255,.7);
    }
    .problem-pie-label { color: rgba(255,255,255,.4); font-size: .7rem; letter-spacing: 1px; }

    /* ── LEGEND ── */
    .progress-legend { display: flex; flex-direction: column; gap: 8px; }
    .progress-legend-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 9px 12px;
      border-radius: 8px;
      background: rgba(0,0,0,.25);
      border: 1px solid rgba(255,255,255,.05);
      color: rgba(255,255,255,.72);
      font-size: .82rem;
      font-weight: 600;
      transition: background .15s;
    }
    .progress-legend-row:hover { background: rgba(0,245,255,.05); }
    .progress-legend-row strong {
      font-family: var(--mono);
      font-size: .78rem;
      color: var(--neon-cyan);
    }
    .legend-dot {
      width: 9px; height: 9px;
      border-radius: 50%;
      display: inline-block;
      margin-right: 8px;
      box-shadow: 0 0 6px currentColor;
    }

    /* ── DAILY BAR CHART ── */
    .daily-graph {
      height: 220px;
      display: flex;
      align-items: flex-end;
      gap: 10px;
      padding: 14px 4px 4px;
      border-bottom: 1px solid rgba(255,255,255,.08);
    }
    .daily-bar-wrap {
      flex: 1; min-width: 0; height: 100%;
      display: flex; flex-direction: column;
      justify-content: flex-end;
      align-items: center;
      gap: 7px;
    }
    .daily-bar {
      width: 100%; max-width: 46px;
      min-height: 8px;
      border-radius: 6px 6px 0 0;
      background: linear-gradient(180deg, var(--neon-cyan), var(--neon-pink));
      box-shadow: 0 0 14px rgba(0,245,255,.3);
      position: relative;
      overflow: hidden;
      transition: box-shadow .2s;
    }
    .daily-bar:hover { box-shadow: 0 0 24px rgba(0,245,255,.6); }
    .daily-bar::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(255,255,255,.18), transparent);
    }
    .daily-count {
      color: #fff;
      font-family: var(--mono);
      font-size: .68rem;
    }
    .daily-label { color: rgba(255,255,255,.38); font-size: .68rem; margin-top: 5px; }

    /* Challenge cards */
    .challenge-card {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 13px 18px;
      background: var(--bg-card);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255,255,255,0.06);
      border-radius: 12px;
      cursor: pointer;
      transition: all 0.2s;
      position: relative;
      overflow: hidden;
      margin-bottom: 8px;
      font-family: var(--body);
    }
    
    .challenge-card::before {
      content: '';
      position: absolute;
      left: 0; top: 0; bottom: 0;
      width: 3px;
      background: linear-gradient(180deg, var(--neon-cyan), var(--neon-pink));
      border-radius: 4px 0 0 4px;
    }
    
    .challenge-card:hover {
      border-color: rgba(0,245,255,0.3);
      background: var(--bg-card2);
      transform: translateX(4px);
    }
    
    .challenge-card.done {
      opacity: 0.5;
      border-color: rgba(57,255,20,0.15);
      cursor: default;
    }
    
    .challenge-card.done::before {
      background: var(--neon-green);
    }
    
    .challenge-card.done:hover {
      transform: none;
    }
    
    .challenge-icon {
      font-size: 1.5rem;
      flex-shrink: 0;
      width: 38px;
      text-align: center;
    }
    
    .challenge-title {
      font-size: 0.9rem;
      font-weight: 700;
      color: #fff;
      letter-spacing: 0.3px;
    }
    
    .challenge-xp {
      font-size: 0.72rem;
      color: var(--neon-gold);
      margin-top: 1px;
      font-weight: 600;
    }

    /* Subject cards */
    .subjects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
      gap: 10px;
      position: relative; z-index: 2;
      margin-bottom: 24px;
    }
    
    .subject-card {
      background: var(--bg-card);
      backdrop-filter: blur(10px);
      border-radius: 12px;
      padding: 14px 12px;
      text-align: center;
      border: 1px solid rgba(255,255,255,0.07);
      transition: all 0.2s;
      cursor: pointer;
      position: relative;
      overflow: hidden;
    }
    
    .subject-card::after {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0;
      height: 2px;
      background: inherit;
      opacity: .5;
    }
    
    .subject-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 24px rgba(0,0,0,.4);
    }
    
    .subject-icon {
      font-size: 1.6rem;
      margin-bottom: 7px;
    }
    
    .subject-name {
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.5px;
      color: rgba(255,255,255,0.82);
      margin-bottom: 9px;
    }
    
    .node-progress-wrap {
      height: 4px;
      background: rgba(255,255,255,0.08);
      border-radius: 4px;
      overflow: hidden;
      margin-bottom: 5px;
    }
    
    .node-progress-bar {
      height: 100%;
      border-radius: 4px;
      box-shadow: 0 0 8px currentColor;
      transition: width 0.6s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .node-label {
      font-size: 0.62rem;
      color: rgba(255,255,255,0.33);
      font-family: var(--mono);
    }

    /* Stagger animations */
    .stagger-in {
      animation: fadeInUp 0.4s ease-out both;
    }
    
    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `;
  document.head.appendChild(style);
}

export function renderDashboard(render) {
  const { level, levelXP, nextLevelXP, xpPct } = getLevelInfo(state.user.xp);
  const completedToday = currentDailyChallenges.filter((c) => c.done).length;
  const progress = getDashboardProgress();
  const maxDaily = Math.max(...progress.daily.map(day => Number(day.count || 0)), 1);

  return `
    <div class="dash-grid">
      <div class="card level-card stagger-in" style="animation-delay: 0.1s;">
        <div class="card-title">Rankup Level</div>
        <div class="level-info">
          <div class="level-circle">
            <span class="level-num">${level}</span>
            <span class="level-label">LEVEL</span>
          </div>
          <div class="level-details">
            <h2>Apprentice Coder</h2>
            <p>${nextLevelXP - levelXP} XP to Level ${level + 1}</p>
            <div class="xp-bar-wrap">
              <div class="xp-bar" style="width: ${xpPct}%"></div>
            </div>
            <div class="xp-labels">
              <span>${levelXP} XP</span>
              <span>${nextLevelXP} XP</span>
            </div>
          </div>
        </div>
      </div>

      <div class="card stagger-in" style="animation-delay: 0.2s;">
        <div class="card-title">Today's Score</div>
        <div class="stat-value">${completedToday}/3</div>
        <div class="stat-label">Challenges Done</div>
        <div class="stat-sub">↑ 2 more to go</div>
      </div>

      <div class="card stagger-in" style="animation-delay: 0.3s;">
        <div class="card-title">Global Rank</div>
        <div class="stat-value" style="background: linear-gradient(135deg, var(--yellow), var(--pink)); -webkit-background-clip: text; -webkit-text-fill-color: transparent">#4</div>
        <div class="stat-label">In your cohort</div>
        <div class="stat-sub">↑ 2 spots this week</div>
      </div>
    </div>

    <div class="section-header stagger-in" style="margin-top: 24px; animation-delay: 0.4s;">
      <div class="section-title">Student <span class="accent">Progress</span></div>
    </div>
    <div class="progress-analytics-grid stagger-in" style="animation-delay: 0.5s;">
      <div class="progress-chart-card">
        <div class="progress-chart-title">Problems Solved vs Remaining</div>
        <div class="problem-pie-wrap">
          <div class="problem-pie" style="--solved-deg: ${(progress.solvedPct / 100) * 360}deg">
            <div class="problem-pie-inner">
              <div class="problem-pie-number">${progress.solvedPct}%</div>
              <div class="problem-pie-label">Solved</div>
            </div>
          </div>
          <div class="progress-legend">
            <div class="progress-legend-row">
              <span><span class="legend-dot" style="background: var(--cyan)"></span>Solved Problems</span>
              <strong>${progress.solved}</strong>
            </div>
            <div class="progress-legend-row">
              <span><span class="legend-dot" style="background: rgba(255,255,255,0.18)"></span>Remaining Problems</span>
              <strong>${progress.remaining}</strong>
            </div>
            <div class="progress-legend-row">
              <span>Total Target</span>
              <strong>${progress.totalProblems}</strong>
            </div>
          </div>
        </div>
      </div>

      <div class="progress-chart-card">
        <div class="progress-chart-title">Daily Problems Solved</div>
        <div class="daily-graph">
          ${progress.daily.map(day => {
            const count = Number(day.count || 0);
            return `
              <div class="daily-bar-wrap">
                <div class="daily-count">${count}</div>
                <div class="daily-bar" style="height: ${Math.max((count / maxDaily) * 100, count ? 8 : 3)}%"></div>
                <div class="daily-label">${day.label}</div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    </div>

    <div class="section-header stagger-in" style="animation-delay: 0.6s;">
      <div class="section-title">⚔️ Daily <span class="accent">Challenges</span></div>
      <div style="display: flex; gap: 8px;">
        <button class="section-action" data-action="refresh-challenges" style="background: rgba(255,255,255,0.05); color: white;">🔄 Refresh</button>
        <button class="section-action" data-tab="games">Launch Battle →</button>
      </div>
    </div>
    ${currentDailyChallenges.map((c, i) => `
      <div class="challenge-card stagger-in ${c.done ? "done" : ""}" style="animation-delay: ${0.6 + (i * 0.1)}s;" ${c.done ? "" : 'data-tab="games"'}>
        <div class="challenge-icon">${c.icon}</div>
        <div style="flex: 1">
          <div class="challenge-title">${c.title}</div>
          <div class="challenge-xp">+${c.xp} XP Reward</div>
        </div>
        ${!c.done ? '<div style="font-size: 0.75rem; color: var(--cyan); font-weight: 700; cursor:pointer">START →</div>' : ""}
      </div>
    `).join("")}

    <div class="section-header stagger-in" style="margin-top: 24px; animation-delay: 0.9s;">
      <div class="section-title">🗺 Subject <span class="accent">Progress</span></div>
    </div>
    <div class="subjects-grid">
      ${SUBJECTS.map((s, i) => `
        <div class="subject-card stagger-in" style="border-color: ${s.color}20; animation-delay: ${1.0 + (i * 0.05)}s;">
          <div class="subject-icon">${s.icon}</div>
          <div class="subject-name">${s.label}</div>
          <div class="node-progress-wrap">
            <div class="node-progress-bar" style="width: ${(s.unlocked / s.nodes) * 100}%; background: ${s.color}"></div>
          </div>
          <div class="node-label">${s.unlocked}/${s.nodes} nodes</div>
        </div>
      `).join("")}
    </div>
  `;
}
