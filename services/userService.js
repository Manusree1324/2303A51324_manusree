const Log = require("../middleware/logger");

const fetchUsers = async () => {
  await Log(
    "backend",
    "debug",
    "service",
    "User service started"
  );

  return [];
};

module.exports = fetchUsers;
