import { useCallback, useState, type FormEvent } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "./context";
import GoogleButton from "./GoogleButton";
import { googleLogin, login, register } from "../../lib/api";
import type { Session } from "../../types";

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-sky-400 focus:ring-4 focus:ring-sky-100";

export default function AuthPage({ mode }: { mode: "login" | "signup" }) {
  const { user, signIn } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const isSignup = mode === "signup";

  const run = useCallback(
    async (action: () => Promise<Session>) => {
      setBusy(true);
      setError("");
      try {
        signIn(await action());
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        setBusy(false);
      }
    },
    [signIn]
  );

  const onGoogle = useCallback((credential: string) => void run(() => googleLogin(credential)), [run]);

  if (user) return <Navigate to="/dashboard" replace />;

  function submit(e: FormEvent) {
    e.preventDefault();
    void run(() => (isSignup ? register(name, email, password) : login(email, password)));
  }

  return (
    <main className="ruled min-h-screen px-4 py-14">
      <div className="mx-auto max-w-md rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
        <h1 className="text-2xl font-extrabold text-slate-900">
          {isSignup ? "Create your account" : "Log in"}
        </h1>

        <form onSubmit={submit} className="mt-6 space-y-4">
          {isSignup ? (
            <input className={inputClass} aria-label="Full name" placeholder="Full name" autoComplete="name"
              value={name} onChange={(e) => setName(e.target.value)} required maxLength={100} />
          ) : null}
          <input className={inputClass} aria-label="Email" placeholder="Email" type="email" autoComplete="email"
            value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input className={inputClass} aria-label="Password" placeholder="Password" type="password"
            autoComplete={isSignup ? "new-password" : "current-password"}
            value={password} onChange={(e) => setPassword(e.target.value)} required
            minLength={isSignup ? 8 : undefined} maxLength={72} />

          {error ? <div role="alert" className="text-sm text-rose-700">{error}</div> : null}

          <button type="submit" disabled={busy}
            className="w-full rounded-full bg-sky-600 px-6 py-3 text-sm font-semibold text-white hover:bg-sky-700 disabled:opacity-60">
            {busy ? "Please wait…" : isSignup ? "Sign up" : "Log in"}
          </button>
        </form>

        <div className="my-5 text-center text-xs text-slate-500">or</div>
        <GoogleButton onCredential={onGoogle} />

        <p className="mt-6 text-center text-sm text-slate-600">
          {isSignup ? "Already have an account? " : "New here? "}
          <Link className="font-semibold text-sky-700 hover:underline" to={isSignup ? "/login" : "/signup"}>
            {isSignup ? "Log in" : "Sign up"}
          </Link>
        </p>
      </div>
    </main>
  );
}
