// Must be the first import: TypeGraphQL's decorators depend on it.
import "reflect-metadata";
import type { GraphQLSchema } from "graphql";
import { buildSchema } from "type-graphql";
import { authChecker } from "./lib/auth-checker/auth-checker.js";
import { AuthResolver } from "./resolvers/auth.resolver.js";
import { CategoryResolver } from "./resolvers/category.resolver.js";
import { HealthResolver } from "./resolvers/health.resolver.js";

/** The API's GraphQL schema, shared by the server and the tests. */
export function createSchema(): Promise<GraphQLSchema> {
  return buildSchema({
    resolvers: [AuthResolver, CategoryResolver, HealthResolver],
    // Runs the class-validator rules declared on the input classes.
    validate: true,
    authChecker,
  });
}
