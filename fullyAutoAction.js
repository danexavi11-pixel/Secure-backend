import fs from 'fs';
import fetch from 'node-fetch';

// Read token from file
function getToken() {
  if (fs.existsSync('token.txt')) {
    return fs.readFileSync('token.txt', 'utf-8');
  } else {
    console.log('No token found');
    return null;
  }
}

// Example: read users.json
function readLocalUsers() {
  if (fs.existsSync('users.json')) {
    const data = fs.readFileSync('users.json', 'utf-8');
    console.log('Read users.json:', data);
  } else {
    console.log('users.json not found');
  }
}

// Fetch protected /users endpoint
async function fetchUsers() {
  const token = getToken();
  if (!token) return;

  try {
    const res = await fetch('http://localhost:3000/users', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await res.json();
    console.log('Fetched from /users with token:', data);
  } catch (err) {
    console.error('Fetch error:', err);
  }
}

// Main
async function main() {
  readLocalUsers();
  await fetchUsers();
}

main();
