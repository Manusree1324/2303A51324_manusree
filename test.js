const Log = require("./middleware/logger");

async function test() {
    const result = await Log(
        "backend",
        "info",
        "service",
        "Application started successfully"
    );

    console.log(result);
}

test();