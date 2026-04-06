"use client";

import { motion } from "framer-motion";
import {
  AlertTriangle,
  Bot,
  CircleDotDashed,
  Cpu,
  Radar,
  Server,
  ShieldAlert,
  TerminalSquare
} from "lucide-react";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.12
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: "easeOut"
    }
  }
};

type IncidentStatus = "TRIAGE" | "INVESTIGATING" | "RESOLVED";

const activityFeed = [
  {
    ts: "20:43:11Z",
    type: "SYSTEM EVENT",
    detail: "Unusual lateral movement detected between srv-auth-03 and srv-core-01"
  },
  {
    ts: "20:43:56Z",
    type: "ANALYST // RIVERA",
    detail: "Isolated suspicious PowerShell process chain. Pulling memory capture now."
  },
  {
    ts: "20:44:09Z",
    type: "SYSTEM EVENT",
    detail: "EDR policy escalated to block mode on finance subnet"
  },
  {
    ts: "20:45:33Z",
    type: "THREAT INTEL",
    detail: "Indicator match: C2 signature overlaps with APT-Shadowlane TTP profile"
  },
  {
    ts: "20:46:10Z",
    type: "ANALYST // CHEN",
    detail: "Compromised account likely originated from impossible-travel login event"
  },
  {
    ts: "20:46:41Z",
    type: "SYSTEM EVENT",
    detail: "Outbound traffic to 92.63.197.44 blocked at perimeter gateway"
  }
];

const timeline = [
  "Initial alert fired by Sentinel IDS with confidence score 94%",
  "SOAR playbook auto-triggered endpoint triage and account lock",
  "Volatile memory snapshot captured for srv-auth-03",
  "IOC sweep expanded across all production identity hosts",
  "Executive escalation threshold reached; war room activated"
];

const statusStyle: Record<IncidentStatus, string> = {
  TRIAGE: "border-amber-500/40 bg-amber-500/10 text-amber-300",
  INVESTIGATING: "border-cyan-400/50 bg-cyan-500/10 text-cyan-200",
  RESOLVED: "border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
};

export default function IncidentWarRoomPage({
  params
}: {
  params: { id: string };
}) {
  const incidentStatus: IncidentStatus = "INVESTIGATING";

  return (
    <main className="min-h-screen bg-obsidian px-6 py-6 text-zinc-100 lg:px-8">
      <motion.section
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto grid max-w-[1600px] grid-cols-1 gap-4 lg:grid-cols-[1.05fr_1.5fr_1.05fr]"
      >
        <motion.aside
          variants={item}
          className="rounded-2xl border border-cyan-500/20 bg-zinc-950/55 p-4 shadow-panel backdrop-blur-xl"
        >
          <header className="mb-4 flex items-center justify-between border-b border-cyan-500/20 pb-3">
            <h2 className="mono-data text-xs uppercase tracking-[0.24em] text-cyan-200">Live Activity Feed</h2>
            <TerminalSquare size={16} className="text-cyan-300" />
          </header>
          <div className="mono-data h-[72vh] space-y-2 overflow-y-auto pr-1 text-xs">
            {activityFeed.map((entry) => (
              <article key={`${entry.ts}-${entry.type}`} className="rounded-lg border border-zinc-700/70 bg-zinc-900/60 p-3">
                <p className="text-[11px] tracking-wider text-cyan-300/90">[{entry.ts}] {entry.type}</p>
                <p className="mt-1 leading-relaxed text-zinc-300">{entry.detail}</p>
              </article>
            ))}
          </div>
        </motion.aside>

        <motion.section
          variants={item}
          className="rounded-2xl border border-cyan-500/20 bg-zinc-950/45 p-6 shadow-panel backdrop-blur-2xl"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cyan-500/20 pb-4">
            <div>
              <p className="mono-data text-[11px] uppercase tracking-[0.24em] text-cyan-300/90">Investigation Workspace</p>
              <h1 className="mt-2 text-2xl font-semibold text-zinc-100">Credential Theft & Lateral Movement</h1>
              <p className="mono-data mt-2 text-xs text-zinc-400">Incident: {params.id}</p>
            </div>
            <span
              className={`mono-data inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] tracking-[0.2em] ${statusStyle[incidentStatus]}`}
            >
              <CircleDotDashed size={14} />
              {incidentStatus}
            </span>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-zinc-700/70 bg-zinc-900/65 p-4">
              <p className="mono-data flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-cyan-300">
                <Radar size={14} />
                Live Timeline
              </p>
              <ol className="mt-4 space-y-3">
                {timeline.map((event, index) => (
                  <li key={event} className="flex gap-3 text-sm text-zinc-300">
                    <span className="mono-data mt-0.5 text-xs text-cyan-300">T+{index + 1}</span>
                    <span>{event}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-xl border border-zinc-700/70 bg-zinc-900/65 p-4">
              <p className="mono-data flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-cyan-300">
                <Cpu size={14} />
                Active Investigation Board
              </p>
              <div className="mt-4 h-[220px] rounded-lg border border-cyan-500/25 bg-gradient-to-b from-cyan-500/10 to-transparent p-4">
                <p className="mono-data text-xs text-zinc-300">Track hypotheses, containment actions, and forensics artifacts in real time.</p>
                <div className="mt-4 space-y-2 mono-data text-[11px] text-zinc-400">
                  <p>• Suspect user: <span className="text-cyan-200">svc.deploy.ops</span></p>
                  <p>• Host under analysis: <span className="text-cyan-200">srv-auth-03</span></p>
                  <p>• Evidence package: <span className="text-cyan-200">memdump_2044.enc</span></p>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.aside
          variants={item}
          className="rounded-2xl border border-cyan-500/20 bg-zinc-950/55 p-4 shadow-panel backdrop-blur-xl"
        >
          <header className="mb-4 flex items-center justify-between border-b border-cyan-500/20 pb-3">
            <h2 className="mono-data text-xs uppercase tracking-[0.24em] text-cyan-200">System Intel</h2>
            <ShieldAlert size={16} className="text-cyan-300" />
          </header>

          <div className="space-y-3 text-sm">
            <section className="rounded-lg border border-rose-500/35 bg-rose-500/10 p-3">
              <p className="mono-data text-[11px] uppercase tracking-[0.2em] text-rose-300">Severity</p>
              <p className="mt-1 flex items-center gap-2 text-rose-100"><AlertTriangle size={14} /> Critical</p>
            </section>

            <section className="rounded-lg border border-zinc-700/70 bg-zinc-900/70 p-3">
              <p className="mono-data text-[11px] uppercase tracking-[0.2em] text-cyan-300">Affected Infrastructure</p>
              <ul className="mono-data mt-2 space-y-1 text-xs text-zinc-300">
                <li className="flex items-center gap-2"><Server size={12} /> srv-auth-03 (10.10.4.23)</li>
                <li className="flex items-center gap-2"><Server size={12} /> srv-core-01 (10.10.1.8)</li>
                <li className="flex items-center gap-2"><Server size={12} /> fw-edge-02 (172.22.0.2)</li>
              </ul>
            </section>

            <section className="rounded-lg border border-cyan-400/40 bg-cyan-500/10 p-3 shadow-glow">
              <p className="mono-data flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-cyan-100">
                <Bot size={14} />
                AI Analysis
              </p>
              <p className="mt-2 text-sm leading-relaxed text-cyan-50/95">
                Attack chain indicates credential dumping followed by rapid privilege escalation. Recommend immediate Kerberos ticket reset and forced MFA challenge across tier-0 identities.
              </p>
            </section>
          </div>
        </motion.aside>
      </motion.section>
    </main>
  );
}
