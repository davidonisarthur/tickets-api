import { app } from "./app.ts";

async function start() {
  await app.listen({
    host: "0.0.0.0",
    port: 3333,
  });

  console.log("server is running now!🚀");
}

start();
