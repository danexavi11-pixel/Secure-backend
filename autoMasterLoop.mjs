import fs from 'fs';
import fetch from 'node-fetch';

const LOGIN_URL = 'http://localhost:3000/login';
const USERS_URL = 'http://localhost:3000/users';
const TOKEN_FILE = 'token.txt';
const credentials = {
  email: 'stacey@example.com',
  password: 'yourpassword'
};

// Login function
async function login() {
  try {
    const res = await fetch(LOGIN_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });
    const data = await res.json();
    if (data.token) {
      fs.writeFileSync(TOKEN_FILE, data.token);
      console.log('Token saved/renewed');
      return data.token;
    } else {
      console.log('Login failed');
    }
  } catch (err) {
    console.error('Login error:', err);
  }
}

// Example call (you can automate this later)
login();
