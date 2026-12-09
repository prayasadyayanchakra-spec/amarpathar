import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, Leaf, LogOut, ShieldCheck } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Admin dashboard" };

export default function AdminPage() {
  return (
    <Suspense fallback={<AdminFallback />}>
      <AdminContent />
    </Suspense>
  );
}

async function AdminContent() {
  let supabase;
  try {
    supabase = await createClient();
  } catch {
    redirect("/login?mode=admin");
  }

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?mode=admin&next=/admin");

  const { data: profile, error } = await supabase
    .from("user_profiles")
    .select("role, full_name")
    .eq("id", user.id)
    .maybeSingle();

  if (error) redirect("/login?mode=admin&error=auth-check");
  if (profile?.role !== "admin") {
    redirect("/login?mode=admin&error=not-admin");
  }

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <Link className="auth-brand" href="/"><span className="brand-mark"><Leaf size={22} /></span><span className="brand-wordmark">amar<span>pathar</span><small>FRESH FROM OUR ROOTS</small></span></Link>
        <form action="/auth/sign-out" method="post"><button className="dashboard-signout" type="submit"><LogOut size={15} /> Sign out</button></form>
      </header>
      <section className="dashboard-card admin-dashboard-card">
        <span className="dashboard-icon"><ShieldCheck size={22} /></span>
        <span className="eyebrow">AMAR PATHAR ADMIN</span>
        <h1>Welcome, {profile.full_name || user.email}.</h1>
        <p>You’re signed in with verified administrator access.</p>
        <div className="admin-dashboard-grid">
          <div><strong>Product catalogue</strong><span>Manage product records in the next admin phase.</span></div>
          <div><strong>Orders & fulfilment</strong><span>Order operations will appear as checkout is connected.</span></div>
          <div><strong>Seller approvals</strong><span>Review seller onboarding in a future admin phase.</span></div>
        </div>
        <Link className="text-link" href="/"><ArrowLeft size={15} /> Back to storefront</Link>
      </section>
    </main>
  );
}

function AdminFallback() {
  return <main className="dashboard-page"><section className="dashboard-card" aria-busy="true"><span className="eyebrow">AMAR PATHAR ADMIN</span><h1>Verifying administrator access…</h1></section></main>;
}
