const express = require("express");
const dotenv=require(dotenv.config())

const app = express();
const PORT = process.env.PORT;

// Middleware
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("Hello World! Welcome to Express.js");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
