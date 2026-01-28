"use client";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setPending(true); setError(null);
    const form = new FormData(event.currentTarget);
    try {
      const supabase = createClient();
      const { error: signError } = await supabase.auth.signUp({ email: String(form.get("email") || ""), password: String(form.get("password") || ""), options: { data: { full_name: String(form.get("name") || "") } } });
      if (signError) { setError(signError.message); return; }
      router.push("/home"); router.refresh();
    } catch (err) { setError(err instanceof Error ? err.message : "Could not register"); }
    finally { setPending(false); }
  }
  return (
    <main className="flex min-h-screen items-center bg-keel-void px-4">
      <form onSubmit={onSubmit} className="m-auto w-full max-w-sm space-y-4 font-mono">
        <Link href="/" className="text-keel-lime">KEEL</Link>
        <Input name="name" required placeholder="name" />
        <Input name="email" type="email" required placeholder="email" />
        <Input name="password" type="password" minLength={8} required placeholder="password" />
        {error ? <p className="text-sm text-keel-red">{error}</p> : null}
        <Button type="submit" className="w-full" disabled={pending}>{pending ? "…" : "open"}</Button>
      </form>
    </main>
  );
}
