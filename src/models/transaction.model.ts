import { DateResolver } from "graphql-scalars";
import { Field, ID, Int, ObjectType } from "type-graphql";
import { CategoryColor, CategoryIcon } from "../enums/category.enums.js";
import { TransactionType } from "../enums/transaction.enums.js";

/** Only what the transactions list and the edit form need about the category. */
@ObjectType("TransactionCategory")
export class TransactionCategoryModel {
  @Field(() => ID)
  id!: string;

  @Field(() => String)
  title!: string;

  @Field(() => CategoryIcon)
  icon!: CategoryIcon;

  @Field(() => CategoryColor)
  color!: CategoryColor;
}

/** What the API exposes about a transaction. The owner's id is left out on purpose. */
@ObjectType("Transaction")
export class TransactionModel {
  @Field(() => ID)
  id!: string;

  @Field(() => String)
  description!: string;

  @Field(() => Int)
  amountInCents!: number;

  @Field(() => TransactionType)
  type!: TransactionType;

  @Field(() => DateResolver)
  date!: Date;

  @Field(() => TransactionCategoryModel)
  category!: TransactionCategoryModel;
}
