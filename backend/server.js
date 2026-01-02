const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let users = [];

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("Backend running");
});

// SIGNUP
app.post("/signup", (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.json({ message: "All fields required" });
  }

  const exists = users.find(u => u.email === email);
  if (exists) {
    return res.json({ message: "User already exists" });
  }

  users.push({ name, email, password });
  console.log("USERS:", users);

  res.json({ message: "Signup successful" });
});

// LOGIN
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (!user) {
    return res.json({ message: "Invalid email or password" });
  }

  res.json({
    message: "Login successful",
    name: user.name
  });
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
