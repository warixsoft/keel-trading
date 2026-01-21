import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-keel-void px-6 py-8 text-keel-lime">
      <div className="flex items-baseline justify-between font-mono text-xs">
        <span>KEEL // PAPER</span>
        <Link href="/login" className="text-keel-ash">sign in</Link>
      </div>
      <p className="mt-16 max-w-xl font-mono text-sm text-keel-ash">
        Last prints. No routing. No live book. If you need a broker, this is not it.
      </p>
      <ul className="mt-12 font-mono text-3xl leading-relaxed">
        <li className="flex justify-between border-t border-keel-lime/20 py-3"><span>ACME</span><span>184.20</span></li>
        <li className="flex justify-between border-t border-keel-lime/20 py-3"><span>NTH</span><span className="text-keel-red">6.12</span></li>
        <li className="flex justify-between border-t border-keel-lime/20 py-3"><span>BRK.B</span><span>421.50</span></li>
        <li className="flex justify-between border-t border-keel-lime/20 py-3"><span>OATS</span><span>8.90</span></li>
      </ul>
      <Link href="/signup" className="mt-10 inline-block font-mono text-xs underline">open a paper book →</Link>
    </main>
  );
}
