import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

let data = "initial data";
let i = 0;
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});
app.listen(3000, () => {
  console.log("Server started on port 3000");
});

app.get("/getData", (req, res) => {
  res.json({
    data,
  });
});

app.get("/updateData", (req, res) => {
  data = "updated data" + ++i;
  res.json({
    data,
  });
});
