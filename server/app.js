const express = require("express");
const { connection } = require("./database/db");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello World!");
});

connection.connect((err) => {
  if (err) {
    console.error("Error connecting to the database:", err);
    res.status(500).send("Database connection error");
    return;
  }
  console.log("Connected to the database");
  app.listen(3000, () => {
    console.log("Server is running on port 3000");
  });
});
