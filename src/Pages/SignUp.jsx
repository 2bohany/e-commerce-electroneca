import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AlertCircle, Check, Lock, Mail, User } from "lucide-react";
import { UserContext } from "./User";
import { AuthField, AuthLayout } from "../components/AuthLayout";
import { useToast } from "../components/Toast";

const rules = [
  { test: (p) => p.length >= 5, label: "At least 5 characters" },
  { test: (p) => /[a-zA-Z]/.test(p), label: "A letter" },
  { test: (p) => /\d/.test(p), label: "A number" },
  { test: (p) => /[^a-zA-Z0-9]/.test(p), label: "A symbol" },
];

const SignUp = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { notify } = useToast();
  const { addUser, users } = useContext(UserContext);

  const passed = rules.filter((r) => r.test(password)).length;
  const mismatch = confirmPassword && password !== confirmPassword;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!username || !email || !password || !confirmPassword) {
      return setError("Please fill in all fields.");
    }
    if (passed < rules.length) {
      return setError("Password must be at least 5 characters and include a letter, a number and a symbol.");
    }
    if (password !== confirmPassword) {
      return setError("Passwords do not match.");
    }
    if (users.some((u) => u.username === username || u.email === email)) {
      return setError("An account with this username or email already exists.");
    }

    setLoading(true);
    setTimeout(() => {
      addUser({ username, email, password });
      setLoading(false);
      notify("Account created — please sign in.");
      navigate("/login");
    }, 700);
  };

  const strengthColor = ["bg-ink-100", "bg-red-500", "bg-amber-500", "bg-amber-400", "bg-emerald-500"][passed];

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Join Electronica for faster checkout and exclusive deals."
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-brand-600 hover:text-brand-700">Sign in</Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <AuthField id="username" label="Username" icon={User} autoComplete="username" placeholder="Choose a username" value={username} onChange={(e) => setUsername(e.target.value)} required />
        <AuthField id="email" label="Email" icon={Mail} type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />

        <div>
          <AuthField id="password" label="Password" icon={Lock} type="password" autoComplete="new-password" placeholder="Create a password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          {password && (
            <div className="mt-3">
              <div className="flex gap-1">
                {rules.map((_, i) => (
                  <span key={i} className={`h-1 flex-1 rounded-full transition-colors ${i < passed ? strengthColor : "bg-ink-100"}`} />
                ))}
              </div>
              <ul className="mt-2 grid grid-cols-2 gap-1">
                {rules.map((r) => {
                  const ok = r.test(password);
                  return (
                    <li key={r.label} className={`flex items-center gap-1.5 text-xs ${ok ? "text-emerald-600" : "text-ink-400"}`}>
                      <Check className={`h-3 w-3 ${ok ? "opacity-100" : "opacity-30"}`} /> {r.label}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>

        <div>
          <AuthField id="confirm" label="Confirm password" icon={Lock} type="password" autoComplete="new-password" placeholder="Repeat your password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
          {mismatch && <p className="mt-1.5 text-xs text-red-600">Passwords don’t match</p>}
        </div>

        {error && (
          <div role="alert" className="flex items-start gap-2 rounded-xl bg-red-50 px-3.5 py-3 text-sm text-red-700">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {error}
          </div>
        )}

        <button type="submit" disabled={loading} className="btn-brand w-full py-3 text-base">
          {loading && <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />}
          {loading ? "Creating account…" : "Create account"}
        </button>

        <p className="text-center text-xs text-ink-400">
          By creating an account you agree to our Terms of Service and Privacy Policy.
        </p>
      </form>
    </AuthLayout>
  );
};

export default SignUp;
