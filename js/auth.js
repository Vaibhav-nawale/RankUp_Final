import { state, saveDatabase } from './state.js';
import {
  createAccountInFirebase,
  signInWithFirebase,
  fetchInitialData,
  fetchAllUsersFromFirestore,
} from './firebaseSetup.js';

let authMode = "signin";

function mergeUsers(localUsers, remoteUsers) {
  const byUsername = new Map();
  [...localUsers, ...remoteUsers].forEach(user => {
    if (user?.username) byUsername.set(user.username, user);
  });
  return [...byUsername.values()];
}

export function renderAuth() {
  const isSignup = authMode === "signup";

  return `
    <div class="login-wrap">
      <div class="cyber-rings-container">
        <div class="cyber-ring cyber-ring-1"></div>
        <div class="cyber-ring cyber-ring-2"></div>
      </div>
      <div class="cyber-dust-container">
        <div class="cyber-particles"></div>
        <div class="cyber-particles-2"></div>
      </div>
      <div class="login-card" style="max-height: 90vh; overflow-y: auto;">
        <h1>Rank - Up</h1>
        <div class="subtitle">${isSignup ? "Create your secure player account." : "Sign in and continue your streak."}</div>

        ${isSignup ? `
          <input type="text" id="auth-username" class="glass-input" placeholder="Choose username (e.g., rohan)" />
          <input type="text" id="auth-college" class="glass-input" placeholder="College Name (e.g., IIT Bombay)" />
          <select id="auth-target" class="glass-input" style="color: rgba(255,255,255,0.7); background: rgba(0,0,0,0.4)">
            <option value="" disabled selected>Select Target Goal</option>
            <option value="GATE CS">GATE CS / IT</option>
            <option value="Placements">Campus Placements</option>
            <option value="Other">Other</option>
          </select>
        ` : ""}
        
        <input type="email" id="auth-email" class="glass-input" placeholder="Email address" />
        <input type="password" id="auth-password" class="glass-input" placeholder="Password" />
        
        ${isSignup ? '<input type="password" id="auth-confirm" class="glass-input" placeholder="Confirm Password" />' : ""}

        <div id="auth-error" style="color: var(--pink); font-size: 0.8rem; margin-bottom: 10px; min-height: 16px;"></div>

        <button class="btn btn-primary" style="width: 100%; font-size: 1.1rem; padding: 16px;" data-action="submit-auth">
          ${isSignup ? "CREATE ACCOUNT" : "SIGN IN"}
        </button>

        <div style="margin-top: 24px; font-size: 0.8rem; color: rgba(255,255,255,0.4)">
          ${isSignup
            ? 'Already have an account? <span style="color: var(--cyan); cursor: pointer" data-action="toggle-auth">Sign In</span>'
            : 'No account? <span style="color: var(--cyan); cursor: pointer" data-action="toggle-auth">Sign Up</span>'}
        </div>
      </div>
    </div>
  `;
}

async function loadUserData(user, render) {
  state.user = user;
  state.profileUser = user.username;
  state.selectedExam = "";
  state.examNotice = "";
  state.tab = "login";
  sessionStorage.setItem("rankup_active_session", "1");

  const [privateResult, usersResult] = await Promise.allSettled([
    fetchInitialData(user.uid),
    fetchAllUsersFromFirestore(),
  ]);

  if (privateResult.status === "fulfilled") {
    const data = privateResult.value;
    if (data.doubts?.length) state.doubts = data.doubts;
    if (data.chats && Object.keys(data.chats).length) state.friendChats = data.chats;
    if (data.notifications) state.notifications = data.notifications;
    state.stats = data.stats || state.stats;
    state.achievements = data.achievements || state.achievements;
  } else {
    console.error("Could not load private user data", privateResult.reason);
  }

  if (usersResult.status === "fulfilled") {
    const allUsers = usersResult.value;
    if (allUsers.length) state.users = mergeUsers(state.users, allUsers);
  } else {
    console.error("Could not load leaderboard users", usersResult.reason);
  }

  saveDatabase();
  window.location.href = "./exam-selection.html";
}

export async function handleAuthAction(event, render) {
  const actionTarget = event.target.closest("[data-action]");
  if (!actionTarget) return;

  if (actionTarget.dataset.action === "toggle-auth") {
    authMode = authMode === "signin" ? "signup" : "signin";
    document.querySelector("#app").innerHTML = renderAuth();
    return;
  }

  if (actionTarget.dataset.action !== "submit-auth") return;

  const btn = actionTarget;
  const errorBox = document.getElementById("auth-error");
  const oldText = btn.innerText;
  
  const email = document.getElementById("auth-email").value.toLowerCase().trim();
  const password = document.getElementById("auth-password").value.trim();
  const username = document.getElementById("auth-username")?.value.trim();
  const confirmPassword = document.getElementById("auth-confirm")?.value.trim();
  const collegeName = document.getElementById("auth-college")?.value.trim();
  const targetExam = document.getElementById("auth-target")?.value;

  errorBox.innerText = "";

  if (authMode === "signup") {
    if (!username || !email || !password || !confirmPassword || !collegeName || !targetExam) {
      errorBox.innerText = "All fields are required for signup.";
      return;
    }
    if (password !== confirmPassword) {
      errorBox.innerText = "Passwords do not match.";
      return;
    }
  } else {
    if (!email || !password) {
      errorBox.innerText = "Email and password are required.";
      return;
    }
  }

  if (password.length < 6) {
    errorBox.innerText = "Password must be at least 6 characters.";
    return;
  }

  btn.innerText = "AUTHENTICATING...";
  btn.disabled = true;

  try {
    const user = authMode === "signup"
      ? await createAccountInFirebase({ email, password, username, collegeName, targetExam })
      : await signInWithFirebase({ email, password });

    btn.classList.add("glitch-text");
    btn.innerText = "ACCESS GRANTED";
    
    // Deciphering text animation delay
    let decipherInterval = setInterval(() => {
      const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#$@*&%!";
      let randomTxt = "";
      for (let i = 0; i < 14; i++) randomTxt += chars.charAt(Math.floor(Math.random() * chars.length));
      if (Math.random() > 0.5) btn.innerText = randomTxt;
      else btn.innerText = "ACCESS GRANTED";
    }, 80);

    setTimeout(async () => {
      clearInterval(decipherInterval);
      btn.innerText = "SYSTEM ONLINE";
      await loadUserData(user, render);
    }, 1200);

  } catch (error) {
    errorBox.innerText = error.message || "Authentication failed. Please try again.";
    btn.innerText = oldText;
    btn.disabled = false;
  }
}
