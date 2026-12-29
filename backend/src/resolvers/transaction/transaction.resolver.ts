import {
  Arg,
  Args,
  Authorized,
  Ctx,
  ID,
  Mutation,
  Query,
  Resolver,
} from "type-graphql";
import type { Context } from "../../context/context.js";
import { TransactionSummaryArgs } from "../../inputs/transaction-summary.args.js";
import { TransactionInput } from "../../inputs/transaction.input.js";
import { TransactionsArgs } from "../../inputs/transactions.args.js";
import { TransactionPageModel } from "../../models/transaction-page.model.js";
import { TransactionSummaryModel } from "../../models/transaction-summary.model.js";
import { TransactionModel } from "../../models/transaction.model.js";
import { TransactionService } from "../../services/transaction/transaction.service.js";

// @Authorized() rejects requests without a user, so userId is always set below.
@Authorized()
@Resolver(() => TransactionModel)
export class TransactionResolver {
  private readonly transactionService = new TransactionService();

  @Query(() => TransactionPageModel)
  transactions(
    @Args(() => TransactionsArgs) args: TransactionsArgs,
    @Ctx() { userId }: Context,
  ): Promise<TransactionPageModel> {
    return this.transactionService.list(userId!, args);
  }

  @Query(() => TransactionSummaryModel)
  transactionSummary(
    @Args(() => TransactionSummaryArgs) args: TransactionSummaryArgs,
    @Ctx() { userId }: Context,
  ): Promise<TransactionSummaryModel> {
    return this.transactionService.summary(userId!, args);
  }

  @Mutation(() => TransactionModel)
  createTransaction(
    @Arg("input", () => TransactionInput) input: TransactionInput,
    @Ctx() { userId }: Context,
  ): Promise<TransactionModel> {
    return this.transactionService.create(userId!, input);
  }

  @Mutation(() => TransactionModel)
  updateTransaction(
    @Arg("id", () => ID) id: string,
    @Arg("input", () => TransactionInput) input: TransactionInput,
    @Ctx() { userId }: Context,
  ): Promise<TransactionModel> {
    return this.transactionService.update(userId!, id, input);
  }

  @Mutation(() => Boolean)
  async deleteTransaction(
    @Arg("id", () => ID) id: string,
    @Ctx() { userId }: Context,
  ): Promise<boolean> {
    await this.transactionService.delete(userId!, id);
    return true;
  }
}
