const express = require("express");
const router = express.Router();
const Log = require("../middleware/logger");

router.get("/users", async (req, res) => {
  await Log(
    "backend",
    "info",
    "route",
    "GET /users endpoint called"
  );

  res.send("Users List");
});

module.exports = router;
