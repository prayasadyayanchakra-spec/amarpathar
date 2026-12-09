import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Leaf, ShieldCheck } from "lucide-react";
import LoginForm from "./login-form";

type LoginPageProps = {
  searchParams: Promise<{ mode?: string; error?: string; next?: string }>;
};

const loginErrorMessages: Record<string, string> = {
  "not-admin": "This account does not have administrator access.",
  confirmation: "That confirmation link is invalid or has expired. Please sign in or request a new link.",
  "auth-check": "We couldn’t verify administrator access right now. Please try again.",
  "sign-out": "We couldn’t sign you out. Please try again.",
};

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to your Amar Pathar customer or administrator account.",
};

export default function LoginPage({ searchParams }: LoginPageProps) {
  return (
    <Suspense fallback={<LoginFallback />}>
      <LoginContent searchParams={searchParams} />
    </Suspense>
  );
}

async function LoginContent({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const initialMode = params.mode === "admin" ? "admin" : "customer";
  const initialError = params.error ? loginErrorMessages[params.error] || "" : "";
  const nextPath =
    params.next?.startsWith("/") &&
    !params.next.startsWith("//") &&
    !params.next.includes("\\")
      ? params.next
      : "/account";

  return (
    <main className="auth-page">
      <Link className="auth-brand" href="/" aria-label="Amar Pathar home">
        <span className="brand-mark"><Leaf size={22} strokeWidth={1.7} /></span>
        <span className="brand-wordmark">amar<span>pathar</span><small>FRESH FROM OUR ROOTS</small></span>
      </Link>

      <section className="auth-card">
        <div className="auth-heading">
          <span className="eyebrow"><span className="eyebrow-line" /> WELCOME BACK</span>
          <h1>A little closer<br />to <em>home.</em></h1>
          <p>Sign in to find your favourites, follow an order, or manage the marketplace.</p>
        </div>
        <LoginForm initialMode={initialMode} initialError={initialError} nextPath={nextPath} />
        <div className="auth-trust"><ShieldCheck size={15} /><span>Your account is protected with secure sign-in.</span></div>
      </section>

      <footer className="auth-footer"><Link href="/">← Back to the market</Link><span>© 2026 Amar Pathar</span></footer>
    </main>
  );
}

function LoginFallback() {
  return (
    <main className="auth-page">
      <Link className="auth-brand" href="/" aria-label="Amar Pathar home">
        <span className="brand-mark"><Leaf size={22} strokeWidth={1.7} /></span>
        <span className="brand-wordmark">amar<span>pathar</span><small>FRESH FROM OUR ROOTS</small></span>
      </Link>
      <section className="auth-card" aria-busy="true">
        <span className="eyebrow">WELCOME BACK</span>
        <h1>Loading sign-in…</h1>
      </section>
    </main>
  );
}
