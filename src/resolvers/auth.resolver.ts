import { Arg, Mutation, Resolver } from "type-graphql";
import { LoginInput, SignUpInput } from "../inputs/auth.input.js";
import { AuthPayloadModel } from "../models/auth-payload.model.js";
import { AuthService } from "../services/auth/auth.service.js";

@Resolver()
export class AuthResolver {
  private readonly authService = new AuthService();

  @Mutation(() => AuthPayloadModel)
  signUp(
    @Arg("input", () => SignUpInput) input: SignUpInput,
  ): Promise<AuthPayloadModel> {
    return this.authService.signUp(input);
  }

  @Mutation(() => AuthPayloadModel)
  login(
    @Arg("input", () => LoginInput) input: LoginInput,
  ): Promise<AuthPayloadModel> {
    return this.authService.login(input);
  }
}
