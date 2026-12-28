import { GraphQLError } from "graphql";
import { TransactionType } from "../../enums/transaction.enums.js";
import type { Prisma } from "../../generated/prisma/client.js";
import type { TransactionFilterInput } from "../../inputs/transaction-filter.input.js";
import type { TransactionSummaryArgs } from "../../inputs/transaction-summary.args.js";
import type { TransactionInput } from "../../inputs/transaction.input.js";
import type { TransactionsArgs } from "../../inputs/transactions.args.js";
import { prisma } from "../../lib/prisma.js";
import {
  isPrismaError,
  PrismaErrorCode,
} from "../../lib/prisma-errors/prisma-errors.js";
import type { TransactionPageModel } from "../../models/transaction-page.model.js";
import type { TransactionSummaryModel } from "../../models/transaction-summary.model.js";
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

// Dates are stored as midnight UTC, so [first day, first day of next month) holds the whole month.
function monthRange(month: string): { gte: Date; lt: Date } {
  const [year, monthNumber] = month.split("-").map(Number) as [number, number];
  return {
    gte: new Date(Date.UTC(year, monthNumber - 1, 1)),
    lt: new Date(Date.UTC(year, monthNumber, 1)),
  };
}

// GraphQL sends null for a field left out on purpose; Prisma ignores only undefined.
function toWhere(
  userId: string,
  filter?: TransactionFilterInput | null,
): Prisma.TransactionWhereInput {
  const search = filter?.search?.trim();
  return {
    userId,
    description: search ? { contains: search } : undefined,
    type: filter?.type ?? undefined,
    categoryId: filter?.categoryId ?? undefined,
    date: filter?.month ? monthRange(filter.month) : undefined,
  };
}

function totalOf(
  groups: { type: TransactionType; _sum: { amountInCents: number | null } }[],
  type: TransactionType,
): number {
  return groups.find((group) => group.type === type)?._sum.amountInCents ?? 0;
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
  /** One page of the user's transactions that match the filter, the most recent first. */
  async list(
    userId: string,
    { page, pageSize, filter }: TransactionsArgs,
  ): Promise<TransactionPageModel> {
    const where = toWhere(userId, filter);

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

  /** The balance of all the user's transactions, and the income and expenses of one month. */
  async summary(
    userId: string,
    { month }: TransactionSummaryArgs,
  ): Promise<TransactionSummaryModel> {
    // One database transaction, so both totals see the same rows.
    const [allTime, inMonth] = await prisma.$transaction([
      prisma.transaction.groupBy({
        by: ["type"],
        where: { userId },
        orderBy: { type: "asc" },
        _sum: { amountInCents: true },
      }),
      prisma.transaction.groupBy({
        by: ["type"],
        where: { userId, date: monthRange(month) },
        orderBy: { type: "asc" },
        _sum: { amountInCents: true },
      }),
    ]);

    return {
      balanceInCents:
        totalOf(allTime, TransactionType.INCOME) -
        totalOf(allTime, TransactionType.EXPENSE),
      monthIncomeInCents: totalOf(inMonth, TransactionType.INCOME),
      monthExpensesInCents: totalOf(inMonth, TransactionType.EXPENSE),
    };
  }
}
