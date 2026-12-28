import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { Button } from "../../components/button/button";
import { DialogFooter } from "../../components/dialog/dialog";
import { FormError } from "../../components/form-error/form-error";
import { Input } from "../../components/input/input";
import { Select } from "../../components/select/select";
import { GENERIC_ERROR, isApiError } from "../../lib/api-error";
import { useCategories } from "../../categories/use-categories";
import { CATEGORY_NOT_FOUND } from "../transactions-api";
import type { Transaction } from "../transaction.types";
import {
  formatAmount,
  fromCents,
  transactionFormSchema,
  type TransactionFormInput,
  type TransactionFormValues,
} from "./transaction-form-schema";
import { TransactionTypeField } from "./transaction-type-field";

interface TransactionFormProps {
  transaction?: Transaction;
  onSave: (values: TransactionFormValues) => void | Promise<void>;
  onDirtyChange: (isDirty: boolean) => void;
}

export function TransactionForm({
  transaction,
  onSave,
  onDirtyChange,
}: TransactionFormProps) {
  const { categories, loading, refetch } = useCategories();
  const {
    register,
    control,
    handleSubmit,
    clearErrors,
    setError,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<TransactionFormInput, unknown, TransactionFormValues>({
    resolver: zodResolver(transactionFormSchema),
    defaultValues: {
      type: transaction?.type ?? "EXPENSE",
      description: transaction?.description ?? "",
      date: transaction?.date.slice(0, 10) ?? "",
      amount: transaction ? fromCents(transaction.amountInCents) : "",
      categoryId: transaction?.category.id ?? "",
    },
    reValidateMode: "onSubmit",
  });

  useEffect(() => {
    onDirtyChange(isDirty);
    return () => onDirtyChange(false);
  }, [isDirty, onDirtyChange]);

  async function onSubmit(values: TransactionFormValues) {
    try {
      await onSave(values);
    } catch (error) {
      if (isApiError(error, CATEGORY_NOT_FOUND)) {
        setError(
          "categoryId",
          { message: "This category no longer exists. Choose another one." },
          { shouldFocus: true },
        );
        await refetch();
      } else {
        setError("root.server", { message: GENERIC_ERROR });
      }
    }
  }

  const categoryOptions = (categories ?? []).map((category) => ({
    value: category.id,
    label: category.title,
  }));
  const noCategories = categories?.length === 0;

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-6"
    >
      <div className="flex flex-col gap-4">
        <TransactionTypeField field={register("type")} />

        <Input
          label="Description"
          placeholder="Ex. Lunch at the restaurant"
          error={errors.description?.message}
          {...register("description", {
            onChange: () => clearErrors("description"),
          })}
        />

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Date"
            type="date"
            error={errors.date?.message}
            {...register("date", { onChange: () => clearErrors("date") })}
          />
          <Controller
            control={control}
            name="amount"
            render={({ field }) => (
              <Input
                label="Amount"
                placeholder="0.00"
                inputMode="numeric"
                icon={<span className="text-base">£</span>}
                error={errors.amount?.message}
                {...field}
                onChange={(event) => {
                  field.onChange(formatAmount(event.target.value));
                  clearErrors("amount");
                }}
              />
            )}
          />
        </div>

        <Controller
          control={control}
          name="categoryId"
          render={({ field }) => (
            <Select
              label="Category"
              options={categoryOptions}
              value={field.value}
              onValueChange={(value) => {
                field.onChange(value);
                clearErrors("categoryId");
              }}
              onBlur={field.onBlur}
              ref={field.ref}
              name={field.name}
              disabled={loading && !categories}
              helper={
                noCategories
                  ? "Create a category first, on the Categories page."
                  : undefined
              }
              error={errors.categoryId?.message}
            />
          )}
        />
      </div>

      <DialogFooter>
        <FormError message={errors.root?.server?.message} />
        <Button type="submit" disabled={isSubmitting}>
          Save
        </Button>
      </DialogFooter>
    </form>
  );
}
