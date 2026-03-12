const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

/* ---------------- USERS ---------------- */

let users = [
  {
    id: 1,
    email: "test@test.com",
    password: "12345678"
  }
];

/* ---------------- EXPENSES ---------------- */

let expenses = [
  { id: 1, title: "Food", amount: 500, category: "Food" },
  { id: 2, title: "Transport", amount: 200, category: "Travel" }
];

/* ---------------- AUTH APIs ---------------- */

app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (!user) {
    return res.status(401).json({
      message: "Invalid credentials"
    });
  }

  res.json({
    token: "demo-token",
    user
  });
});

app.post("/api/auth/register", (req, res) => {

  const { name, email, password } = req.body;

  const existingUser = users.find(u => u.email === email);

  if (existingUser) {
    return res.status(400).json({
      message: "User already exists"
    });
  }

  const newUser = {
    id: Date.now(),
    name,
    email,
    password
  };

  users.push(newUser);

  res.json({
    token: "demo-token",
    user: newUser
  });

});

app.get("/api/auth/me", (req, res) => {
  res.json({
    id: 1,
    email: "test@test.com"
  });
});

/* ---------------- EXPENSE APIs ---------------- */

app.get("/api/expenses", (req, res) => {
  res.json(expenses);
});

app.post("/api/expenses", (req, res) => {
  const newExpense = {
    id: Date.now(),
    ...req.body
  };

  expenses.push(newExpense);

  res.json(newExpense);
});

/* ---------------- DASHBOARD ---------------- */

app.get("/api/dashboard/summary", (req, res) => {

  const totalExpenses = expenses.reduce(
    (sum, e) => sum + Number(e.amount),
    0
  );

  res.json({
    totalExpenses,
    count: expenses.length
  });

});

/* ---------------- SERVER ---------------- */

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("API running on port " + PORT);
});