const express = require('express');
const fs = require('fs');
const bcrypt = require('bcryptjs');  // we will install this
const app = express();
app.use(express.json());

let users = [];
if (fs.existsSync('users.json')) {
    users = JSON.parse(fs.readFileSync('users.json'));
}

// REGISTER
app.post('/register', async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ error: 'Missing data' });
    if (users.find(u => u.username === username)) return res.status(409).json({ error: 'User exists' });

    const hashedPassword = await bcrypt.hash(password, 10);
    users.push({ username, password: hashedPassword });
    fs.writeFileSync('users.json', JSON.stringify(users, null, 2));
    res.json({ success: true });
});

// LOGIN
app.post('/login', async (req, res) => {
    const { username, password } = req.body;
    const user = users.find(u => u.username === username);
    if (!user) return res.status(404).json({ error: 'User not found' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: 'Wrong password' });

    res.json({ success: true });
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
