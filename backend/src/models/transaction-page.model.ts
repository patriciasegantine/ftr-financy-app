import { Field, Int, ObjectType } from "type-graphql";
import { TransactionModel } from "./transaction.model.js";

@ObjectType("TransactionPage")
export class TransactionPageModel {
  @Field(() => [TransactionModel])
  items!: TransactionModel[];

  /** How many transactions the user has in all pages. */
  @Field(() => Int)
  total!: number;

  @Field(() => Int)
  page!: number;

  @Field(() => Int)
  pageSize!: number;
}
