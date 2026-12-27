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
  category: { select: { title: true, icon: true, color: true } },
} as const;

function categoryNotFound(): GraphQLError {
  return new GraphQLError("category not found", {
    extensions: { code: "CATEGORY_NOT_FOUND" },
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
          description: input.description.trim(),
          amountInCents: input.amountInCents,
          type: input.type,
          date: input.date,
          user: { connect: { id: userId } },
          category: { connect: { id: input.categoryId, userId } },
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
}
