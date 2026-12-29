import { Query, Resolver } from "type-graphql";

/** Answers "ok" while the API is running. Needs no login and no database. */
@Resolver()
export class HealthResolver {
  @Query(() => String)
  health(): string {
    return "ok";
  }
}
