import {
  IsByteLength,
  IsEmail,
  IsNotEmpty,
  IsStrongPassword,
  Matches,
  MaxLength,
} from "class-validator";
import { Field, InputType } from "type-graphql";
import { NOT_BLANK } from "./not-blank.js";

export const NAME_MAX_LENGTH = 100;

@InputType()
export class SignUpInput {
  @Field(() => String)
  @Matches(NOT_BLANK, { message: "name must not be blank" })
  @MaxLength(NAME_MAX_LENGTH, {
    message: `name must be at most ${NAME_MAX_LENGTH} characters`,
  })
  name!: string;

  @Field(() => String)
  @IsEmail()
  email!: string;

  @Field(() => String)
  @IsStrongPassword(
    {
      minLength: 8,
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 1,
    },
    {
      message:
        "password must have at least 8 characters, including an uppercase letter, a lowercase letter, a number and a symbol",
    },
  )
  // bcrypt ignores everything after 72 bytes. Accented letters take 2 bytes each.
  @IsByteLength(0, 72, { message: "password is too long" })
  password!: string;
}

@InputType()
export class LoginInput {
  @Field(() => String)
  @IsEmail()
  email!: string;

  // No length rule: login only compares the password with the stored hash.
  @Field(() => String)
  @IsNotEmpty()
  password!: string;
}
