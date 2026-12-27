import { GraphQLError } from "graphql";
import type { TransactionInput } from "../../inputs/transaction.input.js";
import type { TransactionsArgs } from "../../inputs/transactions.args.js";
import { prisma } from "../../lib/prisma.js";
import {
  isPrismaError,
  PrismaErrorCode,
} from "../../lib/prisma-errors/prisma-errors.js";
import type { TransactionPageModel } from "../../models/transaction-page.model.js";
import type { TransactionModel } from "../../models/transaction.model.js";

const transactionFields = {
  id: true,
  description: true,
  amountInCents: true,
  type: true,
  date: true,
  category: { select: { id: true, title: true, icon: true, color: true } },
} as const;

function toTransactionData(userId: string, input: TransactionInput) {
  return {
    description: input.description.trim(),
    amountInCents: input.amountInCents,
    type: input.type,
    date: input.date,
    category: { connect: { id: input.categoryId, userId } },
  };
}

function categoryNotFound(): GraphQLError {
  return new GraphQLError("category not found", {
    extensions: { code: "CATEGORY_NOT_FOUND" },
  });
}

function transactionNotFound(): GraphQLError {
  return new GraphQLError("transaction not found", {
    extensions: { code: "NOT_FOUND" },
  });
}

export class TransactionService {
  /** One page of the user's transactions, the most recent first. */
  async list(
    userId: string,
    { page, pageSize }: TransactionsArgs,
  ): Promise<TransactionPageModel> {
    const where = { userId };

    // One database transaction, so the page and the total see the same rows.
    const [items, total] = await prisma.$transaction([
      prisma.transaction.findMany({
        where,
        // createdAt breaks ties between same-day transactions, so pages do not overlap.
        orderBy: [{ date: "desc" }, { createdAt: "desc" }],
        skip: (page - 1) * pageSize,
        take: pageSize,
        select: transactionFields,
      }),
      prisma.transaction.count({ where }),
    ]);

    return { items, total, page, pageSize };
  }

  /** Throws CATEGORY_NOT_FOUND when the category does not exist or belongs to another user. */
  async create(
    userId: string,
    input: TransactionInput,
  ): Promise<TransactionModel> {
    try {
      return await prisma.transaction.create({
        data: {
          ...toTransactionData(userId, input),
          user: { connect: { id: userId } },
        },
        select: transactionFields,
      });
    } catch (error) {
      if (isPrismaError(error, PrismaErrorCode.RecordNotFound)) {
        throw categoryNotFound();
      }
      throw error;
    }
  }

  /**
   * Throws NOT_FOUND when the transaction does not exist or belongs to another user,
   * and CATEGORY_NOT_FOUND when the category does not exist or belongs to another user.
   */
  async update(
    userId: string,
    id: string,
    input: TransactionInput,
  ): Promise<TransactionModel> {
    try {
      return await prisma.transaction.update({
        where: { id, userId },
        data: toTransactionData(userId, input),
        select: transactionFields,
      });
    } catch (error) {
      if (isPrismaError(error, PrismaErrorCode.RecordNotFound)) {
        // Prisma gives the same error for a missing transaction and a missing category.
        const transactionExists = await prisma.transaction.count({
          where: { id, userId },
        });
        throw transactionExists ? categoryNotFound() : transactionNotFound();
      }
      throw error;
    }
  }

  /** Throws NOT_FOUND when the transaction does not exist or belongs to another user. */
  async delete(userId: string, id: string): Promise<void> {
    try {
      await prisma.transaction.delete({ where: { id, userId } });
    } catch (error) {
      if (isPrismaError(error, PrismaErrorCode.RecordNotFound)) {
        throw transactionNotFound();
      }
      throw error;
    }
  }
}
