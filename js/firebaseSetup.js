import { initializeApp } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "https://www.gstatic.com/firebasejs/10.11.0/firebase-auth.js";
import {
  getFirestore,
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  increment,
  onSnapshot,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "https://www.gstatic.com/firebasejs/10.11.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBOTiryfsXImTb-x6MhdaYp8bPNNyKgYyg",
  authDomain: "rank--up.firebaseapp.com",
  projectId: "rank--up",
  storageBucket: "rank--up.firebasestorage.app",
  messagingSenderId: "191458611762",
  appId: "1:191458611762:web:134a0afc42717c1daf622b",
  measurementId: "G-NCTZYN0EY4",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

function cleanUsername(username) {
  return (username || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9_]/g, "")
    .slice(0, 24);
}

function usernameFromEmail(email) {
  return cleanUsername(email.split("@")[0]) || "student";
}

function toClientProfile(data, firebaseUser) {
  const username = data?.username || usernameFromEmail(firebaseUser.email || "");
  const displayName = data?.displayName || data?.name || username.toUpperCase();

  return {
    uid: firebaseUser.uid,
    username,
    name: displayName,
    displayName,
    email: firebaseUser.email || data?.email || "",
    college: data?.college || "Unknown",
    exam: data?.exam || "Unknown",
    avatar: data?.avatar || "👽",
    xp: Number(data?.xp || 0),
    level: Number(data?.level || 1),
    streak: Number(data?.streak || 1),
  };
}

function publicProfile(user) {
  return {
    uid: user.uid,
    username: user.username,
    name: user.name || user.displayName || user.username,
    displayName: user.displayName || user.name || user.username,
    college: user.college || "Unknown",
    exam: user.exam || "Unknown",
    avatar: user.avatar || "👽",
    xp: Number(user.xp || 0),
    level: Number(user.level || 1),
    streak: Number(user.streak || 1),
    updatedAt: serverTimestamp(),
  };
}

async function createUserDocuments(profile) {
  await setDoc(doc(db, "users", profile.uid), {
    ...profile,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    lastLoginAt: serverTimestamp(),
    loginCount: 1,
  }, { merge: true });

  await setDoc(doc(db, "users", profile.uid, "stats", "summary"), {
    totalQuestions: 0,
    correctAnswers: 0,
    accuracy: 0,
    dailyChallengesDone: 0,
    gamesPlayed: 0,
    strongestSubject: "",
    weakestSubject: "",
    updatedAt: serverTimestamp(),
  }, { merge: true });

  await setDoc(doc(db, "leaderboard", profile.uid), publicProfile(profile), { merge: true });

  await addDoc(collection(db, "users", profile.uid, "xpTransactions"), {
    amount: 0,
    reason: "account_created",
    source: "auth",
    createdAt: serverTimestamp(),
  });
}

export async function createAccountInFirebase({ email, password, username, collegeName, targetExam }) {
  const credential = await createUserWithEmailAndPassword(auth, email, password);
  const cleanedUsername = cleanUsername(username) || usernameFromEmail(email);
  const displayName = cleanedUsername.toUpperCase();
  const profile = {
    uid: credential.user.uid,
    username: cleanedUsername,
    name: displayName,
    displayName,
    email,
    college: collegeName || "Unknown",
    exam: targetExam || "Unknown",
    avatar: "👽",
    xp: 0,
    level: 1,
    streak: 1,
  };

  await createUserDocuments(profile);
  return profile;
}

export async function signInWithFirebase({ email, password }) {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  const userRef = doc(db, "users", credential.user.uid);
  const profileSnap = await getDoc(userRef);

  let profile;
  if (profileSnap.exists()) {
    profile = toClientProfile(profileSnap.data(), credential.user);
    await updateDoc(userRef, {
      lastLoginAt: serverTimestamp(),
      loginCount: increment(1),
      updatedAt: serverTimestamp(),
    });
    await setDoc(doc(db, "leaderboard", profile.uid), publicProfile(profile), { merge: true });
  } else {
    profile = toClientProfile({}, credential.user);
    await createUserDocuments(profile);
  }

  return profile;
}

export async function signOutAccount() {
  await signOut(auth);
}

export async function syncUserToFirestore(user) {
  if (!user || !user.uid) return;

  const profile = {
    uid: user.uid,
    username: user.username,
    name: user.name || user.displayName || user.username,
    displayName: user.displayName || user.name || user.username,
    email: user.email || "",
    college: user.college || "Unknown",
    exam: user.exam || "Unknown",
    avatar: user.avatar || "👽",
    xp: Number(user.xp || 0),
    level: Number(user.level || 1),
    streak: Number(user.streak || 1),
  };

  await setDoc(doc(db, "users", user.uid), {
    ...profile,
    updatedAt: serverTimestamp(),
  }, { merge: true });

  await setDoc(doc(db, "leaderboard", user.uid), publicProfile(profile), { merge: true });
}

