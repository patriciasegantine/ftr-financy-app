import { Max, Min } from "class-validator";
import { ArgsType, Field, Int } from "type-graphql";

export const DEFAULT_CATEGORY_SUMMARIES_LIMIT = 10;
export const MAX_CATEGORY_SUMMARIES_LIMIT = 50;

@ArgsType()
export class CategorySummariesArgs {
  @Field(() => Int, { defaultValue: DEFAULT_CATEGORY_SUMMARIES_LIMIT })
  @Min(1, { message: "limit must be at least 1" })
  @Max(MAX_CATEGORY_SUMMARIES_LIMIT, {
    message: `limit must be at most ${MAX_CATEGORY_SUMMARIES_LIMIT}`,
  })
  limit!: number;
}
