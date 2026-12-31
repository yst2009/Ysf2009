"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Server, Database, Workflow, Cloud, Cpu } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function ArchitectureMatrix() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const { technicalSkills } = portfolioData;

  const skillGroups = [
    {
      title: "Backend Core & Systems",
      description: "Multi-tenant APIs for production systems",
      icon: <Server size={18} strokeWidth={1.5} className="text-muted" />,
      skills: technicalSkills.backend,
    },
    {
      title: "Database & Storage Systems",
      description: "High-concurrency schemas, queues and fuzzy search",
      icon: <Database size={18} strokeWidth={1.5} className="text-muted" />,
      skills: technicalSkills.databaseAndStorage,
    },
    {
      title: "Automation & AI Orchestration",
      description: "Event-driven pipelines for AI workflows",
      icon: <Workflow size={18} strokeWidth={1.5} className="text-muted" />,
      skills: technicalSkills.automationAndWorkflow,
    },
    {
      title: "Infrastructure & DevOps",
      description: "Secure deployment on cloud and Linux",
      icon: <Cloud size={18} strokeWidth={1.5} className="text-muted" />,
      skills: technicalSkills.infrastructureAndDevOps,
    },
  ];

  return (
    <section
      id="architecture"
      className="px-6 md:px-10 py-24 max-w-[1280px] mx-auto"
    >
      {/* Header */}
      <div className="mb-14">
        <p className="font-mono text-xs text-dim uppercase tracking-widest mb-3">
          Engineering Capabilities
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-fg tracking-tight">
          Technical Competencies & Matrix
        </h2>
        <p className="text-sm text-muted mt-2 max-w-xl">
          Core competencies extracted directly from production backend and AI systems.
        </p>
        <div className="w-12 h-px bg-line mt-4" />
      </div>

      {/* Grid: 4 core competency cards */}
      <div
        ref={ref}
        className="grid grid-cols-1 md:grid-cols-2 gap-5"
      >
        {skillGroups.map((group, idx) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{
              duration: 0.5,
              delay: idx * 0.08,
              ease: "easeOut",
            }}
            className="bg-panel border border-line rounded-xl p-6 hover:border-line-strong hover:-translate-y-0.5 transition-all duration-200"
          >
            {/* Header */}
            <div className="flex items-start gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-elev border border-line flex items-center justify-center flex-shrink-0">
                {group.icon}
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-fg">
                  {group.title}
                </h3>
                <p className="text-[11px] text-dim mt-0.5">
                  {group.description}
                </p>
              </div>
            </div>

            <div className="h-px bg-line/60 mb-4" />

            {/* Competency Items */}
            <ul className="space-y-2.5">
              {group.skills.map((skill, sIdx) => (
                <li
                  key={sIdx}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-muted leading-relaxed"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-line border border-line-strong mt-1.5 flex-shrink-0" />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      {/* Secondary footnote card: hardware */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        transition={{ duration: 0.45, delay: 0.32, ease: "easeOut" }}
        className="mt-5 flex flex-col sm:flex-row sm:items-start gap-3 rounded-xl border border-line bg-panel/60 px-4 py-3.5"
      >
        <div className="flex items-center gap-2 flex-shrink-0">
          <Cpu size={14} strokeWidth={1.5} className="text-dim" />
          <span className="font-mono text-[10px] uppercase tracking-widest text-dim">
            Hardware &amp; Embedded Systems
          </span>
        </div>
        <p className="text-[11px] text-dim leading-relaxed">
          {technicalSkills.hardwareAndEmbedded.join(" · ")}
        </p>
      </motion.div>
    </section>
  );
}
