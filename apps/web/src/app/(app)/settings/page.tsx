import { redirect } from "next/navigation";
import { signOut } from "../actions";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/server";

export default async function SettingsPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user!.id).single();
  return (
    <div className="space-y-4 font-mono text-sm">
      <h1 className="text-xs text-keel-ash">YOU</h1>
      <p>{profile?.full_name}</p>
      <p className="text-keel-ash">{profile?.email}</p>
      <p className="text-keel-ash">Paper only. No routing. No live book.</p>
      <form action={async () => { "use server"; await signOut(); redirect("/login"); }}>
        <Button type="submit" variant="outline">sign out</Button>
      </form>
    </div>
  );
}
