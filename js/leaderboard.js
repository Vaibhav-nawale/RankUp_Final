import { state } from './state.js';
import { LEADERBOARD } from './constants.js';

export function renderLeaderboard() {
  const sourceUsers = state.users?.length ? state.users : LEADERBOARD;
  const userMap = new Map();

  sourceUsers.forEach(user => {
    if (user?.username || user?.uid || user?.name) {
      userMap.set(user.username || user.uid || user.name, { ...user });
    }
  });

  if (state.user) {
    userMap.set(state.user.username || state.user.uid, {
      ...state.user,
      isUser: true,
    });
  }

  const mergedList = [...userMap.values()].map(user => ({
    ...user,
    name: user.name || user.displayName || user.username,
    level: user.level || Math.floor((user.xp || 0) / 500) + 1,
    avatar: user.avatar || "👽",
    streak: user.streak || 0,
    isUser: state.user && (user.uid === state.user.uid || user.username === state.user.username),
  }));

  // Sort by XP
  mergedList.sort((a,b) => b.xp - a.xp);
  mergedList.forEach((u, i) => u.rank = i + 1);

  return `
    <div class="section-header">
      <div class="section-title">🏆 Global <span class="accent">Rankings</span></div>
      <div style="font-size: 0.75rem; opacity: 0.4; font-family: var(--mono)">REAL-TIME</div>
    </div>
    
    <div class="card" style="margin-bottom: 16px">
      <div style="display: flex; gap: 10px; margin-bottom: 16px; justify-content: center">
        ${["🌍 Global", "🎓 College", "👥 Friends"].map((f) => `
          <button style="
            padding: 6px 14px; border-radius: 8px; border: 1px solid var(--border);
            background: ${f === "🌍 Global" ? "rgba(0,245,212,0.1)" : "transparent"};
            border-color: ${f === "🌍 Global" ? "rgba(0,245,212,0.3)" : "var(--border)"};
            color: ${f === "🌍 Global" ? "var(--cyan)" : "rgba(226,240,255,0.5)"};
            font-family: var(--font); font-size: 0.8rem; font-weight: 600; cursor: pointer;
          ">${f}</button>
        `).join("")}
      </div>
      
      ${mergedList.map((u) => `
        <div class="lb-row ${u.isUser ? "you" : ""}" style="cursor: pointer" data-tab="profile" data-user="${u.username || ''}">
          <div class="lb-rank ${u.rank === 1 ? "rank-1" : u.rank === 2 ? "rank-2" : u.rank === 3 ? "rank-3" : ""}">
            ${u.rank <= 3 ? ["🥇", "🥈", "🥉"][u.rank - 1] : `#${u.rank}`}
          </div>
          <div class="lb-avatar">${u.avatar?.startsWith('data:image') ? `<img src="${u.avatar}" style="width:100%; height:100%; object-fit:cover; border-radius:inherit;" />` : (u.avatar || "👽")}</div>
          <div style="flex: 1">
            <div class="lb-name">${u.name}</div>
            <div style="font-size: 0.72rem; opacity: 0.4">Lvl ${u.level}</div>
          </div>
          <div style="text-align: right">
            <div class="lb-xp">${u.xp.toLocaleString()} XP</div>
            <div class="lb-streak">🔥${u.streak}d</div>
          </div>
        </div>
      `).join("")}
    </div>
  `;
}
