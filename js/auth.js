// js/auth.js
// Register a new user
async function registerUser(email, password, role) {
  try {
    // Validate inputs
    if (!email || !password || !['admin', 'user'].includes(role)) {
      throw new Error('Invalid input');
    }
    const userCredential = await auth.createUserWithEmailAndPassword(email, password);
    await db.collection('users').doc(userCredential.user.uid).set({
      email,
      role,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    log('User registered', { email, role });
    alert('Registration successful');
    window.location.href = role === 'admin' ? 'admin.html' : 'user.html';
  } catch (error) {
    log('Registration error', { error: error.message });
    alert(`Error: ${error.message}`);
  }
}

// Login user
async function loginUser(email, password) {
  try {
    const userCredential = await auth.signInWithEmailAndPassword(email, password);
    const userDoc = await db.collection('users').doc(userCredential.user.uid).get();
    if (!userDoc.exists) throw new Error('User not found');
    const role = userDoc.data().role;
    log('User logged in', { email, role });
    window.location.href = role === 'admin' ? 'admin.html' : 'user.html';
  } catch (error) {
    log('Login error', { error: error.message });
    alert(`Error: ${error.message}`);
  }
}

// Logout user
function logoutUser() {
  auth.signOut().then(() => {
    log('User logged out');
    window.location.href = 'index.html';
  }).catch(error => {
    log('Logout error', { error: error.message });
    alert(`Error: ${error.message}`);
  });
}
