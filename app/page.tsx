import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-obsidian text-zinc-200 flex items-center justify-center">
      <div className="rounded-xl border border-cyan-500/30 bg-zinc-950/60 px-8 py-6 shadow-panel backdrop-blur-xl">
        <h1 className="font-mono text-lg text-cyan-100">Sentinel-AI Command Center</h1>
        <p className="mt-2 text-sm text-zinc-400">Open the incident war room interface.</p>
        <Link
          href="/incidents/INC-2026-0042"
          className="mt-4 inline-block rounded-md border border-cyan-400/40 px-4 py-2 font-mono text-xs uppercase tracking-[0.2em] text-cyan-200 transition hover:bg-cyan-500/10"
        >
          Launch War Room
        </Link>
      </div>
    </main>
  );
}
