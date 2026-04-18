import { state, getLevelInfo } from './state.js';
import { sendFriendRequest } from './firebaseSetup.js';

function getFriends() {
  return state.friendUsernames
    .map(username => state.users.find(user => user.username === username))
    .filter(Boolean)
    .filter(user => user.username !== state.user.username);
}

function getActiveFriend(friends) {
  if (!friends.length) return null;

  const activeFriend = friends.find(friend => friend.username === state.activeFriend);
  if (activeFriend) return activeFriend;

  state.activeFriend = friends[0].username;
  return friends[0];
}

function formatTime() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export function renderFriends() {
  const friends = getFriends();
  const activeFriend = getActiveFriend(friends);
  const messages = activeFriend ? state.friendChats[activeFriend.username] || [] : [];

  return `
    <div class="section-header">
      <div class="section-title">Friends <span class="accent">Chat</span></div>
      <div style="font-size: 0.75rem; opacity: 0.5; font-family: var(--mono)">${friends.length} FRIENDS ONLINE</div>
    </div>

    <div class="friends-layout">
      <aside class="friends-sidebar">
        <div class="friends-panel-title">Your Friends</div>
        
        <!-- ADD FRIEND MODULE -->
        <div style="padding: 12px; border-bottom: 1px solid rgba(255,255,255,0.05); position: relative;">
          <div style="display: flex; gap: 8px;">
            <input type="text" id="add-friend-input" style="flex: 1; padding: 8px; font-size: 0.8rem; background: rgba(0,0,0,0.2); border: 1px solid rgba(255,255,255,0.1); border-radius: 6px; color: white;" placeholder="Find @username" autocomplete="off" onkeyup="window.filterFriendSearch(event)" onfocus="window.filterFriendSearch(event)" />
            <button class="btn btn-primary" data-action="add-friend" style="padding: 8px 12px; font-size: 0.8rem;">Add</button>
          </div>
          <div id="search-dropdown" class="search-dropdown" style="display: none;"></div>
          ${state.friendError ? `<div style="color: var(--pink); font-size: 0.7rem; margin-top: 6px;">${state.friendError}</div>` : ''}
        </div>

        ${friends.map(friend => {
          const { level } = getLevelInfo(friend.xp);
          return `
            <button class="friend-row ${activeFriend?.username === friend.username ? "active" : ""}" data-action="select-friend" data-friend="${friend.username}">
              <span class="friend-avatar">${friend.avatar?.startsWith('data:image') ? `<img src="${friend.avatar}" style="width:100%; height:100%; object-fit:cover; border-radius:inherit;" />` : (friend.avatar || "👤")}</span>
              <span class="friend-info">
                <span class="friend-name">${friend.name}</span>
                <span class="friend-meta">@${friend.username} | Lvl ${level} | ${friend.streak}d streak</span>
              </span>
              <span class="friend-status"><span class="sonar-active"></span></span>
            </button>
          `;
        }).join("")}
      </aside>

      <section class="chat-panel">
        ${activeFriend ? `
          <div class="chat-header">
            <div class="chat-user">
              <span class="friend-avatar">${activeFriend.avatar?.startsWith('data:image') ? `<img src="${activeFriend.avatar}" style="width:100%; height:100%; object-fit:cover; border-radius:inherit;" />` : (activeFriend.avatar || "👤")}</span>
              <div>
                <div class="friend-name">${activeFriend.name}</div>
                <div class="friend-meta">@${activeFriend.username} | active now</div>
              </div>
            </div>
            <button class="btn btn-ghost" style="padding: 8px 14px; font-size: 0.8rem" data-tab="profile" data-user="${activeFriend.username}">
              View Profile
            </button>
          </div>

          <div class="chat-messages">
            ${messages.map((message, i) => {
              const mine = message.from === "me" || message.from === state.user.username;
              return `
                <div class="chat-bubble chat-slide-in ${mine ? "mine" : ""}" style="animation-delay: ${Math.min(i * 0.05, 0.5)}s;">
                  <div>${message.text}</div>
                  <span>${message.time}</span>
                </div>
              `;
            }).join("")}
          </div>

          <div class="chat-input-row">
            <input id="friend-message-input" class="chat-input" type="text" placeholder="Message ${activeFriend.name}" />
            <button class="btn btn-primary" data-action="send-friend-message">Send</button>
          </div>
        ` : `
          <div class="empty-chat">
            <div style="font-size: 2rem; margin-bottom: 8px">👥</div>
            <div>No friends to chat with yet.</div>
            <div style="font-size: 0.8rem; opacity: 0.6; margin-top: 8px">Use the search bar on the left to add your first friend!</div>
          </div>
        `}
      </section>
    </div>
  `;
}

