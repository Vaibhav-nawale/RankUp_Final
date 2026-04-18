import { state, getLevelInfo } from './state.js';
import { BADGES } from './constants.js';
import { sendFriendRequest } from './firebaseSetup.js';

let isEditing = false;

export function renderProfile(usernameToView) {
  if (!usernameToView) usernameToView = state.user.username;
  
  let viewUser = state.users.find(u => u.username === usernameToView) || state.user;

  // Toggle edit interface
  if (viewUser.username === state.user.username && isEditing) {
    return renderEditForm(viewUser);
  }

  const { level, xpPct } = getLevelInfo(viewUser.xp);
  
  const sortedUsers = [...state.users].sort((a, b) => b.xp - a.xp);
  const globalRank = sortedUsers.findIndex(u => u.username === viewUser.username) + 1;

  const college = viewUser.college || "Future Engineer";
  const target = viewUser.target || "GATE CS";
  const bio = viewUser.bio || "In the zone. Grinding competitive placements.";
  
  const friendCount = state.friendUsernames ? state.friendUsernames.length : 0;

  return `
    <div class="profile-layout">
      <!-- GAMER BANNER HEADER -->
      <div class="profile-header">
        <div class="profile-banner"></div>
        <div class="profile-avatar-container">
          <div class="profile-avatar">
            ${viewUser.avatar?.startsWith('data:image') ? `<img src="${viewUser.avatar}" style="width:100%; height:100%; object-fit:cover; border-radius:18px;" />` : (viewUser.avatar || '👤')}
          </div>
        </div>
        ${viewUser.username === state.user.username ? `
          <div style="position:absolute; top: 16px; right: 16px; z-index: 2; display: flex; gap: 10px;">
            <button class="btn btn-ghost" data-action="begin-edit" style="background: rgba(10,22,40,0.6); backdrop-filter: blur(8px);">✏️ Edit</button>
            <button class="btn btn-ghost logout-btn" data-tab="logout" style="position: static;">🚪 Log Out</button>
          </div>
        ` : `
          <div style="position:absolute; top: 16px; right: 16px; z-index: 2; display: flex; gap: 10px;">
            ${(state.friendUsernames || []).includes(viewUser.username) 
              ? `<button class="btn btn-primary" style="background: rgba(0,245,212,0.1); color: var(--cyan); border-color: rgba(0,245,212,0.3);" disabled>Friends ✓</button>` 
              : `<button class="btn btn-primary" data-action="send-friend-request-profile" data-uid="${viewUser.uid}" data-username="${viewUser.username}">Add Friend</button>`}
          </div>
        `}
      </div>

      <!-- IDENTITY BLOCK -->
      <div class="profile-identity">
        <h2 class="profile-name">${viewUser.name}</h2>
        <div class="profile-handles">
          <span class="profile-username">@${viewUser.username}</span>
          <span class="profile-separator">•</span>
          <span class="profile-college">🏛️ ${college}</span>
        </div>
        <div class="profile-target">
          <span class="target-badge">🎯 Target: ${target}</span>
        </div>
        <p class="profile-bio">"${bio}"</p>
      </div>

      <!-- CORE STATS: THE CYBER GRID -->
      <div class="stat-box">
        <div class="stat-item">
          <div class="stat-icon rank-icon">🏆</div>
          <div class="stat-value-container">
            <div class="stat-label">Global Rank</div>
            <div class="stat-val">#${globalRank > 0 ? globalRank : '-'}</div>
          </div>
        </div>
        
        <div class="stat-item level-stat-item">
          <div class="stat-icon level-icon">⚡</div>
          <div class="stat-value-container" style="width: 100%;">
            <div class="stat-label">Level ${level} <span class="xp-sub">(${viewUser.xp.toLocaleString()} XP)</span></div>
            <div class="profile-xp-bar-wrap">
              <img src="data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==" onload="setTimeout(() => this.nextElementSibling.style.width = '${xpPct}%', 50);" style="display:none;" />
              <div class="profile-xp-bar" style="width: 0%; transition: width 1.5s cubic-bezier(0.34, 1.56, 0.64, 1);"></div>
            </div>
          </div>
        </div>
        
        <div class="stat-item">
          <div class="stat-icon conn-icon">👥</div>
          <div class="stat-value-container">
            <div class="stat-label">Connections</div>
            <div class="stat-val">${friendCount}</div>
          </div>
        </div>
        
        <div class="stat-item">
          <div class="stat-icon streak-icon">🔥</div>
          <div class="stat-value-container">
            <div class="stat-label">Fire Streak</div>
            <div class="stat-val">${viewUser.streak} Days</div>
          </div>
        </div>
      </div>

      <!-- ACHIEVEMENT VAULT -->
      <div class="section-header" style="margin-top: 36px;">
        <div class="section-title">🎖 Achievement <span class="accent">Vault</span></div>
      </div>
      <div class="premium-badges-grid">
        ${BADGES.map((b) => `
          <div class="premium-badge-card ${b.earned ? "earned" : "locked"}" ${!b.earned ? 'onclick="window.triggerBadgeUnbox(this)"' : ''}>
            <div class="badge-icon-wrapper">
              <span class="badge-icon-inner">${b.icon}</span>
            </div>
            <div class="badge-info">
              <div class="badge-name">${b.label}</div>
              <div class="badge-desc">${b.desc}</div>
            </div>
            ${!b.earned ? '<div class="locked-overlay">🔒 LOCKED</div>' : ""}
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

function renderEditForm(user) {
  return `
    <div class="profile-layout" style="max-width: 600px; margin: 40px auto; background: rgba(255,255,255,0.03); padding: 30px; border-radius: 16px; border: 1px solid rgba(0,245,212,0.2); backdrop-filter: blur(10px);">
      <h2 style="margin-bottom: 24px; color: var(--cyan); font-size: 1.8rem;">
        <span style="margin-right: 10px;">✏️</span> Edit Profile
      </h2>
      <div style="display: flex; flex-direction: column; gap: 18px;">
        <div>
          <label style="display: block; margin-bottom: 8px; color: rgba(255,255,255,0.6); font-family: var(--mono); font-size: 0.8rem;">Player Name</label>
          <input type="text" id="edit-name" class="glass-input" value="${user.name}" style="margin:0;">
        </div>
        <div>
          <label style="display: block; margin-bottom: 8px; color: rgba(255,255,255,0.6); font-family: var(--mono); font-size: 0.8rem;">Profile Picture</label>
          <div class="avatar-selection-area">
            <div class="avatar-preview-box" id="avatar-preview-box">
              ${user.avatar?.startsWith('data:image') ? `<img src="${user.avatar}" />` : (user.avatar || '👤')}
            </div>
            <div class="avatar-options">
              <input type="hidden" id="edit-avatar" value="${user.avatar || '👤'}" />
              <div class="emoji-preset-row">
                ${['👨‍💻', '🥷', '🧙‍♂️', '🤖', '👾', '👤'].map(em => `
                  <div class="preset-avatar" onclick="document.getElementById('edit-avatar').value = '${em}'; document.getElementById('avatar-preview-box').innerHTML = '${em}'">${em}</div>
                `).join('')}
              </div>
              <input type="file" id="edit-avatar-file" style="display:none" accept="image/*" onchange="window.handleAvatarUpload(event)">
              <button class="btn btn-ghost" onclick="document.getElementById('edit-avatar-file').click()" style="font-size: 0.8rem; padding: 8px 12px; width: fit-content;">🖼️ Upload Image</button>
            </div>
          </div>
        </div>
        <div>
          <label style="display: block; margin-bottom: 8px; color: rgba(255,255,255,0.6); font-family: var(--mono); font-size: 0.8rem;">College 🏛️</label>
          <input type="text" id="edit-college" class="glass-input" value="${user.college || ''}" placeholder="e.g. Future Engineer" style="margin:0;">
        </div>
        <div>
          <label style="display: block; margin-bottom: 8px; color: rgba(255,255,255,0.6); font-family: var(--mono); font-size: 0.8rem;">Target Role 🎯</label>
          <input type="text" id="edit-target" class="glass-input" value="${user.target || ''}" placeholder="e.g. GATE CS or SDE Level 1" style="margin:0;">
        </div>
        <div>
          <label style="display: block; margin-bottom: 8px; color: rgba(255,255,255,0.6); font-family: var(--mono); font-size: 0.8rem;">Bio ✨</label>
          <textarea id="edit-bio" class="glass-input" style="height: 100px; resize: none; margin:0;" placeholder="In the zone. Grinding competitive placements.">${user.bio || ''}</textarea>
        </div>
        <div style="display: flex; gap: 12px; margin-top: 16px;">
          <button class="btn btn-primary" data-action="save-profile" style="flex: 1;">💾 Save Settings</button>
          <button class="btn btn-ghost" data-action="cancel-edit" style="width: 140px;">Cancel</button>
        </div>
      </div>
    </div>
  `;
}

export function handleProfileAction(event, render) {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  
  if (target.dataset.action === "send-friend-request-profile") {
    const btn = target;
    const { uid, username } = btn.dataset;
    const userToFriend = state.users.find(u => u.username === username);
    if(userToFriend && userToFriend.uid) {
        sendFriendRequest(userToFriend.uid, state.user).catch(console.error);
    }
    btn.innerText = "Request Sent!";
    btn.disabled = true;
    return;
  }

  if (target.dataset.action === "begin-edit") {
    isEditing = true;
    render();
  } else if (target.dataset.action === "cancel-edit") {
    isEditing = false;
    render();
  } else if (target.dataset.action === "save-profile") {
    const name = document.getElementById("edit-name").value.trim();
    const avatar = document.getElementById("edit-avatar").value.trim();
    const college = document.getElementById("edit-college").value.trim();
    const targetRole = document.getElementById("edit-target").value.trim();
    const bio = document.getElementById("edit-bio").value.trim();

    state.user.name = name || state.user.name;
    state.user.avatar = avatar || state.user.avatar || '👤';
    state.user.college = college;
    state.user.target = targetRole;
    state.user.bio = bio;
    
    // Sycn with local mock database elements so leaderboard and other areas update
    const dbIndex = state.users.findIndex(u => u.username === state.user.username);
    if (dbIndex !== -1) {
      state.users[dbIndex].name = state.user.name;
      state.users[dbIndex].avatar = state.user.avatar;
      state.users[dbIndex].college = state.user.college;
      state.users[dbIndex].target = state.user.target;
      state.users[dbIndex].bio = state.user.bio;
    }

    isEditing = false;
    render();
  }
}

window.handleAvatarUpload = function(event) {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      const img = new Image();
      img.onload = function() {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 200;
        const MAX_HEIGHT = 200;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) { height *= MAX_WIDTH / width; width = MAX_WIDTH; }
        } else {
          if (height > MAX_HEIGHT) { width *= MAX_HEIGHT / height; height = MAX_HEIGHT; }
        }
        
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        const base64Str = canvas.toDataURL("image/jpeg", 0.7);
        document.getElementById('edit-avatar').value = base64Str;
        document.getElementById('avatar-preview-box').innerHTML = `<img src="${base64Str}" />`;
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }
};

window.triggerBadgeUnbox = function(el) {
  if (el.classList.contains('unboxing')) return;
  el.classList.add('unboxing');
  el.classList.add('badge-unboxing');
  setTimeout(() => {
    el.classList.remove('locked');
    el.classList.add('earned');
    const lockOverlay = el.querySelector('.locked-overlay');
    if (lockOverlay) {
      lockOverlay.style.display = 'none';
      lockOverlay.remove();
    }
  }, 1500); // Wait for the shake explosion to complete
};
