import { IsOptional, IsString, Matches } from "class-validator";
import { Field, InputType } from "type-graphql";
import { CategoryColor, CategoryIcon } from "../enums/category.enums.js";

// At least one character that is not a space.
const NOT_BLANK = /\S/;

/** Used to create and to edit: the form always sends every field. */
@InputType()
export class CategoryInput {
  @Field(() => String)
  @Matches(NOT_BLANK, { message: "title must not be blank" })
  title!: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  description?: string | null;

  @Field(() => CategoryIcon)
  icon!: CategoryIcon;

  @Field(() => CategoryColor)
  color!: CategoryColor;
}
