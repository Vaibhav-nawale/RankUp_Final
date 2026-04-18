// d:\html codes\Quntaum Hackthon\anti\doubts.js

import { state } from './state.js';

// Inject Nexus-Specific Styles for the Split Layout
if (!document.getElementById("nexus-styles")) {
  const style = document.createElement("style");
  style.id = "nexus-styles";
  style.innerHTML = `
    .nexus-container {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      height: calc(100vh - 190px);
      min-height: 580px;
    }

    .nexus-panel {
      background: rgba(8, 20, 34, 0.9);
      border: 1px solid rgba(0, 245, 255, 0.15);
      border-radius: 20px;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      box-shadow: 0 10px 40px rgba(0,0,0,0.4);
    }

    .panel-header {
      padding: 16px 20px;
      background: rgba(0, 245, 255, 0.05);
      border-bottom: 1px solid rgba(0, 245, 255, 0.12);
      display: flex;
      align-items: center;
      gap: 14px;
    }

    .panel-header h3 {
      font-family: 'Orbitron', sans-serif;
      font-size: 0.85rem;
      letter-spacing: 1.5px;
      color: #fff;
      margin: 0;
      text-transform: uppercase;
    }

    .nexus-layout-split {
      display: flex;
      flex: 1;
      overflow: hidden;
    }

    .online-sidebar {
      width: 65px;
      border-right: 1px solid rgba(255, 255, 255, 0.06);
      padding: 15px 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 14px;
      background: rgba(0,0,0,0.25);
    }

    .online-avatar {
      width: 38px;
      height: 38px;
      border-radius: 50%;
      border: 2px solid var(--neon-cyan);
      background: #0a1628;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.9rem;
      position: relative;
      cursor: pointer;
      transition: 0.2s;
    }

    .online-avatar:hover { transform: scale(1.1); }
    .online-avatar::after {
      content: '';
      position: absolute;
      bottom: 0; right: 0;
      width: 10px; height: 10px;
      background: #39ff14;
      border-radius: 50%;
      border: 2px solid #0a1628;
    }

    .chat-feed {
      flex: 1;
      padding: 20px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 16px;
      background: radial-gradient(circle at top right, rgba(0,245,255,0.03), transparent);
    }

    .chat-bubble {
      max-width: 85%;
      padding: 12px 16px;
      border-radius: 16px;
      font-size: 0.9rem;
      line-height: 1.5;
      font-family: 'Rajdhani', sans-serif;
    }

    .bubble-peer { background: rgba(255, 255, 255, 0.04); color: rgba(255,255,255,0.9); align-self: flex-start; border-bottom-left-radius: 4px; border: 1px solid rgba(255,255,255,0.05); }
    .bubble-user { background: rgba(0, 245, 255, 0.12); color: #fff; align-self: flex-end; border-bottom-right-radius: 4px; border: 1px solid rgba(0,245,255,0.2); }
    .bubble-ai { background: rgba(131, 56, 236, 0.08); border: 1px solid rgba(131, 56, 236, 0.3); color: #fff; align-self: flex-start; border-bottom-left-radius: 4px; }

    .chat-input-area {
      padding: 16px;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      display: flex;
      gap: 10px;
      background: rgba(0,0,0,0.1);
    }

    .nexus-input {
      flex: 1;
      background: rgba(0, 0, 0, 0.4);
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: 10px;
      padding: 10px 15px;
      color: #fff;
      font-family: 'Rajdhani', sans-serif;
      outline: none;
      transition: 0.3s;
    }

    .nexus-input:focus { border-color: var(--neon-cyan); box-shadow: 0 0 10px rgba(0,245,255,0.1); }

    /* Sniper Popup Chatbot */
    .sniper-chat-popup {
      position: fixed;
      bottom: 90px;
      right: 24px;
      width: 360px;
      height: 480px;
      background: #081422;
      border: 2px solid var(--neon-cyan);
      border-radius: 24px;
      z-index: 10000;
      display: flex;
      flex-direction: column;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.8), 0 0 30px rgba(0, 245, 255, 0.2);
      animation: sniperSlide 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    }

    @keyframes sniperSlide { from { transform: translateY(30px) scale(0.9); opacity: 0; } to { transform: translateY(0) scale(1); opacity: 1; } }
  `;
  document.head.appendChild(style);
}

