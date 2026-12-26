import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "../../components/button/button";
import { categoryIcons } from "../../components/category-icon/category-icons";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../components/dialog/dialog";
import { FormError } from "../../components/form-error/form-error";
import { Input } from "../../components/input/input";
import { GENERIC_ERROR, isApiError } from "../../lib/api-error";
import { CATEGORY_TITLE_IN_USE } from "./categories-api";
import {
  categoryFormSchema,
  type CategoryFormValues,
} from "./category-form-schema";
import { CategoryOptionGroup } from "./category-option-group";
import {
  categoryColors,
  categoryIconNames,
  type Category,
  type CategoryColor,
  type CategoryIconName,
} from "./category.types";

const swatches: Record<CategoryColor, string> = {
  GREEN: "bg-green-base",
  BLUE: "bg-blue-base",
  PURPLE: "bg-purple-base",
  PINK: "bg-pink-base",
  RED: "bg-red-base",
  ORANGE: "bg-orange-base",
  YELLOW: "bg-yellow-base",
};

function toLabel(value: string) {
  const words = value.toLowerCase().replaceAll("_", " ");
  return words.charAt(0).toUpperCase() + words.slice(1);
}

interface CategoryFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  category?: Category;
  onSave: (values: CategoryFormValues) => void | Promise<void>;
}

export function CategoryFormDialog({
  open,
  onOpenChange,
  category,
  onSave,
}: CategoryFormDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {category ? "Edit category" : "New category"}
          </DialogTitle>
          <DialogDescription>
            Organize your transactions with categories
          </DialogDescription>
        </DialogHeader>

        {/* Inside the content, which unmounts on close: every opening starts a fresh form. */}
        <CategoryForm category={category} onSave={onSave} />
      </DialogContent>
    </Dialog>
  );
}

function CategoryForm({
  category,
  onSave,
}: Pick<CategoryFormDialogProps, "category" | "onSave">) {
  const {
    register,
    handleSubmit,
    clearErrors,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<CategoryFormValues>({
    resolver: zodResolver(categoryFormSchema),
    // A new category starts with the first icon and color, so only the title is needed.
    defaultValues: {
      title: category?.title ?? "",
      description: category?.description ?? "",
      icon: category?.icon ?? categoryIconNames[0],
      color: category?.color ?? categoryColors[0],
    },
    reValidateMode: "onSubmit",
  });

  async function onSubmit(values: CategoryFormValues) {
    try {
      await onSave(values);
    } catch (error) {
      if (isApiError(error, CATEGORY_TITLE_IN_USE)) {
        setError("title", {
          message: "A category with this title already exists",
        });
      } else {
        setError("root.server", { message: GENERIC_ERROR });
      }
    }
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-6"
    >
      <div className="flex flex-col gap-4">
        <Input
          label="Title"
          placeholder="Ex. Food"
          error={errors.title?.message}
          {...register("title", { onChange: () => clearErrors("title") })}
        />
        <Input
          label="Description"
          placeholder="Category description"
          helper="Optional"
          error={errors.description?.message}
          {...register("description", {
            onChange: () => clearErrors("description"),
          })}
        />

        <CategoryOptionGroup<CategoryIconName>
          legend="Icon"
          options={categoryIconNames}
          getLabel={toLabel}
          renderOption={(icon) => {
            const Icon = categoryIcons[icon];
            return <Icon aria-hidden className="size-5" />;
          }}
          field={register("icon")}
          error={errors.icon?.message}
          gridClassName="grid-cols-4 @sm:grid-cols-8"
          optionClassName="h-10.5 text-gray-500 has-checked:text-gray-800"
        />

        <CategoryOptionGroup<CategoryColor>
          legend="Color"
          options={categoryColors}
          getLabel={toLabel}
          renderOption={(color) => (
            <span
              aria-hidden
              className={`size-full rounded ${swatches[color]}`}
            />
          )}
          field={register("color")}
          error={errors.color?.message}
          gridClassName="grid-cols-7"
          optionClassName="h-7.5 p-1"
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
