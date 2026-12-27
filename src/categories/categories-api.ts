import { gql, type TypedDocumentNode } from "@apollo/client";
import type { Category, CategoryInput } from "./category.types";

export const CATEGORY_TITLE_IN_USE = "CATEGORY_TITLE_IN_USE";
export const CATEGORY_IN_USE = "CATEGORY_IN_USE";

const CATEGORY_FIELDS = gql`
  fragment CategoryFields on Category {
    id
    title
    description
    icon
    color
    transactionCount
  }
`;

export const CATEGORIES: TypedDocumentNode<{ categories: Category[] }> = gql`
  query Categories {
    categories {
      ...CategoryFields
    }
  }
  ${CATEGORY_FIELDS}
`;

export const CREATE_CATEGORY: TypedDocumentNode<
  { createCategory: Category },
  { input: CategoryInput }
> = gql`
  mutation CreateCategory($input: CategoryInput!) {
    createCategory(input: $input) {
      ...CategoryFields
    }
  }
  ${CATEGORY_FIELDS}
`;

export const UPDATE_CATEGORY: TypedDocumentNode<
  { updateCategory: Category },
  { id: string; input: CategoryInput }
> = gql`
  mutation UpdateCategory($id: ID!, $input: CategoryInput!) {
    updateCategory(id: $id, input: $input) {
      ...CategoryFields
    }
  }
  ${CATEGORY_FIELDS}
`;

export const DELETE_CATEGORY: TypedDocumentNode<
  { deleteCategory: boolean },
  { id: string }
> = gql`
  mutation DeleteCategory($id: ID!) {
    deleteCategory(id: $id)
  }
`;
