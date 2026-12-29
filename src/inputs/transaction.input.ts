import { Matches, MaxLength, Min } from "class-validator";
import { DateResolver } from "graphql-scalars";
import { Field, ID, InputType, Int } from "type-graphql";
import { TransactionType } from "../enums/transaction.enums.js";
import { NOT_BLANK } from "./not-blank.js";

/** Used to create and to edit: the form always sends every field. */
@InputType()
export class TransactionInput {
  @Field(() => String)
  @Matches(NOT_BLANK, { message: "description must not be blank" })
  @MaxLength(100, { message: "description must have at most 100 characters" })
  description!: string;

  @Field(() => Int)
  @Min(1, { message: "amountInCents must be at least 1" })
  amountInCents!: number;

  @Field(() => TransactionType)
  type!: TransactionType;

  /** A calendar day (YYYY-MM-DD), stored as midnight UTC. */
  @Field(() => DateResolver)
  date!: Date;

  @Field(() => ID)
  categoryId!: string;
}
