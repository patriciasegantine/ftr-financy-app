import type { ApolloServer } from "@apollo/server";
import type { Context } from "../context/context.js";
import { createServer } from "../server.js";

let server: ApolloServer<Context> | undefined;

/** Runs a GraphQL operation through Apollo Server, the same way the API does, as the given user. */
export async function runOperation(
  query: string,
  context: Context,
  variables?: Record<string, unknown>,
) {
  server ??= await createServer();
  const response = await server.executeOperation(
    { query, variables },
    { contextValue: context },
  );
  if (response.body.kind !== "single") {
    throw new Error("expected a single result");
  }
  return response.body.singleResult;
}
