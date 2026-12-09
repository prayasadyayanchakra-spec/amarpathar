"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Eye, EyeOff, KeyRound, UserRound } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type LoginMode = "customer" | "admin";

type LoginFormProps = {
  initialMode: LoginMode;
  initialError: string;
  nextPath: string;
};

export default function LoginForm({ initialMode, initialError, nextPath }: LoginFormProps) {
  const router = useRouter();
  const [mode, setMode] = useState<LoginMode>(initialMode);
  const [isRegistering, setIsRegistering] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(initialError);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    const fullName = String(formData.get("fullName") ?? "").trim();

    try {
      const supabase = createClient();

      if (isRegistering && mode === "customer") {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName },
            emailRedirectTo: `${window.location.origin}/auth/callback?next=/account`,
          },
        });

        if (signUpError) throw signUpError;
        if (data.session) {
          router.replace("/account");
          router.refresh();
          return;
        }
        setMessage("Check your email for a confirmation link to finish creating your account.");
        return;
      }

      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (signInError) throw signInError;

      const destination = mode === "admin" ? "/admin" : nextPath;
      router.replace(destination);
      router.refresh();
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : "We couldn’t complete sign-in. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  const registrationActive = isRegistering && mode === "customer";

  return (
    <>
      <div className="auth-tabs" role="tablist" aria-label="Choose account type">
        <button
          className={mode === "customer" ? "is-selected" : ""}
          type="button"
          role="tab"
          aria-selected={mode === "customer"}
          onClick={() => { setMode("customer"); setIsRegistering(false); setError(""); setMessage(""); }}
        >
          <UserRound size={15} /> Customer
        </button>
        <button
          className={mode === "admin" ? "is-selected" : ""}
          type="button"
          role="tab"
          aria-selected={mode === "admin"}
          onClick={() => { setMode("admin"); setIsRegistering(false); setError(""); setMessage(""); }}
        >
          <KeyRound size={15} /> Admin
        </button>
      </div>

      <div className="auth-mode-copy">
        <strong>{registrationActive ? "Create your customer account" : mode === "admin" ? "Administrator sign-in" : "Customer sign-in"}</strong>
        <span>{mode === "admin" ? "Admin access is restricted to approved accounts." : registrationActive ? "Join us to keep your orders and favourites together." : "Welcome back. Your favourites are waiting."}</span>
      </div>

      <form className="auth-form" onSubmit={submit}>
        {registrationActive && (
          <label>
            <span>Your name</span>
            <input autoComplete="name" name="fullName" placeholder="How should we call you?" required />
          </label>
        )}
        <label>
          <span>Email address</span>
          <input autoComplete="email" name="email" type="email" placeholder="you@example.com" required />
        </label>
        <label>
          <span>Password</span>
          <span className="password-input">
            <input autoComplete={registrationActive ? "new-password" : "current-password"} minLength={8} name="password" placeholder="At least 8 characters" required type={showPassword ? "text" : "password"} />
            <button type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword((visible) => !visible)}>
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </span>
        </label>
        {error && <p className="auth-message is-error" role="alert">{error}</p>}
        {message && <p className="auth-message is-success" role="status">{message}</p>}
        <button className="button button-dark auth-submit" disabled={isSubmitting} type="submit">
          {isSubmitting ? "Please wait..." : registrationActive ? "Create account" : mode === "admin" ? "Sign in to admin" : "Sign in to your account"}
          {!isSubmitting && <ArrowRight size={16} />}
        </button>
      </form>

      {mode === "customer" && (
        <p className="auth-switch">
          {registrationActive ? "Already have an account?" : "New to Amar Pathar?"}{" "}
          <button type="button" onClick={() => { setIsRegistering((registering) => !registering); setError(""); setMessage(""); }}>
            {registrationActive ? "Sign in" : "Create an account"}
          </button>
        </p>
      )}
      {mode === "admin" && <p className="admin-note">Administrator accounts are provisioned by your platform owner. Customer registration cannot grant admin access.</p>}
    </>
  );
}
