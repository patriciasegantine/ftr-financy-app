import {
  IsByteLength,
  IsEmail,
  IsNotEmpty,
  IsStrongPassword,
  Matches,
} from "class-validator";
import { Field, InputType } from "type-graphql";

@InputType()
export class SignUpInput {
  @Field(() => String)
  @Matches(/\S/, { message: "name must not be blank" })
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
