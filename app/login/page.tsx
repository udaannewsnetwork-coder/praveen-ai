"use client";
import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BrainCircuit, Loader2 } from "lucide-react";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError(""); setMessage("");
    try {
      const supabase = getSupabaseBrowserClient();
      if (mode === "signup") {
        const { data, error: authError } = await supabase.auth.signUp({
          email: email.trim(), password,
          options: { data: { full_name: name.trim() } },
        });
        if (authError) throw authError;
        if (data.session) { router.replace("/"); router.refresh(); }
        else setMessage("Account created. Check your email to confirm your account, then log in.");
      } else {
        const { error: authError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (authError) throw authError;
        router.replace("/"); router.refresh();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally { setBusy(false); }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
      <Card className="w-full max-w-md space-y-6 p-6 sm:p-8">
        <div className="text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-electric to-emerald"><BrainCircuit className="h-6 w-6 text-background" /></div>
          <h1 className="font-display text-2xl font-bold">PRAVEEN <span className="text-gradient">VIDYA</span></h1>
          <p className="mt-2 text-sm text-muted">{mode === "login" ? "Welcome back. Continue your preparation." : "Create your student account to get started."}</p>
        </div>
        <div className="grid grid-cols-2 rounded-lg bg-surface-2 p-1">
          <button type="button" onClick={() => { setMode("login"); setError(""); setMessage(""); }} className={`rounded-md py-2 text-sm ${mode === "login" ? "bg-surface text-foreground shadow" : "text-muted"}`}>Log in</button>
          <button type="button" onClick={() => { setMode("signup"); setError(""); setMessage(""); }} className={`rounded-md py-2 text-sm ${mode === "signup" ? "bg-surface text-foreground shadow" : "text-muted"}`}>Sign up</button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "signup" && <label className="block space-y-1.5 text-sm"><span className="text-muted">Full name</span><input required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className="w-full rounded-lg border border-border bg-surface-2 px-3 py-2.5 outline-none focus:ring-2 focus:ring-electric" placeholder="Your name" /></label>}
          <label className="block space-y-1.5 text-sm"><span className="text-muted">Email</span><input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" className="w-full rounded-lg border border-border bg-surface-2 px-3 py-2.5 outline-none focus:ring-2 focus:ring-electric" placeholder="you@example.com" /></label>
          <label className="block space-y-1.5 text-sm"><span className="text-muted">Password</span><input required type="password" minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === "login" ? "current-password" : "new-password"} className="w-full rounded-lg border border-border bg-surface-2 px-3 py-2.5 outline-none focus:ring-2 focus:ring-electric" placeholder="At least 8 characters" /></label>
          {error && <p role="alert" className="rounded-lg bg-crimson/10 p-3 text-sm text-crimson">{error}</p>}
          {message && <p role="status" className="rounded-lg bg-emerald/10 p-3 text-sm text-emerald-glow">{message}</p>}
          <Button type="submit" size="lg" className="w-full" disabled={busy}>{busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}{mode === "login" ? "Log in" : "Create account"}</Button>
        </form>
        <p className="text-center text-xs text-muted">By continuing, you agree to use Praveen Vidya for learning and exam preparation.</p>
        <p className="text-center text-sm"><Link href="/" className="text-electric-glow hover:underline">Back to home</Link></p>
      </Card>
    </main>
  );
}
