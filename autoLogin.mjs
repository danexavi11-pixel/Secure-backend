import fetch from 'node-fetch';
import fs from 'fs';

const LOGIN_URL = 'http://localhost:3000/login';
const credentials = {
  email: 'stacey@example.com',
  password: '123456'
};

async function login() {
  try {
    const res = await fetch(LOGIN_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });
    const data = await res.json();
    if (data.token) {
      fs.writeFileSync('token.txt', data.token);
      console.log('Token saved to token.txt');
      return data.token;
    } else {
      console.error('Login failed:', data);
    }
  } catch (err) {
    console.error('Error logging in:', err);
  }
}

login();
