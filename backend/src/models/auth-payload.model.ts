import { Field, ObjectType } from "type-graphql";
import { UserModel } from "./user.model.js";

/** Returned by both sign-up and login. */
@ObjectType("AuthPayload")
export class AuthPayloadModel {
  @Field(() => String)
  token!: string;

  @Field(() => UserModel)
  user!: UserModel;
}
