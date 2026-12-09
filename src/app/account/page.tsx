import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, Leaf, LogOut, UserRound } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Your account" };

export default function AccountPage() {
  return (
    <Suspense fallback={<AccountFallback />}>
      <AccountContent />
    </Suspense>
  );
}

async function AccountContent() {
  let supabase;
  try {
    supabase = await createClient();
  } catch {
    redirect("/login");
  }

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/account");

  const displayName = user.user_metadata.full_name || user.email || "Customer";

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <Link className="auth-brand" href="/"><span className="brand-mark"><Leaf size={22} /></span><span className="brand-wordmark">amar<span>pathar</span><small>FRESH FROM OUR ROOTS</small></span></Link>
        <form action="/auth/sign-out" method="post"><button className="dashboard-signout" type="submit"><LogOut size={15} /> Sign out</button></form>
      </header>
      <section className="dashboard-card">
        <span className="dashboard-icon"><UserRound size={22} /></span>
        <span className="eyebrow">YOUR AMAR PATHAR ACCOUNT</span>
        <h1>Welcome, {displayName}.</h1>
        <p>You’re signed in as <strong>{user.email}</strong>.</p>
        <div className="dashboard-placeholder"><strong>Your orders and saved addresses</strong><span>Account sign-in is ready. Order history, addresses, and wishlist will appear here as those marketplace features are connected.</span></div>
        <Link className="text-link" href="/"><ArrowLeft size={15} /> Back to the market</Link>
      </section>
    </main>
  );
}

function AccountFallback() {
  return <main className="dashboard-page"><section className="dashboard-card" aria-busy="true"><span className="eyebrow">YOUR AMAR PATHAR ACCOUNT</span><h1>Loading your account…</h1></section></main>;
}
