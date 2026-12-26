import { ApolloServer } from "@apollo/server";
import {
  ApolloServerErrorCode,
  unwrapResolverError,
} from "@apollo/server/errors";
import type { GraphQLFormattedError } from "graphql";
import type { Context } from "./context/context.js";
import { createSchema } from "./schema.js";

/**
 * Errors the API did not throw on purpose reach the client without their
 * message, which may hold database details. The original goes to the log.
 */
function formatError(
  formattedError: GraphQLFormattedError,
  error: unknown,
): GraphQLFormattedError {
  if (
    formattedError.extensions?.code !==
    ApolloServerErrorCode.INTERNAL_SERVER_ERROR
  ) {
    return formattedError;
  }
  console.error(unwrapResolverError(error));
  return {
    message: "Internal server error",
    extensions: { code: ApolloServerErrorCode.INTERNAL_SERVER_ERROR },
  };
}

/** The API's Apollo Server, shared by index.ts and the tests. */
export async function createServer(): Promise<ApolloServer<Context>> {
  return new ApolloServer<Context>({
    schema: await createSchema(),
    // By default Apollo hides it only when NODE_ENV is "production" or "test".
    includeStacktraceInErrorResponses: false,
    formatError,
  });
}
