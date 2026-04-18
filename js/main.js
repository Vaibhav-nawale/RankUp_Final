import { state, getLevelInfo, saveDatabase } from './state.js';
import { renderAuth, handleAuthAction } from './auth.js';
import { renderDashboard } from './dashboard.js';
import { renderDoubts, handleDoubtsAction } from './doubts.js';
import { renderGames, handleGamesAction } from './games.js';
import { renderFriends, handleFriendsAction } from './friends.js';
import { renderProfile, handleProfileAction } from './profile.js';
import { renderLeaderboard } from './leaderboard.js';
import { signOutAccount, manageNotificationQueue, forceAddFriendRemote, listenToNotifications } from './firebaseSetup.js';
import { refreshChallenges } from './dailyChallenges.js';

const app = document.querySelector("#app");

let unsubscribeNotifs = null;

export function render() {
  saveDatabase();

  if (!state.user) {
    state.tab = "login";
    app.innerHTML = renderAuth();
    if (unsubscribeNotifs) {
      unsubscribeNotifs();
      unsubscribeNotifs = null;
    }
    return;
  }

  if (!unsubscribeNotifs) {
    unsubscribeNotifs = listenToNotifications(state.user.uid, (newList) => {
      // Avoid infinite render loops. Just update the badge DOM and state.
      state.notifications = newList;
      const badge = document.querySelector('.notif-badge');
      if (badge) {
        badge.innerText = state.notifications.length;
        badge.style.display = state.notifications.length > 0 ? 'flex' : 'none';
      }
      
      const drop = document.getElementById('notif-dropdown');
      if (drop && drop.style.display === 'block') {
         // We do not call render() directly to avoid stealing focus from chat/inputs.
         // But the badge updates instantly.
      }
    });
  }

  const { level } = getLevelInfo(state.user?.xp || 0);

  app.innerHTML = `
    <div class="app theme-${state.tab}">
      ${state.xpPopup ? `<div key="${state.popupKey}" class="xp-popup">⚡ ${state.xpPopup}</div>` : ""}
      
      <header class="header">
        <div class="logo" onclick="window.location.href='./exam-selection.html'" title="Change Exam Track">
          <div class="logo-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="width: 22px; height: 22px; color: white;">
              <polyline points="6 13 12 7 18 13"></polyline>
              <polyline points="6 19 12 13 18 19"></polyline>
            </svg>
          </div>
          <span class="logo-text">Rank - Up</span>
        </div>
        <div class="header-stats">
          <div class="streak-badge">🔥 ${state.user?.streak || 0} Days</div>
          <div class="xp-badge" style="color:var(--yellow)">⚡ ${(state.user?.xp || 0).toLocaleString()} XP</div>
          ${(() => {
            const pendingNotifs = (state.notifications || []).filter(n => n.type === 'friend_request');
            const notifCount = pendingNotifs.length;
            return `
              <div class="notif-bell" id="notif-trigger">
                🔔 ${notifCount > 0 ? `<div class="notif-badge">${notifCount}</div>` : ""}
              </div>
            `;
          })()}
          <div class="level-orb" style="cursor: pointer" data-tab="profile">${level}</div>
        </div>
      </header>

      ${state.showNotifs ? (() => {
        const pendingNotifs = (state.notifications || []).filter(n => n.type === 'friend_request');
        return `
        <div class="notif-dropdown">
          <div class="notif-header">Notifications (${pendingNotifs.length})</div>
          <div style="max-height: 300px; overflow-y: auto;">
            ${pendingNotifs.length === 0 ? '<div style="padding:20px; text-align:center; opacity:0.5; font-size:0.8rem">No new notifications</div>' : ''}
            ${pendingNotifs.map(n => `
              <div class="notif-item">
                <div class="notif-body">
                  <div class="notif-avatar">${n.fromAvatar?.startsWith('data:image') ? `<img src="${n.fromAvatar}" />` : (n.fromAvatar || '👤')}</div>
                  <div class="notif-text">
                    <strong>${n.fromName}</strong> (@${n.fromUsername}) sent you a friend request.
                  </div>
                </div>
                <div class="notif-actions">
                  <button class="btn btn-primary" style="padding: 6px 12px; font-size: 0.75rem;" data-action="accept-request" data-id="${n.id}" data-uid="${n.fromUid}" data-username="${n.fromUsername}">Accept</button>
                  <button class="btn btn-ghost" style="padding: 6px 12px; font-size: 0.75rem;" data-action="decline-request" data-id="${n.id}">Decline</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
        `;
      })() : ""}

      <nav class="nav">
        ${[
          { id: "dashboard", label: "🏠 Dashboard" },
          { id: "games", label: "⚔️ Games Hub" },
          { id: "doubts", label: "💬 Doubts Platform" },
          { id: "leaderboard", label: "🏆 Global Ranks" },
          { id: "profile", label: "👤 My Profile" },
          { id: "friends", label: "👥 Friends" },
        ].map((n) => `
          <button class="nav-btn ${state.tab === n.id ? "active" : ""}" data-tab="${n.id}">
            ${n.label}
          </button>
        `).join("")}
      </nav>

      <main class="main">
        ${renderMainContent()}
      </main>
    </div>
  `;
}

function renderMainContent() {
  if (state.tab === "dashboard") return renderDashboard(render);
  if (state.tab === "games") return renderGames(render);
  if (state.tab === "doubts") return renderDoubts(render);
  if (state.tab === "friends") return renderFriends();
  if (state.tab === "leaderboard") return renderLeaderboard(render);
  if (state.tab === "profile") return renderProfile(state.profileUser || state.user.username);
  return "";
}

// Global Event Listener for actions
document.addEventListener("click", (event) => {
  const tabTarget = event.target.closest("[data-tab]");
  if (tabTarget) {
    if (tabTarget.dataset.tab === "logout") {
      signOutAccount().catch(console.error);
      state.user = null;
      state.profileUser = null;
      state.selectedExam = "";
      state.examNotice = "";
      sessionStorage.removeItem("rankup_active_session");
      state.tab = "login";
      render();
      return;
    }
    
    // Execute HUD Glitch Wipe
    const wipe = document.createElement("div");
    wipe.className = "hud-glitch-wipe";
    wipe.innerText = "FETCHING CORE DATA...";
    document.body.appendChild(wipe);

    setTimeout(() => {
      state.tab = tabTarget.dataset.tab;
      if (state.tab === "profile") {
        state.profileUser = tabTarget.dataset.user || state.user.username;
      }
      render();
      setTimeout(() => wipe.remove(), 200);
    }, 150);
    return;
  }

  // Bell logic
  const bell = event.target.closest("#notif-trigger");
  if (bell) {
    state.showNotifs = !state.showNotifs;
    render();
    return;
  } else if (!event.target.closest('.notif-dropdown') && state.showNotifs) {
    state.showNotifs = false;
    render();
  }

  // Friends dropdown auto-close logic
  if (!event.target.closest('#add-friend-input') && !event.target.closest('.search-dropdown')) {
    const d = document.getElementById('search-dropdown');
    if (d) d.style.display = 'none';
  }

  const actionTarget = event.target.closest("[data-action]");
  if (actionTarget) {
    if (actionTarget.dataset.action === "refresh-challenges") {
      refreshChallenges();
      render();
      return;
    }
    
    if (actionTarget.dataset.action === "accept-request") {
      const { id, uid, username } = actionTarget.dataset;
      state.notifications = state.notifications.filter(n => n.id !== id);
      if (!state.friendUsernames.includes(username)) {
        state.friendUsernames.push(username);
      }
      manageNotificationQueue(state.user.uid, [id]).catch(console.error);
      forceAddFriendRemote(state.user.uid, uid, state.user.username, username).catch(console.error);
      render();
      return;
    }
    if (actionTarget.dataset.action === "decline-request") {
      const { id } = actionTarget.dataset;
      state.notifications = state.notifications.filter(n => n.id !== id);
      manageNotificationQueue(state.user.uid, [id]).catch(console.error);
      render();
      return;
    }
  }

  handleAuthAction(event, render);
  handleDoubtsAction(event, render);
  handleGamesAction(event, render);
  handleFriendsAction(event, render);
  handleProfileAction(event, render);
});

// Init
render();

// Dynamic 3D Card tracking
document.addEventListener("mousemove", (e) => {
  const cards = document.querySelectorAll(".game-card");
  cards.forEach(card => {
    const rect = card.getBoundingClientRect();
    if (e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom) {
      card.classList.add("tracking-3d");
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -15;
      const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 15;
      card.style.transform = `perspective(1000px) scale(1.05) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    } else {
      card.classList.remove("tracking-3d");
      card.style.transform = '';
    }
  });
});
