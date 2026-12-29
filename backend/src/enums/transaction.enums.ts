import { registerEnumType } from "type-graphql";
import { TransactionType } from "../generated/prisma/enums.js";

registerEnumType(TransactionType, { name: "TransactionType" });

export { TransactionType };
