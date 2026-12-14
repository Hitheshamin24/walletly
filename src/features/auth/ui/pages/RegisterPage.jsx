import { Eye, EyeOff, ArrowRight } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router";
import { useAuthHook } from "../../hooks/useAuthHook";

const RegisterPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { register, registerUser, formError, handleSubmit } = useAuthHook();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F6F7FB] px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-7 flex items-center justify-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200/80 bg-white p-1.5 shadow-2xs">
            <img
              src="/walletlyLogo.png"
              alt="Walletly"
              className="h-full w-full object-contain"
            />
          </div>
          <span className="text-xl font-bold tracking-tight text-zinc-900">
            Walletly
          </span>
        </div>

        <form
          onSubmit={handleSubmit(registerUser, formError)}
          className="rounded-2xl border border-zinc-200/80 bg-white p-8 shadow-[0_8px_30px_rgba(24,24,27,0.05)]"
        >
          <div className="mb-6">
            <h1 className="text-2xl font-bold tracking-tight text-zinc-900">
              Create your account
            </h1>
            <p className="mt-1.5 text-sm text-zinc-500">
              Get started tracking your accounts, budgets, and goals.
            </p>
          </div>

          <div className="mb-4">
            <label className="mb-1.5 block text-xs font-semibold text-zinc-700">
              Full name
            </label>
            <input
              {...register("fullname", {
                required: "Full Name is required",
              })}
              type="text"
              placeholder="Alex Morgan"
              className="h-11 w-full rounded-lg border border-zinc-200 bg-zinc-50/50 px-3.5 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 hover:border-zinc-300 focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-500/15"
            />
          </div>

          <div className="mb-4">
            <label className="mb-1.5 block text-xs font-semibold text-zinc-700">
              Email address
            </label>
            <input
              {...register("email", {
                required: "Email is required",
              })}
              type="email"
              placeholder="you@example.com"
              className="h-11 w-full rounded-lg border border-zinc-200 bg-zinc-50/50 px-3.5 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 hover:border-zinc-300 focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-500/15"
            />
          </div>

          <div className="mb-6">
            <label className="mb-1.5 block text-xs font-semibold text-zinc-700">
              Password
            </label>
            <div className="relative">
              <input
                {...register("password", {
                  required: "password is required",
                })}
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                className="h-11 w-full rounded-lg border border-zinc-200 bg-zinc-50/50 px-3.5 pr-10 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 hover:border-zinc-300 focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-500/15"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 transition hover:text-zinc-600"
                aria-label="Toggle password visibility"
              >
                {!showPassword ? <Eye size={16} /> : <EyeOff size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 text-sm font-semibold text-white shadow-xs shadow-indigo-600/20 transition hover:bg-indigo-700 active:scale-[0.99]"
          >
            Create account
            <ArrowRight size={16} />
          </button>

          <p className="mt-6 text-center text-xs text-zinc-500">
            Already have an account?{" "}
            <NavLink
              to="/login"
              className="font-semibold text-indigo-600 hover:text-indigo-700 hover:underline"
            >
              Sign in
            </NavLink>
          </p>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
