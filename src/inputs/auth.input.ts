import { IsEmail, IsNotEmpty, Matches, MinLength } from "class-validator";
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
  @MinLength(8)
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