export function renderDoubts(render) {
  // Initialize Nexus chat history if missing
  if (!state.nexusChats) {
    state.nexusChats = {
      community: [
        { id: 1, user: "arjun_pro", text: "Anyone here knows the SN2 reaction mechanism?", time: "09:42 AM" },
        { id: 2, user: "priya_dev", text: "Yeah, it's a one-step bimolecular nucleophilic substitution.", time: "09:45 AM" }
      ],
      ai: [
        { id: 1, text: "Hello! I'm Akku, your study companion. Ask me any question about your syllabus!", time: "SYSTEM" }
      ]
    };
  }

  return `
    <div class="section-header stagger-in">
      <div class="section-title" style="font-family: 'Orbitron', sans-serif;">💬 STUDENT <span class="accent">NEXUS</span></div>
      <div style="font-size: 0.75rem; color: var(--neon-cyan); letter-spacing: 2px; font-weight: 800;">HUB ACTIVE</div>
    </div>

    <div class="nexus-container stagger-in">
      <!-- Left: Community Hub -->
      <div class="nexus-panel">
        <div class="panel-header">
          <div class="online-avatar" style="border-color: var(--neon-cyan); background: rgba(0,245,255,0.1); cursor: default;">💬</div>
          <div>
            <h3>Student Community Hub</h3>
            <div style="font-size: 0.65rem; color: rgba(255,255,255,0.5); font-family: 'Rajdhani', sans-serif;">Peer-to-Peer Interaction</div>
          </div>
        </div>
        <div class="nexus-layout-split">
          <div class="online-sidebar">
            <div class="online-avatar" title="You (Online)"><span>${state.user.username[0].toUpperCase()}</span></div>
            ${state.users.slice(0, 4).map(u => `
              <div class="online-avatar" title="${u.name} is online" style="border-color: rgba(255,255,255,0.2)">
                <span>${u.avatar}</span>
              </div>
            `).join("")}
          </div>
          <div class="chat-feed" id="community-chat-feed">
            ${state.nexusChats.community.map(msg => `
              <div class="chat-bubble ${msg.user === state.user.username ? 'bubble-user' : 'bubble-peer'}">
                <div style="font-size: 0.65rem; color: var(--neon-cyan); margin-bottom: 4px; font-weight: 700;">@${msg.user.toUpperCase()}</div>
                ${msg.text}
                <div style="font-size: 0.6rem; opacity: 0.4; text-align: right; margin-top: 4px;">${msg.time}</div>
              </div>
            `).join("")}
          </div>
        </div>
        <div class="chat-input-area">
          <input type="text" class="nexus-input" id="community-input" placeholder="Message the community...">
          <button class="btn btn-primary" data-action="send-community-msg" style="padding: 10px 18px; font-size: 0.75rem;">SEND</button>
        </div>
      </div>

      <!-- Right: Akku AI Assistant -->
      <div class="nexus-panel">
        <div class="panel-header">
          <div class="online-avatar" style="border-color: var(--neon-pink); background: rgba(255,45,120,0.1); cursor: default;">🤖</div>
          <div>
            <h3>Akku AI Agent</h3>
            <div style="font-size: 0.65rem; color: rgba(255,255,255,0.5); font-family: 'Rajdhani', sans-serif;">Academic Doubts Hub</div>
          </div>
        </div>
        <div class="chat-feed" id="ai-chat-feed">
          ${state.nexusChats.ai.map(msg => `
            <div class="chat-bubble ${msg.time === 'SYSTEM' ? 'bubble-ai' : 'bubble-user'}">
              ${msg.text}
            </div>
          `).join("")}
        </div>
        <div class="chat-input-area">
          <input type="text" class="nexus-input" id="ai-input" placeholder="Ask Akku something...">
          <button class="btn btn-primary" data-action="send-ai-msg" style="padding: 10px 18px; font-size: 0.75rem; background: var(--neon-pink) !important;">SEND</button>
        </div>
      </div>
    </div>

    <!-- Floating Trigger -->
    <div style="position: fixed; bottom: 24px; right: 24px; z-index: 10001;">
       <button class="btn btn-primary" data-action="toggle-sniper-chat" style="border-radius: 50%; width: 64px; height: 64px; font-size: 1.6rem; box-shadow: 0 0 30px rgba(0,245,255,0.4); border: 2px solid #fff;">❓</button>
    </div>

    <!-- Sniper Popup -->
    ${state.showSniperChat ? `
      <div class="sniper-chat-popup stagger-in">
        <div class="panel-header" style="border-top-left-radius: 24px; border-top-right-radius: 24px;">
           <div class="online-avatar" style="width: 30px; height: 30px; border-color: var(--neon-cyan);">🎯</div>
           <h3>Sniper Doubt Chat</h3>
           <button class="btn-ghost" data-action="toggle-sniper-chat" style="margin-left: auto; border: 0; color: #fff; font-size: 1.2rem; cursor: pointer;">✕</button>
        </div>
        <div class="chat-feed" style="background: rgba(0,0,0,0.4)">
           <div class="chat-bubble bubble-ai">Target Locked. Ready for your academic query. Type below to begin retrieval.</div>
        </div>
        <div class="chat-input-area" style="border-bottom-left-radius: 24px; border-bottom-right-radius: 24px;">
          <input type="text" class="nexus-input" placeholder="What's the doubt?">
          <button class="btn btn-primary" style="padding: 10px 18px; font-size: 0.75rem;">ASK</button>
        </div>
      </div>
    ` : ""}
  `;
}

export function handleDoubtsAction(event, render) {
  const actionTarget = event.target.closest("[data-action]");
  if (!actionTarget) return;

  const action = actionTarget.dataset.action;

  if (action === "toggle-sniper-chat") {
    state.showSniperChat = !state.showSniperChat;
    render();
  }

  if (action === "send-community-msg") {
    const input = document.getElementById("community-input");
    if (!input || !input.value.trim()) return;

    state.nexusChats.community.push({
      id: Date.now(),
      user: state.user.username,
      text: input.value.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
    render();
  }

  if (action === "send-ai-msg") {
    const input = document.getElementById("ai-input");
    if (!input || !input.value.trim()) return;

    const userMsg = input.value.trim();
    state.nexusChats.ai.push({ id: Date.now(), text: userMsg, time: "USER" });

    // Mock AI Response
    setTimeout(() => {
      state.nexusChats.ai.push({
        id: Date.now() + 1,
        text: `Analysis complete. Based on your query "${userMsg}", the core concept involves ${state.user.selectedExam || 'Computer Science'} fundamental principles. Would you like a deeper breakdown?`,
        time: "SYSTEM"
      });
      render();
    }, 800);

    render();
  }
}
