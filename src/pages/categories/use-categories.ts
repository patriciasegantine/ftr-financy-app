import { useMutation, useQuery } from "@apollo/client/react";
import { isApiError } from "../../lib/api-error";
import {
  CATEGORIES,
  CREATE_CATEGORY,
  DELETE_CATEGORY,
  UPDATE_CATEGORY,
} from "./categories-api";
import type { CategoryFormValues } from "./category-form-schema";

export function useCategories() {
  const { data, loading, refetch } = useQuery(CATEGORIES);
  const options = { refetchQueries: [CATEGORIES] };
  const [createMutation] = useMutation(CREATE_CATEGORY, options);
  const [updateMutation] = useMutation(UPDATE_CATEGORY, options);
  const [deleteMutation] = useMutation(DELETE_CATEGORY, options);

  async function createCategory(input: CategoryFormValues) {
    await createMutation({ variables: { input } });
  }

  async function updateCategory(id: string, input: CategoryFormValues) {
    await updateMutation({ variables: { id, input } });
  }

  async function deleteCategory(id: string) {
    try {
      await deleteMutation({ variables: { id } });
    } catch (error) {
      // Already deleted, for example in another tab: the goal is met, so only refresh the list.
      if (!isApiError(error, "NOT_FOUND")) throw error;
      await refetch();
    }
  }

  return {
    categories: data?.categories,
    loading,
    refetch,
    createCategory,
    updateCategory,
    deleteCategory,
  };
}
