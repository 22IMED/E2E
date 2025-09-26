import express from "express";

const app = express();
app.use(express.json());

// "Base de données" en mémoire
let users = [];

// GET /users → liste tous les utilisateurs
app.get("/users", (req, res) => {
  res.json(users);
});

// POST /users → crée un nouvel utilisateur
app.post("/users", (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ error: "Missing fields" });
  }

  const newUser = { id: users.length + 1, username, email, password };
  users.push(newUser);
  res.status(201).json(newUser);
});

// DELETE /users/:id → supprime un utilisateur
app.delete("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = users.findIndex(u => u.id === id);

  if (index === -1) return res.status(404).json({ error: "User not found" });

  users.splice(index, 1);
  res.status(200).json({ message: "User deleted" });
});

app.listen(4000, () => {
  console.log("API running on http://localhost:4000");
});
