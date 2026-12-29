import { Arg, Authorized, Ctx, Mutation, Resolver } from "type-graphql";
import type { Context } from "../../context/context.js";
import { ProfileInput } from "../../inputs/profile.input.js";
import { UserModel } from "../../models/user.model.js";
import { UserService } from "../../services/user/user.service.js";

// @Authorized() rejects requests without a user, so userId is always set below.
@Authorized()
@Resolver(() => UserModel)
export class UserResolver {
  private readonly userService = new UserService();

  @Mutation(() => UserModel)
  updateProfile(
    @Arg("input", () => ProfileInput) input: ProfileInput,
    @Ctx() { userId }: Context,
  ): Promise<UserModel> {
    return this.userService.updateProfile(userId!, input);
  }
}
