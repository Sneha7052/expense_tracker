
const mysql = require('mysql2');
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '7052',
    database: 'expense_tracker'
});

db.connect((err) => {
    if (err) {
        console.log('not connected', err);
        return;
    }
    console.log('sql connectd');
});
module.exports = db;