import { Eye, EyeOff, ArrowRight, ShieldCheck, TrendingUp, PieChart } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router";
import { useAuthHook } from "../../hooks/useAuthHook";

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { register, handleSubmit, loginUser, formError } = useAuthHook();

  return (
    <div className="grid min-h-screen grid-cols-1 bg-slate-50 lg:grid-cols-2">
      {/* Left Brand Showcase (Desktop) */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-slate-950 p-12 text-white lg:flex">
        {/* Subtle radial glow */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-teal-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />

        {/* Brand */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 p-1.5 ring-1 ring-white/15 backdrop-blur-sm">
            <img
              src="/walletlyLogo.png"
              alt="Walletly"
              className="h-full w-full object-contain"
            />
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight">Walletly</span>
            <span className="ml-2 rounded-full bg-teal-500/20 px-2 py-0.5 text-[10px] font-semibold text-teal-300 ring-1 ring-teal-400/30">
              Finance OS
            </span>
          </div>
        </div>

        {/* Hero Preview */}
        <div className="relative z-10 my-auto max-w-md space-y-6">
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-white">
            Financial clarity for every account, budget, and goal.
          </h2>
          <p className="text-sm leading-relaxed text-slate-400">
            Track real-time cash flow, automate recurring bills, and get smart
            spending insights from a single modern workspace.
          </p>

          {/* Mock SaaS Metric Preview */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Monthly Savings</span>
                <TrendingUp size={14} className="text-teal-400" />
              </div>
              <p className="mt-2 text-xl font-bold tabular-nums text-white">
                +28.4%
              </p>
              <p className="mt-0.5 text-[11px] text-teal-400">
                Above target rate
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Budgets Active</span>
                <PieChart size={14} className="text-emerald-400" />
              </div>
              <p className="mt-2 text-xl font-bold tabular-nums text-white">
                6 / 6
              </p>
              <p className="mt-0.5 text-[11px] text-slate-400">
                On track this month
              </p>
            </div>
          </div>
        </div>

        {/* Trust Footer */}
        <div className="relative z-10 flex items-center gap-2 text-xs text-slate-400">
          <ShieldCheck size={15} className="text-teal-400" />
          <span>Local-first storage · Instant sync · Zero hidden fees</span>
        </div>
      </div>

      {/* Right Auth Form */}
      <div className="flex flex-col items-center justify-center px-4 py-10 sm:px-8">
        <div className="w-full max-w-md">
          {/* Mobile Brand */}
          <div className="mb-8 flex items-center justify-center gap-2.5 lg:hidden">
            <img
              src="/walletlyLogo.png"
              alt="Walletly"
              className="h-9 w-9 object-contain"
            />
            <span className="text-xl font-bold tracking-tight text-slate-900">
              Walletly
            </span>
          </div>

          <form
            onSubmit={handleSubmit(loginUser, formError)}
            className="rounded-2xl border border-slate-200/80 bg-white p-8 shadow-[0_8px_30px_rgba(15,23,42,0.06)]"
          >
            <div className="mb-6">
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                Welcome back
              </h1>
              <p className="mt-1.5 text-sm text-slate-500">
                Sign in to your Walletly workspace to continue.
              </p>
            </div>

            {/* Email */}
            <div className="mb-4">
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Email address
              </label>
              <input
                type="email"
                {...register("email", {
                  required: "email is required",
                })}
                placeholder="you@company.com"
                className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-teal-600 focus:bg-white focus:ring-2 focus:ring-teal-500/15"
              />
            </div>

            {/* Password */}
            <div className="mb-6">
              <div className="mb-1.5 flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-700">
                  Password
                </label>
                <span className="text-xs font-medium text-teal-600">
                  Secure login
                </span>
              </div>

              <div className="relative">
                <input
                  {...register("password", {
                    required: "Password is required",
                  })}
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3.5 pr-10 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-teal-600 focus:bg-white focus:ring-2 focus:ring-teal-500/15"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-600"
                  aria-label="Toggle password visibility"
                >
                  {!showPassword ? <Eye size={16} /> : <EyeOff size={16} />}
                </button>
              </div>
            </div>

            {/* Sign In */}
            <button
              type="submit"
              className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-teal-600 text-sm font-semibold text-white shadow-sm shadow-teal-600/20 transition hover:bg-teal-700 active:scale-[0.99]"
            >
              Sign in to workspace
              <ArrowRight size={16} />
            </button>

            <p className="mt-6 text-center text-xs text-slate-500">
              Don&apos;t have an account?{" "}
              <NavLink
                to="/register"
                className="font-semibold text-teal-600 hover:text-teal-700 hover:underline"
              >
                Create an account
              </NavLink>
            </p>
          </form>

          <p className="mt-6 text-center text-xs text-slate-400">
            © 2026 Walletly · Personal Finance OS
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
