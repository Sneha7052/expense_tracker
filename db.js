const mysql = require('mysql2');
const db = mysql.createConnection({
    host: process.env.MYSQLHOST || 'localhost',
    port: process.env.MYSQLPORT || 3306,
    user: process.env.MYSQLUSER || 'root',
    password: process.env.MYSQLPASSWORD || '7052',
    database: process.env.MYSQLDATABASE || 'expense_tracker',
    allowPublicKeyRetrieval: true
});

db.connect((err) => {
    if (err) {
        console.log('not connected', err);
        return;
    }
    console.log('sql connectd');
    db.query(`CREATE TABLE IF NOT EXISTS transactions (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        amount DECIMAL(12,2) NOT NULL,
        type VARCHAR(20) NOT NULL,
        category VARCHAR(100),
        transaction_date DATE
    )`, (e) => { if (e) console.log('table create failed', e); });
});
module.exports = db;
