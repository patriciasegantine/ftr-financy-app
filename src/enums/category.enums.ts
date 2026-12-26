import { registerEnumType } from "type-graphql";
import { CategoryColor, CategoryIcon } from "../generated/prisma/enums.js";

// The lists are defined once, in schema.prisma, and exposed to GraphQL from here.
registerEnumType(CategoryColor, { name: "CategoryColor" });
registerEnumType(CategoryIcon, { name: "CategoryIcon" });

export { CategoryColor, CategoryIcon };
