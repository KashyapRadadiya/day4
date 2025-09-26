// server.js
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;


app.get('/', (req, res) => {
res.send('Hello from Task 4 DevOps Project!');
});


// Health endpoint - useful for readiness/liveness checks
// new features with health endpoint
app.get('/health', (req, res) => {
res.json({ status: 'ok', timestamp: new Date().toISOString() });
});


app.listen(PORT, () => console.log(`Server running on port ${PORT}`));