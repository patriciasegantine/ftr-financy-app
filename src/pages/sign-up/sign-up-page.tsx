import { zodResolver } from "@hookform/resolvers/zod";
import { LogIn, Mail, UserRound } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { AuthLayout } from "../../components/auth-layout/auth-layout";
import { Button } from "../../components/button/button";
import { ButtonLink } from "../../components/button-link/button-link";
import { Input } from "../../components/input/input";
import { PasswordInput } from "../../components/password-input/password-input";
import { PasswordRules } from "./password-rules";
import { signUpSchema, type SignUpFormValues } from "./sign-up-schema";

export function SignUpPage() {
  const {
    register,
    handleSubmit,
    clearErrors,
    control,
    formState: { errors },
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { name: "", email: "", password: "" },
    reValidateMode: "onSubmit",
  });

  const password = useWatch({ control, name: "password" });

  function onSubmit() {
    // The API call comes in the next step.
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

        <Button type="submit">Sign up</Button>
      </form>
    </AuthLayout>
  );
}
