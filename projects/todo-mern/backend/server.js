const express = require("express");
const app = express();
const PORT = 5000;

app.get("/", (req, res) => {
  res.send("Welcome to To-Do List Application!.Get started by creating your first task.");
});

app.get("/about", (req, res) => {
  res.send("This is my first MERN project.");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
