// auth.js - simple Firebase Email/Password auth helpers
// Requires firebase-app and firebase-auth SDKs
let auth;
function initAuth(firebase) {
  auth = firebase.auth();
}

async function signUp(email, password) {
  return auth.createUserWithEmailAndPassword(email, password);
}

async function signIn(email, password) {
  return auth.signInWithEmailAndPassword(email, password);
}

async function signOutUser() {
  return auth.signOut();
}

function onAuthStateChanged(callback) {
  return auth.onAuthStateChanged(callback);
}
