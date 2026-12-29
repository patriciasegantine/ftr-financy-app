import { useMutation } from "@apollo/client/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleCheck, Mail, UserRound } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import type { User } from "../../auth/current-user";
import { Button } from "../../components/button/button";
import { FormError } from "../../components/form-error/form-error";
import { Input } from "../../components/input/input";
import { GENERIC_ERROR } from "../../lib/api-error";
import { UPDATE_PROFILE } from "./profile-api";
import { profileSchema, type ProfileFormValues } from "./profile-schema";

const SAVED_MESSAGE_MS = 3000;

interface ProfileFormProps {
  user: User;
}

export function ProfileForm({ user }: ProfileFormProps) {
  const [updateProfile] = useMutation(UPDATE_PROFILE);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const editButtonRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef(false);
  const {
    register,
    control,
    handleSubmit,
    reset,
    setError,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: user.name },
  });
  const name = useWatch({ control, name: "name" });
  const hasChanges = name.trim() !== user.name;

  // Keyboard users stay where they were: on the field while editing, and back
  // on "Edit profile" after saving or cancelling.
  useEffect(() => {
    if (isEditing) {
      setFocus("name");
    } else if (returnFocus.current) {
      returnFocus.current = false;
      editButtonRef.current?.focus();
    }
  }, [isEditing, setFocus]);

  useEffect(() => {
    if (!isSaved) return;
    const timer = setTimeout(() => setIsSaved(false), SAVED_MESSAGE_MS);
    return () => clearTimeout(timer);
  }, [isSaved]);

  function startEditing() {
    setIsSaved(false);
    setIsEditing(true);
  }

  function stopEditing() {
    returnFocus.current = true;
    setIsEditing(false);
  }

  function cancel() {
    reset({ name: user.name });
    stopEditing();
  }

  async function save(values: ProfileFormValues) {
    if (!isEditing) return;
    try {
      const { data } = await updateProfile({ variables: { input: values } });
      reset({ name: data?.updateProfile.name ?? values.name });
      setIsSaved(true);
      stopEditing();
    } catch {
      setError("root.server", { message: GENERIC_ERROR });
    }
  }

  return (
    <form
      onSubmit={(event) => handleSubmit(save)(event)}
      noValidate
      className="flex flex-col gap-6"
    >
      <div className="flex flex-col gap-4">
        <Input
          label="Full name"
          icon={<UserRound />}
          disabled={!isEditing}
          error={errors.name?.message}
          onKeyDown={(event) => {
            if (event.key === "Escape" && isEditing) cancel();
          }}
          {...register("name")}
        />
        <Input
          label="Email"
          type="email"
          icon={<Mail />}
          defaultValue={user.email}
          helper="Email cannot be changed"
          disabled
        />
      </div>

      <FormError message={errors.root?.server?.message} />
      <p
        role="status"
        className="flex items-center gap-2 text-sm text-green-dark empty:hidden"
      >
        {isSaved && (
          <>
            <CircleCheck aria-hidden className="size-4 shrink-0" />
            Profile updated
          </>
        )}
      </p>

      {isEditing ? (
        <div className="grid grid-cols-2 gap-3">
          <Button type="button" variant="outline" onClick={cancel}>
            Cancel
          </Button>
          <Button type="submit" disabled={!hasChanges || isSubmitting}>
            Save
          </Button>
        </div>
      ) : (
        <Button
          ref={editButtonRef}
          type="button"
          variant="outline"
          onClick={startEditing}
        >
          Edit profile
        </Button>
      )}
    </form>
  );
}
