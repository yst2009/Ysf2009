"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import {
  ArrowRight,
  CircleAlert,
  FileCode2,
  GitBranch,
  TrendingUp,
  Wrench,
} from "lucide-react";
import { caseStudies, type CaseStudy } from "@/data/caseStudies";
import ChallengeDrawer from "./ChallengeDrawer";
import WorkflowDiagram from "./WorkflowDiagram";

const IMPACT_COLOR: Record<string, string> = {
  Quality: "text-info border-sky-500/20 bg-sky-500/10",
  Time: "text-accent border-emerald-500/20 bg-emerald-500/10",
  Cost: "text-warn border-amber-500/20 bg-amber-500/10",
};

function FlowArrow({ vertical = false, active = false }: { vertical?: boolean; active?: boolean }) {
  const color = active ? "text-accent" : "text-line-strong";
  return (
    <>
      {vertical ? (
        <div className="flex lg:hidden items-center justify-center py-1 text-line-strong">
          <ArrowRight size={16} strokeWidth={1.5} className="rotate-90" />
        </div>
      ) : null}
      <div className={`hidden lg:flex items-center justify-center transition-colors ${color}`}>
        <ArrowRight size={18} strokeWidth={1.5} />
      </div>
    </>
  );
}

function CaseStudyCard({ study, idx, inView }: { study: CaseStudy; idx: number; inView: boolean }) {
  const [active, setActive] = useState<number | null>(null);
  const [pinned, setPinned] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const problemForImpact = (impactIndex: number) =>
    study.problem.findIndex((p) => p.impact === impactIndex);
  const problemForNode = (nodeId: string) =>
    study.problem.findIndex((p) => p.nodes.includes(nodeId));

  const activate = (i: number | null) => {
    if (!pinned) setActive(i);
  };

  const togglePin = (i: number) => {
    if (pinned && active === i) {
      setPinned(false);
      setActive(null);
    } else {
      setPinned(true);
      setActive(i);
    }
  };

  const onNodeHover = (nodeId: string | null) => {
    if (pinned) return;
    if (nodeId === null) {
      setActive(null);
      return;
    }
    const idx = problemForNode(nodeId);
    setActive(idx >= 0 ? idx : null);
  };

  const onNodeClick = (nodeId: string) => {
    const idx = problemForNode(nodeId);
    if (idx >= 0) togglePin(idx);
  };

  const activeProblem = active !== null ? study.problem[active] : null;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.5, delay: idx * 0.1, ease: "easeOut" }}
      className="bg-panel border border-line rounded-2xl p-5 sm:p-7 hover:border-line-strong transition-colors"
    >
      {/* Card header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-6">
        <div className="flex items-start gap-3 sm:gap-4 min-w-0">
          <span className="font-mono text-xs text-dim bg-elev border border-line rounded-md px-2 py-1 flex-shrink-0">
            {study.index}
          </span>
          <div className="min-w-0">
            <h3 className="text-lg sm:text-xl font-semibold text-fg tracking-tight">
              {study.title}
            </h3>
            <p className="text-xs sm:text-sm text-muted mt-1 leading-relaxed">
              {study.tagline}
            </p>
            <p className="font-mono text-[11px] text-accent mt-1.5">{study.role}</p>
          </div>
        </div>
        <span className="font-mono text-[11px] text-dim bg-elev border border-line rounded-md px-2.5 py-1 self-start flex-shrink-0">
          {study.period}
        </span>
      </div>

      {/* Diagram: Problem → System → Impact */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1.5fr_auto_1fr] gap-2 lg:gap-3 items-stretch">
        {/* PROBLEM */}
        <div className="bg-elev border border-line rounded-xl p-4 flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-3 pb-3 border-b border-line/60">
            <div className="flex items-center gap-2">
              <CircleAlert size={14} strokeWidth={1.5} className="text-danger" />
              <span className="font-mono text-[10px] text-danger uppercase tracking-widest">
                Problem
              </span>
            </div>
            <span className="font-mono text-[9px] text-dim uppercase tracking-wider">
              {pinned ? "Pinned" : "Hover · Click"}
            </span>
          </div>
          <div className="flex flex-col gap-2.5">
            {study.problem.map((item, i) => {
              const linked = active === i;
              const dim = active !== null && !linked;
              return (
                <button
                  key={item.text}
                  type="button"
                  aria-pressed={pinned && active === i}
                  onMouseEnter={() => activate(i)}
                  onMouseLeave={() => activate(null)}
                  onFocus={() => activate(i)}
                  onBlur={() => activate(null)}
                  onClick={() => togglePin(i)}
                  className={`w-full text-left bg-well border rounded-lg p-3 cursor-pointer transition-all duration-200 ${
                    linked
                      ? "border-accent/60 bg-accent/5 ring-1 ring-accent/30"
                      : "border-line hover:border-line-strong"
                  } ${dim ? "opacity-40" : "opacity-100"}`}
                >
                  <div className="flex items-start gap-2">
                    <span
                      className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 transition-colors ${
                        linked ? "bg-accent" : "bg-red-400/70"
                      }`}
                    />
                    <span className="text-xs text-muted leading-relaxed">{item.text}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <FlowArrow vertical active={active !== null} />

        {/* SYSTEM / SOLUTION */}
        <div
          className={`bg-elev border rounded-xl p-4 flex flex-col transition-colors ${
            active !== null ? "border-accent/50" : "border-emerald-500/20"
          }`}
        >
          <div className="flex items-center gap-2 mb-3 pb-3 border-b border-line/60">
            <GitBranch size={14} strokeWidth={1.5} className="text-accent" />
            <span className="font-mono text-[10px] text-accent uppercase tracking-widest">
              System
            </span>
          </div>
          <WorkflowDiagram
            workflowId={study.id}
            linkedNodes={activeProblem ? activeProblem.nodes : null}
            onNodeHover={onNodeHover}
            onNodeClick={onNodeClick}
          />
        </div>

        <FlowArrow vertical active={active !== null} />

        {/* IMPACT */}
        <div className="bg-elev border border-line rounded-xl p-4 flex flex-col">
          <div className="flex items-center gap-2 mb-3 pb-3 border-b border-line/60">
            <TrendingUp size={14} strokeWidth={1.5} className="text-info" />
            <span className="font-mono text-[10px] text-info uppercase tracking-widest">
              Impact
            </span>
          </div>
          <div className="flex flex-col gap-2.5">
            {study.impact.map((item, j) => {
              const linked = activeProblem !== null && activeProblem.impact === j;
              const dim = active !== null && !linked;
              const problemIdx = problemForImpact(j);
              return (
                <button
                  key={item.dimension}
                  type="button"
                  aria-pressed={linked && pinned}
                  onMouseEnter={() => activate(problemIdx >= 0 ? problemIdx : null)}
                  onMouseLeave={() => activate(null)}
                  onFocus={() => activate(problemIdx >= 0 ? problemIdx : null)}
                  onBlur={() => activate(null)}
                  onClick={() => {
                    if (problemIdx >= 0) togglePin(problemIdx);
                  }}
                  className={`w-full text-left bg-well border rounded-lg p-3 cursor-pointer transition-all duration-200 ${
                    linked
                      ? "border-accent/60 bg-accent/5 ring-1 ring-accent/30"
                      : "border-line hover:border-line-strong"
                  } ${dim ? "opacity-40" : "opacity-100"}`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span
                      className={`font-mono text-[10px] uppercase tracking-wider border rounded px-2 py-0.5 ${IMPACT_COLOR[item.dimension]}`}
                    >
                      {item.dimension}
                    </span>
                    {item.metric && (
                      <span className="font-mono text-[11px] text-fg font-semibold">
                        {item.metric}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted leading-relaxed">{item.text}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Stack */}
      <div className="mt-5 pt-3.5 border-t border-line/60 flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
        {study.stack.map((tech) => (
          <span
            key={tech}
            className="bg-elev border border-line text-muted rounded px-2.5 py-0.5 hover:border-line-strong hover:text-fg transition-colors"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Engineering deep-dive drawer */}
      <ChallengeDrawer
        study={drawerOpen ? study : null}
        onClose={() => setDrawerOpen(false)}
      />

      {/* CTA row */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href="#architecture"
            className="group inline-flex items-center gap-1.5 text-xs text-muted hover:text-fg transition-colors"
          >
            <FileCode2 size={13} strokeWidth={1.6} />
            <span className="underline-offset-4 group-hover:underline">
              View Architecture / Repo
            </span>
          </a>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-haspopup="dialog"
            className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-elev px-3.5 py-2 text-xs font-medium text-fg transition-colors hover:border-line-strong hover:bg-elev-hi"
          >
            <Wrench size={13} strokeWidth={1.6} className="text-accent" />
            Engineering Challenges &amp; Fixes
          </button>
        </div>
        <Link
          href="#contact"
          className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-[#04130c] transition-opacity hover:opacity-90"
        >
          Build Similar System
          <ArrowRight size={14} strokeWidth={2} />
        </Link>
      </div>
    </motion.article>
  );
}

export default function CaseStudies() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="case-studies" className="px-6 md:px-10 py-24 max-w-[1280px] mx-auto">
      {/* Header */}
      <div className="mb-14">
        <p className="font-mono text-xs text-dim uppercase tracking-widest mb-3">
          Case Studies
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-fg tracking-tight">
          From Problem to Measured Impact
        </h2>
        <p className="text-sm text-muted mt-2 max-w-xl">
          Each system follows the same path: a real problem, the pipeline that solves it, and the
          effect on quality, time, and cost. Hover or click a problem to trace its path.
        </p>
        <div className="w-12 h-px bg-line mt-4" />
      </div>

      {/* Diagram cards */}
      <div ref={ref} className="space-y-6">
        {caseStudies.map((study, idx) => (
          <CaseStudyCard key={study.id} study={study} idx={idx} inView={inView} />
        ))}
      </div>
    </section>
  );
}
