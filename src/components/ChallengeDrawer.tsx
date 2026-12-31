"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CircleAlert, Wrench, X } from "lucide-react";
import type { CaseStudy } from "@/data/caseStudies";

interface ChallengeDrawerProps {
  study: CaseStudy | null;
  onClose: () => void;
}

export default function ChallengeDrawer({ study, onClose }: ChallengeDrawerProps) {
  useEffect(() => {
    if (!study) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [study, onClose]);

  return (
    <AnimatePresence>
      {study && (
        <div className="fixed inset-0 z-[70]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/55 backdrop-blur-sm"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={`${study.title} — Engineering Challenges & Fixes`}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 32 }}
            className="absolute right-0 top-0 flex h-full w-full max-w-xl flex-col border-l border-line bg-panel shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
              <div className="min-w-0">
                <p className="font-mono text-[10px] text-dim uppercase tracking-widest">
                  Deep-Dive · System {study.index}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-fg tracking-tight">
                  Engineering Challenges &amp; Fixes
                </h3>
                <p className="mt-0.5 text-xs text-muted">{study.title}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close drawer"
                className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border border-line bg-elev text-muted transition-colors hover:border-line-strong hover:text-fg"
              >
                <X size={15} strokeWidth={1.7} />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
              <div className="flex flex-col gap-3">
                {study.challenges.map((item, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-line bg-elev p-4"
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="mt-0.5 font-mono text-[10px] text-dim">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <CircleAlert
                            size={13}
                            strokeWidth={1.6}
                            className="flex-shrink-0 text-danger"
                          />
                          <span className="font-mono text-[10px] uppercase tracking-widest text-danger">
                            Challenge
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm text-fg leading-relaxed">
                          {item.challenge}
                        </p>
                      </div>
                    </div>
                    <div className="mt-3 border-t border-line/60 pt-3">
                      <div className="flex items-start gap-2.5">
                        <span className="mt-0.5 w-3 flex-shrink-0" />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <Wrench
                              size={13}
                              strokeWidth={1.6}
                              className="flex-shrink-0 text-accent"
                            />
                            <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
                              How I Solved It
                            </span>
                          </div>
                          <p className="mt-1.5 text-sm text-muted leading-relaxed">
                            {item.fix}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
