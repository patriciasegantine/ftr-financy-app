import { Matches, MaxLength } from "class-validator";
import { Field, InputType } from "type-graphql";
import { CategoryColor, CategoryIcon } from "../enums/category.enums.js";
import { NOT_BLANK } from "./not-blank.js";

/** Used to create and to edit: the form always sends every field. */
@InputType()
export class CategoryInput {
  @Field(() => String)
  @Matches(NOT_BLANK, { message: "title must not be blank" })
  @MaxLength(50, { message: "title must have at most 50 characters" })
  title!: string;

  @Field(() => String)
  @MaxLength(200, { message: "description must have at most 200 characters" })
  description!: string;

  @Field(() => CategoryIcon)
  icon!: CategoryIcon;

  @Field(() => CategoryColor)
  color!: CategoryColor;
}
