const Log = require("../middleware/logger");

const getUsers = async (req, res) => {
  await Log(
    "backend",
    "info",
    "controller",
    "Fetching all users"
  );

  res.send("Users fetched");
};

module.exports = { getUsers };
