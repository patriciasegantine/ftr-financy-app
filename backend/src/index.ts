import { expressMiddleware } from "@as-integrations/express5";
import cors from "cors";
import express from "express";
import { createContext } from "./context/context.js";
import { env } from "./env.js";
import { createServer } from "./server.js";

async function main() {
  const server = await createServer();
  await server.start();

  const app = express();
  app.use(
    "/graphql",
    cors({ origin: env.CORS_ORIGIN }),
    express.json(),
    expressMiddleware(server, { context: createContext }),
  );

  app.listen(env.PORT, (error) => {
    if (error) throw error;
    console.log(`Server ready at http://localhost:${env.PORT}/graphql`);
  });
}

main().catch((error) => {
  console.error("Error starting the server:", error);
  process.exit(1);
});
