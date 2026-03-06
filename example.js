// Example usage of the Login System API
// This file demonstrates how to interact with the API using fetch

// ===== API BASE URL =====
const API_URL = 'http://localhost:3000';

// ===== 1. REGISTER A NEW USER =====
async function registerUser(username, password) {
  try {
    console.log('📝 Registering user:', username);
    const response = await fetch(`${API_URL}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ username, password }),
      credentials: 'include' // Include cookies
    });

    const data = await response.json();
    console.log('Response:', data);
    return data;
  } catch (error) {
    console.error('Error:', error);
  }
}

// ===== 2. LOGIN USER =====
async function loginUser(username, password) {
  try {
    console.log('🔐 Logging in user:', username);
    const response = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ username, password }),
      credentials: 'include' // Include cookies
    });

    const data = await response.json();
    console.log('Response:', data);
    return data;
  } catch (error) {
    console.error('Error:', error);
  }
}

// ===== 3. ACCESS DASHBOARD (Protected Route) =====
async function accessDashboard() {
  try {
    console.log('📊 Accessing dashboard...');
    const response = await fetch(`${API_URL}/dashboard`, {
      method: 'GET',
      credentials: 'include' // Include cookies
    });

    const data = await response.json();
    console.log('Response:', data);
    return data;
  } catch (error) {
    console.error('Error:', error);
  }
}

// ===== 4. LOGOUT USER =====
async function logoutUser() {
  try {
    console.log('👋 Logging out...');
    const response = await fetch(`${API_URL}/logout`, {
      method: 'GET',
      credentials: 'include' // Include cookies
    });

    const data = await response.json();
    console.log('Response:', data);
    return data;
  } catch (error) {
    console.error('Error:', error);
  }
}

// ===== EXAMPLE WORKFLOW =====
async function exampleWorkflow() {
  console.log('\n╔════════════════════════════════════════╗');
  console.log('║        LOGIN SYSTEM - EXAMPLE         ║');
  console.log('╚════════════════════════════════════════╝\n');

  // Step 1: Register
  console.log('--- STEP 1: REGISTER NEW USER ---');
  await registerUser('john_doe', 'password123');

  // Step 2: Try to register again (should fail)
  console.log('\n--- STEP 2: TRY TO REGISTER DUPLICATE ---');
  await registerUser('john_doe', 'password123');

  // Step 3: Login
  console.log('\n--- STEP 3: LOGIN USER ---');
  await loginUser('john_doe', 'password123');

  // Step 4: Access dashboard (should work)
  console.log('\n--- STEP 4: ACCESS DASHBOARD ---');
  await accessDashboard();

  // Step 5: Logout
  console.log('\n--- STEP 5: LOGOUT USER ---');
  await logoutUser();

  // Step 6: Try to access dashboard (should fail)
  console.log('\n--- STEP 6: TRY TO ACCESS DASHBOARD AFTER LOGOUT ---');
  await accessDashboard();

  // Step 7: Login with wrong password (should fail)
  console.log('\n--- STEP 7: LOGIN WITH WRONG PASSWORD ---');
  await loginUser('john_doe', 'wrongpassword');
}

// Run the example (uncomment to run in browser console)
// exampleWorkflow();

console.log('📌 To run the example workflow, execute: exampleWorkflow()');
