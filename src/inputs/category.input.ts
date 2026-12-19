import { IsOptional, IsString, Matches } from "class-validator";
import { Field, InputType } from "type-graphql";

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

  @Field(() => String)
  @Matches(NOT_BLANK, { message: "icon must not be blank" })
  icon!: string;

  @Field(() => String)
  @Matches(NOT_BLANK, { message: "color must not be blank" })
  color!: string;
}
