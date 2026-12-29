// Must be the first import: TypeGraphQL's decorators depend on it.
import "reflect-metadata";
import type { GraphQLSchema } from "graphql";
import { buildSchema } from "type-graphql";
import { authChecker } from "./lib/auth-checker/auth-checker.js";
import { AuthResolver } from "./resolvers/auth/auth.resolver.js";
import { CategoryResolver } from "./resolvers/category/category.resolver.js";
import { HealthResolver } from "./resolvers/health/health.resolver.js";
import { TransactionResolver } from "./resolvers/transaction/transaction.resolver.js";
import { UserResolver } from "./resolvers/user/user.resolver.js";

/** The API's GraphQL schema, shared by the server and the tests. */
export function createSchema(): Promise<GraphQLSchema> {
  return buildSchema({
    resolvers: [
      AuthResolver,
      CategoryResolver,
      HealthResolver,
      TransactionResolver,
      UserResolver,
    ],
    validate: true,
    authChecker,
  });
}
