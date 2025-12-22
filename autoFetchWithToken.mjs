import fetch from 'node-fetch';
import fs from 'fs';

const USERS_URL = 'http://localhost:3000/users';

async function fetchUsers() {
  try {
    const token = fs.readFileSync('token.txt', 'utf-8');
    const res = await fetch(USERS_URL, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await res.json();
    console.log('Fetched Users:', data);
  } catch (err) {
    console.error('Error fetching users:', err);
  }
}

fetchUsers();
