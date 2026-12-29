import { GraphQLError } from "graphql";
import type { ProfileInput } from "../../inputs/profile.input.js";
import { prisma } from "../../lib/prisma.js";
import {
  isPrismaError,
  PrismaErrorCode,
} from "../../lib/prisma-errors/prisma-errors.js";
import type { UserModel } from "../../models/user.model.js";

export class UserService {
  /** Throws UNAUTHENTICATED when the token's user no longer exists. */
  async updateProfile(userId: string, input: ProfileInput): Promise<UserModel> {
    try {
      return await prisma.user.update({
        where: { id: userId },
        data: { name: input.name.trim() },
        select: { id: true, name: true, email: true },
      });
    } catch (error) {
      if (isPrismaError(error, PrismaErrorCode.RecordNotFound)) {
        throw new GraphQLError("user no longer exists", {
          extensions: { code: "UNAUTHENTICATED" },
        });
      }
      throw error;
    }
  }
}
