import express from "express";
import bodyParser from "body-parser";

const app = express();
app.use(bodyParser.json());
const PORT = 5111;

app.listen(PORT, () => {
  console.log(`server is running at PORT ${PORT}`);
});

app.all("/", (req, res) => {
  res.send("I am UP");
});

let todos = [
  {
    id: "1",
    title: "Buy Milk",
    completed: false,
  },
  { id: "2", title: "Buy Eggs", completed: false },
  {
    id: "3",
    title: "Buy Bread",
    completed: false,
  },
  {
    id: "4",
    title: "Buy Butter",
    completed: false,
  },
];

app.get("/todos", (req, res) => {
  res.json(todos);
});

app.post("/todos", (req, res) => {
  const newTodo = req.body;
  todos.push(newTodo);
  res.json({
    message: "New todo added.",
  });
});

app.put("/update", (req, res) => {
  const updateValue = req.body;
  todos.forEach((val) => {
    if (val.id === updateValue.id) {
      todos;
    }
  });
});
