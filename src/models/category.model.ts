import { Field, ID, ObjectType } from "type-graphql";

/** What the API exposes about a category. The owner's id is left out on purpose. */
@ObjectType("Category")
export class CategoryModel {
  @Field(() => ID)
  id!: string;

  @Field(() => String)
  title!: string;

  @Field(() => String, { nullable: true })
  description!: string | null;

  @Field(() => String)
  icon!: string;

  @Field(() => String)
  color!: string;
}
