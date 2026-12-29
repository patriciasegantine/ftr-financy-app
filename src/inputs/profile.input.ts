import { Matches, MaxLength } from "class-validator";
import { Field, InputType } from "type-graphql";
import { NAME_MAX_LENGTH } from "./auth.input.js";
import { NOT_BLANK } from "./not-blank.js";

/** Only the name: the email cannot be changed. */
@InputType()
export class ProfileInput {
  @Field(() => String)
  @Matches(NOT_BLANK, { message: "name must not be blank" })
  @MaxLength(NAME_MAX_LENGTH, {
    message: `name must be at most ${NAME_MAX_LENGTH} characters`,
  })
  name!: string;
}
