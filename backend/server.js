
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Welcome to SmartPrep AI Backend!");
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "SmartPrep AI Server is running!"
  });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
