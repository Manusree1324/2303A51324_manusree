const axios = require("axios");

const TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyMzAzYTUxMzI0QHNydS5lZHUuaW4iLCJleHAiOjE3ODE3Njk3MjQsImlhdCI6MTc4MTc2ODgyNCwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjBmNTY2ZTA4LTM2YjEtNDQwMC04Nzk5LWI5YWEyMmUxMTlkZCIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImVudWtvbmRhIG1hbnUgc3JlZSIsInN1YiI6IjIxNjk2N2M3LWZmYmEtNDQ2Ny1hZmFhLTMxM2UzYzZlOTEyZSJ9LCJlbWFpbCI6IjIzMDNhNTEzMjRAc3J1LmVkdS5pbiIsIm5hbWUiOiJlbnVrb25kYSBtYW51IHNyZWUiLCJyb2xsTm8iOiIyMzAzYTUxMzI0IiwiYWNjZXNzQ29kZSI6ImJEcmVBcSIsImNsaWVudElEIjoiMjE2OTY3YzctZmZiYS00NDY3LWFmYWEtMzEzZTNjNmU5MTJlIiwiY2xpZW50U2VjcmV0IjoidUVLRFZERm53enpidVVXeCJ9.LqoiShp7TC3_gfqHxqXYE60RpP6UyqWH7dX26_K0dfw";

async function Log(stack, level, packageName, message) {
  try {
    const response = await axios.post(
      "http://4.224.186.213/evaluation-service/logs",
      {
        stack,
        level,
        package: packageName,
        message,
      },
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
          "Content-Type": "application/json",
        },
      }
    );

    return response.data;
  } catch (error) {
    console.log("ERROR:");
    console.log(error.response?.data || error.message);
    throw error;
  }
}

module.exports = Log;
