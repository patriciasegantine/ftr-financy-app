import { Query, Resolver } from "type-graphql";

// A GraphQL schema needs at least one query to start.
// Remove this file once the category resolver exists.
@Resolver()
export class HealthResolver {
  @Query(() => String)
  health(): string {
    return "ok";
  }
}
