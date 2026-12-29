import { GraphQLError } from "graphql";
import type { LoginInput, SignUpInput } from "../../inputs/auth.input.js";
import { hashPassword, verifyPassword } from "../../lib/password/password.js";
import { prisma } from "../../lib/prisma.js";
import {
  isPrismaError,
  PrismaErrorCode,
} from "../../lib/prisma-errors/prisma-errors.js";
import { createToken } from "../../lib/token/token.js";
import type { AuthPayloadModel } from "../../models/auth-payload.model.js";
import type { UserModel } from "../../models/user.model.js";

export class AuthService {
  async signUp(input: SignUpInput): Promise<AuthPayloadModel> {
    // Ana@mail.com and ana@mail.com must be the same account.
    const email = input.email.toLowerCase();

    try {
      const user = await prisma.user.create({
        data: {
          name: input.name.trim(),
          email,
          passwordHash: await hashPassword(input.password),
        },
      });
      return { token: createToken(user.id), user };
    } catch (error) {
      if (isPrismaError(error, PrismaErrorCode.UniqueConstraintFailed)) {
        throw new GraphQLError("email is already in use", {
          extensions: { code: "EMAIL_ALREADY_IN_USE" },
        });
      }
      throw error;
    }
  }

  async login(input: LoginInput): Promise<AuthPayloadModel> {
    const user = await prisma.user.findUnique({
      where: { email: input.email.toLowerCase() },
    });

    // Same error for both cases, so login does not reveal which emails have an account.
    if (!user || !(await verifyPassword(input.password, user.passwordHash))) {
      throw new GraphQLError("invalid email or password", {
        extensions: { code: "UNAUTHENTICATED" },
      });
    }

    return { token: createToken(user.id), user };
  }

  async me(userId: string | null): Promise<UserModel | null> {
    if (!userId) return null;
    return prisma.user.findUnique({ where: { id: userId } });
  }
}
