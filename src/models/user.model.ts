import { Field, ID, ObjectType } from "type-graphql";

/** What the API exposes about a user. passwordHash must never be a field here. */
@ObjectType("User")
export class UserModel {
  @Field(() => ID)
  id!: string;

  @Field(() => String)
  name!: string;

  @Field(() => String)
  email!: string;
}
