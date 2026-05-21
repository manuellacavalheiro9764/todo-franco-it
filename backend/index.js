const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let tasks = [];
let currentId = 1;

// GET /tasks - listar tarefas
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// POST /tasks - criar tarefa
app.post("/tasks", (req, res) => {
  const { title } = req.body;

  if (!title || title.trim() === "") {
    return res.status(400).json({ error: "Título é obrigatório." });
  }

  const newTask = {
    id: currentId++,
    title: title.trim(),
    completed: false,
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// DELETE /tasks/:id - deletar tarefa
app.delete("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);

  const taskIndex = tasks.findIndex((task) => task.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({ error: "Tarefa não encontrada." });
  }

  tasks.splice(taskIndex, 1);
  res.json({ message: "Tarefa removida com sucesso." });
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});