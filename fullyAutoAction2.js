import fs from 'fs';
import fetch from 'node-fetch';

// Example: append some log to a file
function logAction() {
  fs.appendFileSync('action.log', `Action executed at ${new Date()}\n`);
  console.log('Logged action to action.log');
}

// Example: another fetch
async function fetchExample2() {
  try {
    const res = await fetch('http://localhost:3000/users');
    const data = await res.json();
    console.log('Fetched from /users again:', data);
  } catch (err) {
    console.error('Fetch error:', err);
  }
}

// Main function
async function main() {
  logAction();
  await fetchExample2();
}

main();
