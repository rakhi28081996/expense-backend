const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let expenses = [
  { id: 1, title: "Food", amount: 500, category: "Food" },
  { id: 2, title: "Transport", amount: 200, category: "Travel" }
];

app.get("/api/auth/me", (req, res) => {
  res.json({
    id: 1,
    name: "Demo User",
    email: "demo@email.com"
  });
});

app.get("/api/expenses", (req, res) => {
  res.json(expenses);
});

app.post("/api/expenses", (req, res) => {
  const newExpense = {
    id: Date.now(),
    ...req.body
  };
  expenses.push(newExpense);
  res.status(201).json(newExpense);
});

app.get("/api/dashboard/summary", (req, res) => {
  const total = expenses.reduce((sum, e) => sum + Number(e.amount), 0);
  res.json({
    totalExpenses: total,
    count: expenses.length
  });
});

//app.listen(3000, () => console.log("API running on port 3000"));
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
 console.log("API running on port " + PORT);
});