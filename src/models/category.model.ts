import { Field, ID, Int, ObjectType } from "type-graphql";
import { CategoryColor, CategoryIcon } from "../enums/category.enums.js";

/** What the API exposes about a category. The owner's id is left out on purpose. */
@ObjectType("Category")
export class CategoryModel {
  @Field(() => ID)
  id!: string;

  @Field(() => String)
  title!: string;

  /** Empty when the user gave no description. */
  @Field(() => String)
  description!: string;

  @Field(() => CategoryIcon)
  icon!: CategoryIcon;

  @Field(() => CategoryColor)
  color!: CategoryColor;

  @Field(() => Int)
  transactionCount!: number;
}
