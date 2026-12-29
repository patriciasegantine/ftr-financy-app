import { IsOptional, Max, Min, ValidateNested } from "class-validator";
import { ArgsType, Field, Int } from "type-graphql";
import { TransactionFilterInput } from "./transaction-filter.input.js";

export const DEFAULT_PAGE_SIZE = 10;
export const MAX_PAGE_SIZE = 50;

@ArgsType()
export class TransactionsArgs {
  @Field(() => Int, { defaultValue: 1 })
  @Min(1, { message: "page must be at least 1" })
  page!: number;

  @Field(() => Int, { defaultValue: DEFAULT_PAGE_SIZE })
  @Min(1, { message: "pageSize must be at least 1" })
  @Max(MAX_PAGE_SIZE, {
    message: `pageSize must be at most ${MAX_PAGE_SIZE}`,
  })
  pageSize!: number;

  @Field(() => TransactionFilterInput, { nullable: true })
  @IsOptional()
  @ValidateNested()
  filter?: TransactionFilterInput | null;
}
