const session = require("express-session");
const MySQLStore = require("express-mysql-session")(session);

const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "yourpassword",
  database: process.env.DB_NAME || "auth_db",
  waitForConnections: true,
  connectionLimit: 10,
});

module.exports = pool;

app.use(
  session({
    secret: process.env.SESSION_SECRET || "your-secret-key",
    resave: false,
    saveUninitialized: false,
    store: sessionStore,         // ✅ Use MySQL to store sessions
    cookie: {
      httpOnly: true,
      secure: false,             // true in production (HTTPS)
      maxAge: 1000 * 60 * 60 * 24,
    },
  })
);