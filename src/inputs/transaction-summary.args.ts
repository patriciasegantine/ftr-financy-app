import { Matches } from "class-validator";
import { ArgsType, Field } from "type-graphql";
import { YEAR_MONTH, YEAR_MONTH_MESSAGE } from "./year-month.js";

@ArgsType()
export class TransactionSummaryArgs {
  /** The month of the income and expenses totals, as YYYY-MM. Sent by the client, which knows the user's time zone. */
  @Field(() => String)
  @Matches(YEAR_MONTH, { message: YEAR_MONTH_MESSAGE })
  month!: string;
}
