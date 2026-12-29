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
import { CategorySummariesArgs } from "../../inputs/category-summaries.args.js";
import { CategoryInput } from "../../inputs/category.input.js";
import { CategorySummaryModel } from "../../models/category-summary.model.js";
import { CategoryModel } from "../../models/category.model.js";
import { CategoryService } from "../../services/category/category.service.js";

// @Authorized() rejects requests without a user, so userId is always set below.
@Authorized()
@Resolver(() => CategoryModel)
export class CategoryResolver {
  private readonly categoryService = new CategoryService();

  @Query(() => [CategoryModel])
  categories(@Ctx() { userId }: Context): Promise<CategoryModel[]> {
    return this.categoryService.list(userId!);
  }

  @Query(() => [CategorySummaryModel])
  categorySummaries(
    @Args(() => CategorySummariesArgs) args: CategorySummariesArgs,
    @Ctx() { userId }: Context,
  ): Promise<CategorySummaryModel[]> {
    return this.categoryService.summaries(userId!, args);
  }

  @Mutation(() => CategoryModel)
  createCategory(
    @Arg("input", () => CategoryInput) input: CategoryInput,
    @Ctx() { userId }: Context,
  ): Promise<CategoryModel> {
    return this.categoryService.create(userId!, input);
  }

  @Mutation(() => CategoryModel)
  updateCategory(
    @Arg("id", () => ID) id: string,
    @Arg("input", () => CategoryInput) input: CategoryInput,
    @Ctx() { userId }: Context,
  ): Promise<CategoryModel> {
    return this.categoryService.update(userId!, id, input);
  }

  @Mutation(() => Boolean)
  async deleteCategory(
    @Arg("id", () => ID) id: string,
    @Ctx() { userId }: Context,
  ): Promise<boolean> {
    await this.categoryService.delete(userId!, id);
    return true;
  }
}
