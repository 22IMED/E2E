import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir le front (signup.html)
app.use(express.static(path.join(__dirname, "public")));

app.post("/signup", (req, res) => {
  const { username, email, password } = req.body;

  // Vérifie si les champs sont présents
  if (!username || !email || !password) {
    return res.status(400).send("Missing fields");
  }

  // Sinon, succès
  res.status(200).send("User created");
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
