import { createClient } from "@/lib/supabase/server";
import { formatCents } from "@/lib/money";

export default async function HomePage() {
  const supabase = createClient();
  const { data: rows } = await supabase.from("instruments").select("*").order("symbol");
  return (
    <div className="font-mono">
      <h1 className="text-xs text-keel-ash">LAST</h1>
      <ul className="mt-4 text-2xl">
        {(rows || []).map((r) => (
          <li key={r.id} className="flex justify-between border-t border-keel-lime/15 py-3">
            <span>{r.symbol}</span>
            <span>{formatCents(r.last_cents)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
