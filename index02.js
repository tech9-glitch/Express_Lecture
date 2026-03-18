const express = require("express");
const app = express();

const user = [
  { id: 1, name: "Rakhi", branch: "ECE" },
  { id: 2, name: "Mittal", branch: "CSE" },
];
app.get("/users", (req, res) => {
  return res.json(users);
});
