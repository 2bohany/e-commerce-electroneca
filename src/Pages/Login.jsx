import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AlertCircle, ArrowRight, Lock, User } from "lucide-react";
import { UserContext } from "./User";
import { AuthField, AuthLayout } from "../components/AuthLayout";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login, isUserRegistered } = useContext(UserContext);

  const handleLogin = (e) => {
    e.preventDefault();
    if (!isUserRegistered(username, password)) {
      setError("Incorrect username or password.");
      return;
    }
    if (login(username, password)) {
      navigate(username === "admin" ? "/dashboard" : "/home");
    } else {
      setError("Sign in failed. Please check your credentials.");
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to your account to continue shopping."
      footer={
        <>
          New to Electronica?{" "}
          <Link to="/signup" className="font-semibold text-brand-600 hover:text-brand-700">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleLogin} className="space-y-5" noValidate>
        <AuthField
          id="username"
          label="Username"
          icon={User}
          autoComplete="username"
          placeholder="Your username"
          value={username}
          onChange={(e) => { setUsername(e.target.value); setError(""); }}
          required
        />
        <AuthField
          id="password"
          label="Password"
          icon={Lock}
          type="password"
          autoComplete="current-password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => { setPassword(e.target.value); setError(""); }}
          required
        />

        {error && (
          <div role="alert" className="flex items-start gap-2 rounded-xl bg-red-50 px-3.5 py-3 text-sm text-red-700">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              {error} Don’t have an account?{" "}
              <Link to="/signup" className="font-semibold underline">Sign up</Link>
            </span>
          </div>
        )}

        <button type="submit" disabled={!username || !password} className="btn-brand w-full py-3 text-base">
          Sign in <ArrowRight className="h-4 w-4" />
        </button>
      </form>
    </AuthLayout>
  );
};

export default Login;
