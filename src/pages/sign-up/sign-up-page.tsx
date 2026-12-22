import { zodResolver } from "@hookform/resolvers/zod";
import { LogIn, Mail, UserRound } from "lucide-react";
import { useMutation } from "@apollo/client/react";
import { useForm, useWatch } from "react-hook-form";
import { AuthLayout } from "../../components/auth-layout/auth-layout";
import { Button } from "../../components/button/button";
import { FormError } from "../../components/form-error/form-error";
import { ButtonLink } from "../../components/button-link/button-link";
import { Input } from "../../components/input/input";
import { PasswordInput } from "../../components/password-input/password-input";
import { GENERIC_ERROR, isApiError } from "../../lib/api-error";
import { useSession } from "../../auth/session";
import { PasswordRules } from "./password-rules";
import { SIGN_UP } from "./sign-up-mutation";
import { signUpSchema, type SignUpFormValues } from "./sign-up-schema";

export function SignUpPage() {
  const {
    register,
    handleSubmit,
    clearErrors,
    setError,
    control,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { name: "", email: "", password: "" },
    reValidateMode: "onSubmit",
  });

  const password = useWatch({ control, name: "password" });

  const [signUp] = useMutation(SIGN_UP);
  const session = useSession();

  async function onSubmit({ name, email, password }: SignUpFormValues) {
    try {
      const { data } = await signUp({
        variables: { input: { name, email, password } },
      });
      // There is no "Remember me" here, so the session ends with the tab.
      if (data) await session.start(data.signUp.token, false);
    } catch (error) {
      setError("root.server", {
        message: isApiError(error, "BAD_USER_INPUT", "email is already in use")
          ? "An account with this email already exists."
          : GENERIC_ERROR,
      });
    }
  }

  return (
    <AuthLayout
      titleId="sign-up-title"
      title="Create account"
      subtitle="Start managing your finances today"
      footerText="Already have an account?"
      footerLink={
        <ButtonLink to="/" variant="outline">
          <LogIn />
          Log in
        </ButtonLink>
      }
    >
      <form
        aria-labelledby="sign-up-title"
        // Turns off the browser's own messages, so only ours are shown.
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-6"
      >
        <div className="flex flex-col gap-4">
          <Input
            label="Full name"
            autoComplete="name"
            placeholder="Your full name"
            icon={<UserRound />}
            error={errors.name?.message}
            {...register("name", { onChange: () => clearErrors("name") })}
          />
          <Input
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="mail@example.com"
            icon={<Mail />}
            error={errors.email?.message}
            {...register("email", { onChange: () => clearErrors("email") })}
          />
          <div className="lg:relative">
            <PasswordInput
              label="Password"
              autoComplete="new-password"
              placeholder="Enter your password"
              helper="Use 8+ characters with uppercase, lowercase, number and symbol"
              error={errors.password?.message}
              aria-describedby="password-rules"
              {...register("password", {
                onChange: () => clearErrors("password"),
              })}
            />
            <PasswordRules id="password-rules" password={password} />
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <FormError message={errors.root?.server?.message} />
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Signing up…" : "Sign up"}
          </Button>
        </div>
      </form>
    </AuthLayout>
  );
}
