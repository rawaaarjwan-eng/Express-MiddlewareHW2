const express = require("express");
const app = express();
const port = 3000;

// Middleware לרישום בקשות
app.use((req, res, next) => {
  const method = req.method;
  const url = req.originalUrl;
  const datetime = new Date().toLocaleString();
  console.log(`[${datetime}] ${method} ${url}`);
  next(); // ממשיכים ל-route הבא
});

// Middleware הרשאות ל-/admin בלבד
function checkAdmin(req, res, next) {
  const user = req.query.user;
  if (user === "admin") {
    next(); // המשתמש מורשה, ממשיכים
  } else {
    res.status(403).send("Access Denied"); // משתמש לא מורשה
  }
}

// מסלולים

// דף הבית
app.get("/", (req, res) => {
  res.send("ברוכים הבאים לדף הבית!");
});

// דף הניהול – רק למורשים
app.get("/admin", checkAdmin, (req, res) => {
  res.send("ברוכים הבאים לעמוד הניהול!");
});

// דף ציבורי – פתוח לכולם
app.get("/public", (req, res) => {
  res.send("זהו דף ציבורי.");
});

// 404 - כל שאר הבקשות
app.use((req, res) => {
  res.status(404).send("404 Not Found");
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
