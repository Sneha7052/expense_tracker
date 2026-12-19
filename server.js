require('dotenv').config();
const db = require('./db');
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(require('path').join(__dirname, 'frontend')));

app.get('/health', (req, res) => {
    res.send('Expense Tracker Backend is running');
});

//add transaction (post request) ke liye
app.post('/transactions', (req, res) => {
    const { description, amount, type, category, transaction_date } = req.body;
    const sql = 'INSERT INTO transactions (title, amount, type, category, transaction_date) VALUES (?, ?, ?, ?, ?)';
    db.query(sql, [description, amount, type, category, transaction_date], (err, result) => {
        if (err) { //now sending feedback
            res.status(500).send(err);
            return;
        } else {
            res.send('Transaction added successfully');
        }
    });
});

// fetch records (get request)
app.get('/transactions', (req, res) => {
    const sql = 'SELECT * FROM transactions';

    db.query(sql, (err, results) => {
        if (err) {
            res.status(500).json({ error: 'Failed to fetch transactions' });
        } else {
            res.json(results);
        }
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
