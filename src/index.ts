// Must be the first import: TypeGraphQL's decorators depend on it.
import "reflect-metadata";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";
import cors from "cors";
import express from "express";
import { buildSchema } from "type-graphql";
import { createContext, type Context } from "./context/context.js";
import { env } from "./env.js";
import { authChecker } from "./lib/auth-checker/auth-checker.js";
import { AuthResolver } from "./resolvers/auth.resolver.js";
import { HealthResolver } from "./resolvers/health.resolver.js";

async function main() {
  const schema = await buildSchema({
    resolvers: [AuthResolver, HealthResolver],
    // Runs the class-validator rules declared on the input classes.
    validate: true,
    // Decides who may run the operations marked with @Authorized().
    authChecker,
  });

  const server = new ApolloServer<Context>({ schema });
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
