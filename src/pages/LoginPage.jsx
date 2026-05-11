import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const validateEmail = (v) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();

  const getErrors = (e = email, p = password) => {
    const err = {};

    if (!e) err.email = "Email is required";
    else if (!validateEmail(e))
      err.email = "Enter a valid email";

    if (!p) err.password = "Password is required";
    else if (p.length < 8)
      err.password = "Min. 8 characters";

    return err;
  };

  const onBlur = (f) => {
    setTouched((t) => ({
      ...t,
      [f]: true,
    }));

    setErrors(getErrors());
  };

  const onChange = (f, v) => {
    if (f === "email") {
      setEmail(v);
    } else {
      setPassword(v);
    }

    if (touched[f]) {
      setErrors(
        getErrors(
          f === "email" ? v : email,
          f === "password" ? v : password
        )
      );
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    setTouched({
      email: true,
      password: true,
    });

    const errs = getErrors();

    setErrors(errs);

    if (Object.keys(errs).length) return;

    setLoading(true);

    try {
      await login({ email, password });
      navigate("/", { replace: true });
    } catch (error) {
      setErrors({ auth: "Invalid email or password" });
    } finally {
      setLoading(false);
    }
  };

  const pwStrength =
    password.length >= 12
      ? 3
      : password.length >= 8
      ? 2
      : password.length >= 4
      ? 1
      : 0;

  const strengthColor = [
    "bg-stone-200",
    "bg-red-400",
    "bg-amber-400",
    "bg-green-400",
  ][pwStrength];

  const strengthLabel = [
    "",
    "Weak",
    "Good",
    "Strong",
  ][pwStrength];

  const field =
    "w-full rounded-xl border bg-orange-50/70 px-3.5 py-2.5 text-sm text-stone-800 placeholder-stone-400 outline-none transition-all focus:bg-white focus:ring-2 focus:ring-amber-400/40";

  return (
    <div
      className="h-screen w-screen overflow-hidden flex"
      style={{
        fontFamily:
          "'DM Sans', 'Sora', sans-serif",
        background: "#fdf6ed",
      }}
    >
      {/* LEFT */}
      <div
        className="hidden lg:flex lg:w-[42%] flex-col justify-between p-10 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(150deg,#f59e0b,#ea580c 70%,#b45309)",
        }}
      >
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(#fff 1px,transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        />

        <div className="absolute -top-16 -right-16 h-56 w-56 rounded-full bg-white/10 blur-3xl" />

        <div className="absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-orange-900/20 blur-3xl" />

        {/* brand */}
        <div className="relative z-10 flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-sm font-black text-amber-600 shadow">
            A
          </div>

          <div>
            <p className="text-sm font-bold text-white leading-none">
              ABC Ltd.
            </p>

            <p className="text-[11px] text-white/60 mt-0.5">
              Admin Dashboard
            </p>
          </div>
        </div>

        {/* headline */}
        <div className="relative z-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/60 mb-3">
            Enterprise Platform
          </p>

          <h1 className="text-[2.4rem] font-extrabold leading-[1.1] tracking-tight text-white">
            Your ops,
            <br />
            <span className="text-yellow-200">
              smarter
            </span>
            <br />
            than ever.
          </h1>

          <p className="mt-4 text-sm leading-6 text-orange-100/75 max-w-xs">
            Analytics, auth, team management &
            workflows — all in one elegant
            panel.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {[
              "📊 Analytics",
              "👥 Teams",
              "🔐 SSO & 2FA",
              "⚡ 99.99% uptime",
            ].map((t) => (
              <span
                key={t}
                className="rounded-lg border border-white/20 bg-white/10 px-2.5 py-1 text-xs font-medium text-white"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* stats */}
        <div className="relative z-10 grid grid-cols-3 gap-2">
          {[
            ["12k+", "Companies"],
            ["48M", "Req/day"],
            ["99.99%", "Uptime"],
          ].map(([v, l]) => (
            <div
              key={l}
              className="rounded-xl border border-white/20 bg-white/10 p-3 backdrop-blur-sm"
            >
              <p className="text-xl font-extrabold text-white">
                {v}
              </p>

              <p className="text-[11px] text-orange-100/60 mt-0.5">
                {l}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex flex-1 items-center justify-center px-5">
        <div className="w-full max-w-sm">
          {/* mobile brand */}
          <div className="mb-5 flex items-center gap-2 lg:hidden">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 text-xs font-black text-white">
              A
            </div>

            <p className="font-bold text-stone-800 text-sm">
              ABC Ltd.
            </p>
          </div>

          {/* heading */}
          <div className="mb-5">
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-widest text-amber-700">
              Welcome back 👋
            </span>

            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-stone-900">
              Sign in
            </h2>

            <p className="mt-0.5 text-xs text-stone-500">
              Access your dashboard and team
              tools.
            </p>
          </div>

          {/* card */}
          <div
            className="rounded-3xl p-6"
            style={{
              background:
                "rgba(255,255,255,0.82)",
              border:
                "1px solid rgba(251,191,36,0.3)",
              boxShadow:
                "0 8px 32px rgba(180,83,9,0.10)",
              backdropFilter: "blur(16px)",
            }}
          >
            <form
              onSubmit={onSubmit}
              noValidate
              className="flex flex-col gap-3.5"
            >
              {/* email */}
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-semibold uppercase tracking-widest text-stone-500">
                  Email
                </label>

                <input
                  type="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) =>
                    onChange(
                      "email",
                      e.target.value
                    )
                  }
                  onBlur={() =>
                    onBlur("email")
                  }
                  className={`${field} ${
                    touched.email &&
                    errors.email
                      ? "border-red-300"
                      : "border-stone-200"
                  }`}
                />

                {touched.email &&
                  errors.email && (
                    <p className="text-[11px] text-red-500">
                      ⚠ {errors.email}
                    </p>
                  )}
              </div>

              {/* password */}
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-semibold uppercase tracking-widest text-stone-500">
                    Password
                  </label>

                  <button
                    type="button"
                    className="text-[11px] font-medium text-amber-600 hover:text-amber-700 transition-colors"
                  >
                    Forgot?
                  </button>
                </div>

                <div className="relative">
                  <input
                    type={
                      showPw
                        ? "text"
                        : "password"
                    }
                    placeholder="Min. 8 characters"
                    value={password}
                    onChange={(e) =>
                      onChange(
                        "password",
                        e.target.value
                      )
                    }
                    onBlur={() =>
                      onBlur("password")
                    }
                    className={`${field} pr-10 ${
                      touched.password &&
                      errors.password
                        ? "border-red-300"
                        : "border-stone-200"
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPw((v) => !v)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 text-sm"
                    tabIndex={-1}
                  >
                    {showPw ? "🙈" : "👁"}
                  </button>
                </div>

                {touched.password &&
                  errors.password && (
                    <p className="text-[11px] text-red-500">
                      ⚠ {errors.password}
                    </p>
                  )}

                {errors.auth && (
                  <p className="text-[11px] text-red-500">
                    ⚠ {errors.auth}
                  </p>
                )}

                {password.length > 0 && (
                  <div className="flex items-center gap-1.5 mt-0.5">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className={`h-1 flex-1 rounded-full transition-all ${
                          pwStrength >= i
                            ? strengthColor
                            : "bg-stone-200"
                        }`}
                      />
                    ))}

                    {strengthLabel && (
                      <span className="text-[10px] text-stone-400">
                        {strengthLabel}
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* remember */}
              <label className="flex cursor-pointer items-center gap-2 text-xs text-stone-500">
                <input
                  type="checkbox"
                  className="h-3.5 w-3.5 rounded accent-amber-500"
                />

                Keep me signed in
              </label>

              {/* submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 py-3 text-sm font-bold text-white shadow-[0_4px_16px_rgba(217,119,6,0.35)] transition-all hover:-translate-y-0.5 hover:shadow-[0_6px_22px_rgba(217,119,6,0.4)] active:translate-y-0 disabled:opacity-60"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg
                      className="h-3.5 w-3.5 animate-spin"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />

                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v8z"
                      />
                    </svg>

                    Signing in…
                  </span>
                ) : (
                  "Sign in →"
                )}
              </button>

              {/* divider */}
              <div className="flex items-center gap-3">
                <div className="h-px flex-1 bg-stone-200" />

                <span className="text-[11px] text-stone-400">
                  or
                </span>

                <div className="h-px flex-1 bg-stone-200" />
              </div>

              {/* google */}
              <button
                type="button"
                className="w-full rounded-xl border border-stone-200 bg-white py-2.5 text-xs font-semibold text-stone-600 shadow-sm transition hover:border-stone-300 hover:shadow-md flex items-center justify-center gap-2"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5"
                >
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>

                Continue with Google
              </button>
            </form>
          </div>

          <p className="mt-3 text-center text-xs text-stone-500">
            No account?{" "}
            <button className="font-semibold text-amber-600 hover:underline underline-offset-2">
              Request access
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}