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
});
module.exports = db;