export async function syncDoubtsToFirestore(doubts) {
  await setDoc(doc(db, "app_data", "global_doubts"), {
    list: doubts || [],
    updatedAt: serverTimestamp(),
  }, { merge: true });
}

export async function syncChatsToFirestore(chatsObj, uid) {
  if (!uid) return;

  await setDoc(doc(db, "users", uid, "chatState", "friends"), {
    history: chatsObj || {},
    updatedAt: serverTimestamp(),
  }, { merge: true });
}

export async function fetchAllUsersFromFirestore() {
  const snapshot = await getDocs(collection(db, "leaderboard"));
  return snapshot.docs.map(item => item.data());
}

export async function fetchInitialData(uid) {
  const data = {
    doubts: [],
    chats: {},
    stats: null,
    achievements: [],
  };

  const doubtsSnap = await getDoc(doc(db, "app_data", "global_doubts"));
  if (doubtsSnap.exists()) data.doubts = doubtsSnap.data().list || [];

  if (uid) {
    const chatSnap = await getDoc(doc(db, "users", uid, "chatState", "friends"));
    if (chatSnap.exists()) {
      data.chats = chatSnap.data().history || {};
      data.friendList = chatSnap.data().list || [];
    }

    const notifSnap = await getDoc(doc(db, "users", uid, "appState", "notifications"));
    if (notifSnap.exists()) {
      data.notifications = notifSnap.data().list || [];
    }

    const statsSnap = await getDoc(doc(db, "users", uid, "stats", "summary"));
    if (statsSnap.exists()) data.stats = statsSnap.data();

    const achievementsSnap = await getDocs(collection(db, "users", uid, "achievements"));
    data.achievements = achievementsSnap.docs.map(item => item.data());
  }

  return data;
}

export async function sendFriendRequest(targetUid, senderUser) {
  const notifRef = doc(db, "users", targetUid, "appState", "notifications");
  const snap = await getDoc(notifRef);
  const list = snap.exists() ? (snap.data().list || []) : [];
  
  if (list.some(n => n.type === 'friend_request' && n.fromUid === senderUser.uid)) return;

  list.push({
    id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
    type: 'friend_request',
    fromUid: senderUser.uid,
    fromUsername: senderUser.username,
    fromName: senderUser.name,
    fromAvatar: senderUser.avatar,
    timestamp: Date.now()
  });

  await setDoc(notifRef, { list, updatedAt: serverTimestamp() }, { merge: true });
}

export async function manageNotificationQueue(uid, notifIdListToRemove) {
  const notifRef = doc(db, "users", uid, "appState", "notifications");
  const snap = await getDoc(notifRef);
  if (!snap.exists()) return;
  let list = snap.data().list || [];
  list = list.filter(n => !notifIdListToRemove.includes(n.id));
  await setDoc(notifRef, { list, updatedAt: serverTimestamp() }, { merge: true });
}

export async function syncFriendsListToFirestore(list, uid) {
  if (!uid) return;
  await setDoc(doc(db, "users", uid, "chatState", "friends"), {
    list: list || [],
    updatedAt: serverTimestamp(),
  }, { merge: true });
}

export async function forceAddFriendRemote(uidA, uidB, usernameA, usernameB) {
  const refA = doc(db, "users", uidA, "chatState", "friends");
  const snapA = await getDoc(refA);
  const listA = snapA.exists() ? (snapA.data().list || []) : [];
  if (!listA.includes(usernameB)) {
    listA.push(usernameB);
    await setDoc(refA, { list: listA }, { merge: true });
  }

  const refB = doc(db, "users", uidB, "chatState", "friends");
  const snapB = await getDoc(refB);
  const listB = snapB.exists() ? (snapB.data().list || []) : [];
  if (!listB.includes(usernameA)) {
    listB.push(usernameA);
    await setDoc(refB, { list: listB }, { merge: true });
  }
}

export function listenToNotifications(uid, callback) {
  if (!uid) return null;
  const notifRef = doc(db, "users", uid, "appState", "notifications");
  return onSnapshot(notifRef, (snap) => {
    if (snap.exists()) {
      callback(snap.data().list || []);
    } else {
      callback([]);
    }
  });
}
