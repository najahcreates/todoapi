const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3901;

app.use(cors()); // 👈 Important!
app.use(express.json());

let todos = [
  { id: 1, task: "Learn JavaScript" },
  { id: 2, task: "Build an API" }
];

app.get('/todos', (req, res) => {
  res.json(todos);
});

app.post('/todos', (req, res) => {
  const newTodo = {
    id: todos.length + 1,
    task: req.body.task
  };
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

app.delete('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  todos = todos.filter(todo => todo.id !== id);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`API is running on http://localhost:${PORT}`);
});
