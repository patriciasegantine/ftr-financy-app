import { IsOptional, Matches, MaxLength } from "class-validator";
import { Field, ID, InputType } from "type-graphql";
import { TransactionType } from "../enums/transaction.enums.js";
import { YEAR_MONTH, YEAR_MONTH_MESSAGE } from "./year-month.js";

/** Every field is optional, and the ones sent must all match. */
@InputType()
export class TransactionFilterInput {
  /** Part of the description. Blank means no search. */
  @Field(() => String, { nullable: true })
  @IsOptional()
  @MaxLength(100, { message: "search must be at most 100 characters" })
  search?: string | null;

  @Field(() => TransactionType, { nullable: true })
  type?: TransactionType | null;

  @Field(() => ID, { nullable: true })
  categoryId?: string | null;

  /** As YYYY-MM, in the user's time zone, like the summary's month. */
  @Field(() => String, { nullable: true })
  @IsOptional()
  @Matches(YEAR_MONTH, { message: YEAR_MONTH_MESSAGE })
  month?: string | null;
}
