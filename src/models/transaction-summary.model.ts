import { Field, Int, ObjectType } from "type-graphql";

@ObjectType("TransactionSummary")
export class TransactionSummaryModel {
  /** All income minus all expenses, whatever the month. */
  @Field(() => Int)
  balanceInCents!: number;

  @Field(() => Int)
  monthIncomeInCents!: number;

  @Field(() => Int)
  monthExpensesInCents!: number;
}
