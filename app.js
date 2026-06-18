const express = require("express");
const Log = require("./middleware/logger");
const userRoutes = require("./routes/userRoutes");

const app = express();
app.use(express.json());
app.use(userRoutes);

app.get("/", async (req, res) => {
  await Log(
    "backend",
    "info",
    "route",
    "Home route accessed"
  );

  res.send("AffordMed Logging Middleware Working");
});

app.listen(3000, async () => {
  await Log(
    "backend",
    "info",
    "service",
    "Server started on port 3000"
  );

  console.log("Server running");
});
