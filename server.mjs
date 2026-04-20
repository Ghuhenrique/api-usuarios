import express from "express";
import autenticar from "./middleware/autenticar.mjs";

const app = express();
app.use(express.json());

app.get("/usuarios", (req, res) => {
  res.json({ mensagem: "Lista de usuarios" });
});

app.post("/usuarios", autenticar, (req, res) => {
  res.json({ mensagem: "Usuario criado" });
});

app.put("/usuarios/:id", autenticar, (req, res) => {
  res.json({ mensagem: "Usuario atualizado" });
});

app.delete("/usuarios/:id", autenticar, (req, res) => {
  res.json({ mensagem: "Usuario removido" });
});

export default app;

// Só inicia se executar diretamente
if (process.env.NODE_ENV !== "test") {
  app.listen(3000, () => {
    console.log("Servidor rodando");
  });
}