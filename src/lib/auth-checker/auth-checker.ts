import type { AuthCheckerFn } from "type-graphql";
import type { Context } from "../../context/context.js";

/** Lets an operation marked with @Authorized() run only for a logged-in user. */
export const authChecker: AuthCheckerFn<Context> = ({ context }) =>
  context.userId !== null;