export function handleFriendsAction(event, render) {
  const actionTarget = event.target.closest("[data-action]");
  if (!actionTarget) return;

  if (actionTarget.dataset.action === "view-searched-profile") {
    state.tab = "profile";
    state.profileUser = actionTarget.dataset.username;
    render();
    return;
  }

  if (actionTarget.dataset.action === "add-friend") {
    state.friendError = null;
    const input = document.getElementById("add-friend-input");
    const targetUsername = input?.value.toLowerCase().trim();

    if (!targetUsername) return;

    if (targetUsername === state.user.username) {
      state.friendError = "You cannot add yourself.";
      render(); return;
    }

    if (state.friendUsernames.includes(targetUsername)) {
      state.friendError = "Already on your friends list.";
      render(); return;
    }

    // Check if user exists in the system
    const userExists = state.users.find(u => u.username === targetUsername);
    if (!userExists || !userExists.uid) {
      state.friendError = "User not found in the database.";
      render(); return;
    }

    // Send the Firebase Friend Request
    sendFriendRequest(userExists.uid, state.user).catch(console.error);
    
    // UI Feedback
    state.friendError = null;
    input.value = "";
    input.placeholder = `Request sent to @${targetUsername}!`;
    setTimeout(() => {
      input.placeholder = "Find @username";
      render();
    }, 2000);
    render();
  }

  if (actionTarget.dataset.action === "select-friend") {
    state.friendError = null;
    state.activeFriend = actionTarget.dataset.friend;
    render();
  }

  if (actionTarget.dataset.action === "send-friend-message") {
    const input = document.getElementById("friend-message-input");
    const text = input?.value.trim();
    if (!text || !state.activeFriend) return;

    if (!state.friendChats[state.activeFriend]) {
      state.friendChats[state.activeFriend] = [];
    }

    state.friendChats[state.activeFriend].push({
      from: "me",
      text,
      time: formatTime(),
    });

    render();
  }
}

window.filterFriendSearch = function(event) {
  const query = event.target.value.toLowerCase().trim();
  const dropdown = document.getElementById("search-dropdown");
  if (!dropdown) return;

  const availableUsers = state.users.filter(u => 
    u.username && u.name && 
    u.username !== state.user.username && 
    !state.friendUsernames.includes(u.username) &&
    (u.username.toLowerCase().includes(query) || u.name.toLowerCase().includes(query))
  ).slice(0, 15);

  if (availableUsers.length === 0) {
    dropdown.innerHTML = `<div style="padding: 10px; opacity: 0.5; font-size: 0.8rem; text-align: center;">No users found</div>`;
  } else {
    dropdown.innerHTML = availableUsers.map(u => `
      <div class="search-dropdown-item" data-action="view-searched-profile" data-username="${u.username}">
        <span class="user-search-av">${u.avatar?.startsWith('data:image') ? `<img src="${u.avatar}" />` : (u.avatar || '👤')}</span>
        <div style="display: flex; flex-direction: column;">
          <span style="font-weight: 600; font-size: 0.85rem">${u.name}</span>
          <span style="font-size: 0.7rem; opacity: 0.5;">@${u.username}</span>
        </div>
      </div>
    `).join('');
  }
  dropdown.style.display = 'block';
};
