import { Check, Mail, UserRoundPlus } from 'lucide-react'
import logo from '../../assets/logo.svg'
import { Button } from '../../components/button/button'
import { ButtonLink } from '../../components/button-link/button-link'
import { Input } from '../../components/input/input'
import { PasswordInput } from '../../components/password-input/password-input'

export function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 bg-gray-100 px-4 py-12">
      <img src={logo} alt="Financy" />

      <div className="flex w-full max-w-112 flex-col gap-8 rounded-xl border border-gray-200 bg-white p-8">
        <header className="flex flex-col gap-1 text-center">
          <h1 id="login-title" className="text-xl font-bold text-gray-800">
            Log in
          </h1>
          <p className="text-gray-600">Log in to your account to continue</p>
        </header>

        <div className="flex flex-col gap-6">
          <form
            aria-labelledby="login-title"
            className="flex flex-col gap-6"
          >
            <div className="flex flex-col gap-4">
              <Input
                label="Email"
                type="email"
                autoComplete="email"
                placeholder="mail@example.com"
                icon={<Mail />}
              />
              <PasswordInput
                label="Password"
                autoComplete="current-password"
                placeholder="Enter your password"
              />

              <div className="flex items-center justify-between text-sm">
                <label className="flex cursor-pointer items-center gap-2 text-gray-700">
                  <span className="relative flex">
                    <input
                      type="checkbox"
                      className="peer size-4 cursor-pointer appearance-none rounded border border-gray-300 bg-white checked:border-brand-base checked:bg-brand-base"
                    />
                    <Check className="pointer-events-none absolute inset-0.5 hidden size-3 text-white peer-checked:block" />
                  </span>
                  Remember me
                </label>

                {/* Disabled: the API does not support password recovery yet. */}
                <button
                  type="button"
                  disabled
                  className="font-medium text-brand-base disabled:opacity-50"
                >
                  Forgot password?
                </button>
              </div>
            </div>

            <Button>Log in</Button>
          </form>

          <div className="flex items-center gap-3 text-sm text-gray-500">
            <span className="h-px flex-1 bg-gray-300" />
            or
            <span className="h-px flex-1 bg-gray-300" />
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-center text-sm text-gray-600">
              Don't have an account yet?
            </p>
            <ButtonLink to="/sign-up" variant="outline">
              <UserRoundPlus />
              Sign up
            </ButtonLink>
          </div>
        </div>
      </div>
    </main>
  )
}
