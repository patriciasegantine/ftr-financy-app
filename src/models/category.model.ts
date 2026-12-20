import { Field, ID, ObjectType } from "type-graphql";
import { CategoryColor, CategoryIcon } from "../enums/category.enums.js";

/** What the API exposes about a category. The owner's id is left out on purpose. */
@ObjectType("Category")
export class CategoryModel {
  @Field(() => ID)
  id!: string;

  @Field(() => String)
  title!: string;

  @Field(() => String, { nullable: true })
  description!: string | null;

  @Field(() => CategoryIcon)
  icon!: CategoryIcon;

  @Field(() => CategoryColor)
  color!: CategoryColor;
}
