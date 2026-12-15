import { Eye, EyeOff, ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router";
import { useAuthHook } from "../../hooks/useAuthHook";

const HIGHLIGHTS = [
  "Unified dashboard for bank accounts, wallets & cards",
  "Automated monthly budget alerts & cash flow tracking",
  "Savings goals and recurring subscription timeline",
];

const RegisterPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { register, registerUser, formError, handleSubmit } = useAuthHook();

  return (
    <div className="grid min-h-screen grid-cols-1 bg-slate-50 lg:grid-cols-2">
      {/* Left Brand Showcase (Desktop) */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-slate-950 p-12 text-white lg:flex">
        <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-teal-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />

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

        <div className="relative z-10 my-auto max-w-md space-y-6">
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-white">
            Start managing your money like a modern SaaS team.
          </h2>
          <p className="text-sm leading-relaxed text-slate-400">
            Create your free personal workspace in seconds. No credit card
            required.
          </p>

          <ul className="space-y-3 pt-2">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-teal-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative z-10 flex items-center gap-2 text-xs text-slate-400">
          <ShieldCheck size={15} className="text-teal-400" />
          <span>Private &amp; secure · Built for personal finance clarity</span>
        </div>
      </div>

      {/* Right Registration Form */}
      <div className="flex flex-col items-center justify-center px-4 py-10 sm:px-8">
        <div className="w-full max-w-md">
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
            onSubmit={handleSubmit(registerUser, formError)}
            className="rounded-2xl border border-slate-200/80 bg-white p-8 shadow-[0_8px_30px_rgba(15,23,42,0.06)]"
          >
            <div className="mb-6">
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                Create your account
              </h1>
              <p className="mt-1.5 text-sm text-slate-500">
                Join Walletly and take control of your finances today.
              </p>
            </div>

            {/* Full Name */}
            <div className="mb-4">
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Full name
              </label>
              <input
                {...register("fullname", {
                  required: "Full Name is required",
                })}
                type="text"
                placeholder="Alex Morgan"
                className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-teal-600 focus:bg-white focus:ring-2 focus:ring-teal-500/15"
              />
            </div>

            {/* Email */}
            <div className="mb-4">
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Email address
              </label>
              <input
                {...register("email", {
                  required: "Email is required",
                })}
                type="email"
                placeholder="you@company.com"
                className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-teal-600 focus:bg-white focus:ring-2 focus:ring-teal-500/15"
              />
            </div>

            {/* Password */}
            <div className="mb-6">
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Password
              </label>
              <div className="relative">
                <input
                  {...register("password", {
                    required: "password is required",
                  })}
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a strong password"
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

            {/* Submit */}
            <button
              type="submit"
              className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-teal-600 text-sm font-semibold text-white shadow-sm shadow-teal-600/20 transition hover:bg-teal-700 active:scale-[0.99]"
            >
              Create workspace
              <ArrowRight size={16} />
            </button>

            <p className="mt-6 text-center text-xs text-slate-500">
              Already have an account?{" "}
              <NavLink
                to="/login"
                className="font-semibold text-teal-600 hover:text-teal-700 hover:underline"
              >
                Sign in
              </NavLink>
            </p>
          </form>

          <p className="mt-6 text-center text-xs text-slate-400">
            © 2026 Walletly · Privacy · 24/7 Support
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
