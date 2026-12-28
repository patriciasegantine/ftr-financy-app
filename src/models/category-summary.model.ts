import { Field, ID, Int, ObjectType } from "type-graphql";
import { CategoryColor } from "../enums/category.enums.js";

@ObjectType("CategorySummary")
export class CategorySummaryModel {
  @Field(() => ID)
  id!: string;

  @Field(() => String)
  title!: string;

  @Field(() => CategoryColor)
  color!: CategoryColor;

  @Field(() => Int)
  transactionCount!: number;

  /** Income and expenses added together: the amount that went through the category, in any month. */
  @Field(() => Int)
  totalInCents!: number;
}
