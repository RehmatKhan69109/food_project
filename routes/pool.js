var mysql = require('mysql');

const pool = mysql.createPool({
    host: 'localhost',
    port: 3306,
    user: 'root',
    password: 'root',
    database: 'food',
    multipleStatements: true,
    connectionLimit: 100
});

module.exports = pool;