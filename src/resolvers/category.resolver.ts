import { Authorized, Ctx, Query, Resolver } from "type-graphql";
import type { Context } from "../context/context.js";
import { CategoryModel } from "../models/category.model.js";
import { CategoryService } from "../services/category/category.service.js";

/** Every operation here requires authentication, including ones added later. */
@Authorized()
@Resolver(() => CategoryModel)
export class CategoryResolver {
  private readonly categoryService = new CategoryService();

  @Query(() => [CategoryModel])
  categories(@Ctx() { userId }: Context): Promise<CategoryModel[]> {
    // @Authorized() has already rejected requests without a user.
    return this.categoryService.list(userId!);
  }
}
