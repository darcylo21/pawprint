require('dotenv').config();
const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

const sslCert = process.env.DB_CA_CERT
  ? process.env.DB_CA_CERT
  : fs.readFileSync(path.join(__dirname, 'ca.pem')).toString();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
  ssl: {
    ca: sslCert,
  },
});

module.exports = pool;