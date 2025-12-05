const express = require("express");
const path = require("path");
const app = express();
const port = 3000;

const userRoute = require("./src/routes/user.routes");

app.use(express.json());

// Serve UI
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Routes
app.use("/api/users", userRoute);

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
