const mysql = require('mysql2');

const db = mysql.createConnection({
   host: 'backend_IP',
   port: '3306',
   user: 'SQL_USER_NAME',
   password: 'SQL_PASSWORD',
   database: 'react_node_app'
});

module.exports = db;