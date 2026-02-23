import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function RiskPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: me } = await supabase.from("profiles").select("role").eq("id", user!.id).single();
  if (me?.role !== "staff") redirect("/home");
  const { data: rows } = await supabase.from("fills").select("*").order("created_at", { ascending: false });
  const { data: people } = await supabase.from("profiles").select("id, full_name");
  const names = new Map((people || []).map((p) => [p.id, p.full_name]));
  return (
    <div className="font-mono text-sm">
      <h1 className="text-xs text-keel-ash">RISK</h1>
      <ul className="mt-6">
        {(rows || []).map((r) => (
          <li key={r.id} className="flex justify-between border-t border-keel-lime/15 py-2">
            <span>{names.get(r.user_id)}</span>
            <span>{r.side} {r.qty}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
