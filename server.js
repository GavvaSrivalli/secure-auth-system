const express = require("express");
const path = require("path");
const { open } = require("sqlite");
const sqlite3 = require("sqlite3");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

const dbPath = path.join(__dirname, "userDatabase.db");

let db;


(async () => {
  try {
    db = await open({
      filename: dbPath,
      driver: sqlite3.Database
    });

    await db.run(`
      CREATE TABLE IF NOT EXISTS user (
        user_id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE,
        password TEXT
      );
    `);

    const PORT = 5000;

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT} 🚀`);
    });

  } catch (error) {
    console.error("Startup error:", error);
  }
})();


//  Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];

  if (!authHeader) {
    return res.status(401).send("Token missing");
  }

  const token = authHeader.split(" ")[1];

  try {
    const payload = jwt.verify(token, "My_Secret_token");
    req.user = payload;
    next();
  } catch {
    res.status(401).send("Invalid or expired token");
  }
};

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "login.html"));
});

//  Register
app.post("/register", async (req, res) => {
  const { username, password } = req.body;

  const existing = await db.get(
    "SELECT * FROM user WHERE username = ?",
    [username]
  );

  if (existing) {
    return res.status(400).send("User already exists");
  }

  const hashed = await bcrypt.hash(password, 12);

  await db.run(
    "INSERT INTO user (username, password) VALUES (?, ?)",
    [username, hashed]
  );

  res.send("User created successfully 🚀");
});


// Login
app.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const user = await db.get(
    "SELECT * FROM user WHERE username = ?",
    [username]
  );

  if (!user) {
    return res.status(400).send("User not found");
  }

  const match = await bcrypt.compare(password, user.password);

  if (!match) {
    return res.status(400).send("Invalid password");
  }

  const token = jwt.sign(
    { username: user.username },
    "My_Secret_token"
  );

  res.send({ token });
});


// Protected route
app.get("/profile", authenticateToken, (req, res) => {
  res.json({ username: req.user.username });
});