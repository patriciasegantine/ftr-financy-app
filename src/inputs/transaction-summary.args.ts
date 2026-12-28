import { Matches } from "class-validator";
import { ArgsType, Field } from "type-graphql";

const YEAR_MONTH = /^\d{4}-(0[1-9]|1[0-2])$/;

@ArgsType()
export class TransactionSummaryArgs {
  /** The month of the income and expenses totals, as YYYY-MM. Sent by the client, which knows the user's time zone. */
  @Field(() => String)
  @Matches(YEAR_MONTH, { message: "month must be in the format YYYY-MM" })
  month!: string;
}
