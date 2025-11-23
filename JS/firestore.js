// firestore.js - simple Firestore helpers for products and user data
// Requires firebase-app and firebase-firestore SDKs
let db;
function initFirestore(firebase) {
  db = firebase.firestore();
}

// Fetch products collection (returns snapshot.docs.map...)
async function fetchProductsFromFirestore() {
  const snapshot = await db.collection('products').get();
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

// Add product for current user
async function addUserProduct(userId, product) {
  const ref = await db.collection('users').doc(userId).collection('products').add(product);
  return ref.id;
}
