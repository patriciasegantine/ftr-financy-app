import {
  Arg,
  Authorized,
  Ctx,
  ID,
  Mutation,
  Query,
  Resolver,
} from "type-graphql";
import type { Context } from "../context/context.js";
import { CategoryInput } from "../inputs/category.input.js";
import { CategoryModel } from "../models/category.model.js";
import { CategoryService } from "../services/category/category.service.js";

// @Authorized() rejects requests without a user, so userId is always set below.
@Authorized()
@Resolver(() => CategoryModel)
export class CategoryResolver {
  private readonly categoryService = new CategoryService();

  @Query(() => [CategoryModel])
  categories(@Ctx() { userId }: Context): Promise<CategoryModel[]> {
    return this.categoryService.list(userId!);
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
