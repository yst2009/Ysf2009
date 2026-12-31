"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Database,
  FileSpreadsheet,
  GitBranch,
  LayoutDashboard,
  MessageCircle,
  Mic,
  Play,
  Server,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { workflows, type WorkflowIcon, type WorkflowNode } from "@/data/workflows";

const EM = "#10B981";
const PK = "#EC4899";

const CANVAS_BG = "#F8FAFC";
const DOT = "#CBD5E1";
const NODE_BG = "#FFFFFF";
const NODE_BORDER = "#E2E8F0";
const NODE_TEXT = "#0F172A";
const NODE_SUB = "#64748B";
const BAR_BG = "#F1F5F9";
const BAR_TEXT = "#475569";

type IconComp = React.ComponentType<{
  size?: number;
  strokeWidth?: number;
  className?: string;
}>;

const ICONS: Record<WorkflowIcon, IconComp> = {
  whatsapp: MessageCircle,
  switch: GitBranch,
  db: Database,
  ai: Sparkles,
  excel: FileSpreadsheet,
  auth: ShieldCheck,
  dashboard: LayoutDashboard,
  server: Server,
  audio: Mic,
};

const STEP_MS = 760;
const START_MS = 420;

function anchor(node: WorkflowNode, port: "top" | "bottom" | "left" | "right") {
  switch (port) {
    case "top":
      return { x: node.x + node.w / 2, y: node.y };
    case "left":
      return { x: node.x, y: node.y + node.h / 2 };
    case "right":
      return { x: node.x + node.w, y: node.y + node.h / 2 };
    default:
      return { x: node.x + node.w / 2, y: node.y + node.h };
  }
}

function wirePath(
  a: { x: number; y: number },
  b: { x: number; y: number },
  fromPort: "bottom" | "right",
  toPort: "top" | "left"
) {
  if (fromPort === "bottom" && toPort === "top") {
    const dy = Math.max(16, Math.abs(b.y - a.y) * 0.5);
    return `M ${a.x} ${a.y} C ${a.x} ${a.y + dy}, ${b.x} ${b.y - dy}, ${b.x} ${b.y}`;
  }
  const dx = Math.max(14, Math.abs(b.x - a.x) * 0.5);
  return `M ${a.x} ${a.y} C ${a.x + dx} ${a.y}, ${b.x - dx} ${b.y}, ${b.x} ${b.y}`;
}

function glowFor(color: string, strong: boolean) {
  return strong
    ? `0 0 0 1px ${color}99, 0 4px 14px ${color}33`
    : `0 1px 2px rgba(15,23,42,0.06), 0 0 0 1px ${color}40`;
}

function NodeIcon({
  icon,
  color,
  active,
}: {
  icon: WorkflowIcon;
  color: string;
  active: boolean;
}) {
  const Icon = ICONS[icon];
  return (
    <span
      className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-md border transition-colors"
      style={{
        backgroundColor: active ? `${color}14` : BAR_BG,
        borderColor: active ? `${color}66` : NODE_BORDER,
        color: active ? color : NODE_SUB,
      }}
    >
      <Icon size={13} strokeWidth={1.6} />
    </span>
  );
}

interface WorkflowDiagramProps {
  workflowId: string;
  linkedNodes?: string[] | null;
  onNodeHover?: (nodeId: string | null) => void;
  onNodeClick?: (nodeId: string) => void;
}

export default function WorkflowDiagram({
  workflowId,
  linkedNodes = null,
  onNodeHover,
  onNodeClick,
}: WorkflowDiagramProps) {
  const wf = workflows[workflowId];
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3, once: true });

  const [stage, setStage] = useState(-1);
  const [hovered, setHovered] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]), {
    stiffness: 120,
    damping: 18,
    mass: 0.6,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-4, 4]), {
    stiffness: 120,
    damping: 18,
    mass: 0.6,
  });

  const layout = useMemo(() => {
    if (!wf) return null;
    const nodeMap = new Map(wf.nodes.map((n) => [n.id, n]));
    const edgeStage = new Map<string, number>();
    const nodeStage = new Map<string, number>();
    wf.stages.forEach((st, i) => {
      st.nodes.forEach((id) => nodeStage.set(id, i));
      st.edges.forEach((id) => edgeStage.set(id, i));
    });
    const edges = wf.edges
      .map((e) => {
        const from = nodeMap.get(e.from);
        const to = nodeMap.get(e.to);
        if (!from || !to) return null;
        const fromPort = e.fromPort ?? "bottom";
        const toPort = e.toPort ?? "top";
        const d = wirePath(
          anchor(from, fromPort),
          anchor(to, toPort),
          fromPort,
          toPort
        );
        return {
          id: `${e.from}>${e.to}`,
          from: e.from,
          to: e.to,
          d,
          color: from.router ? PK : EM,
        };
      })
      .filter((e): e is NonNullable<typeof e> => e !== null);
    const rightPorts = new Set(
      wf.edges.filter((e) => e.fromPort === "right").map((e) => e.from)
    );
    const leftPorts = new Set(
      wf.edges.filter((e) => e.toPort === "left").map((e) => e.to)
    );
    return { nodeMap, nodeStage, edgeStage, edges, rightPorts, leftPorts };
  }, [wf]);

  const play = useCallback(() => {
    if (!wf) return;
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setSelected(null);
    setStage(-1);
    wf.stages.forEach((_, i) => {
      timers.current.push(
        setTimeout(() => setStage(i), START_MS + i * STEP_MS)
      );
    });
  }, [wf]);

  // Auto-run once when the diagram scrolls into view
  useEffect(() => {
    if (!inView) return;
    const t = setTimeout(play, 60);
    return () => clearTimeout(t);
  }, [inView, play]);

  // Clear pending timers on unmount
  useEffect(() => {
    const list = timers;
    return () => list.current.forEach(clearTimeout);
  }, []);

  if (!wf || !layout) return null;

  const { nodeMap, nodeStage, edgeStage, edges, rightPorts, leftPorts } = layout;
  const focusId = hovered ?? selected;
  const focusNode = focusId ? nodeMap.get(focusId) ?? null : null;
  const linkedSet = new Set(linkedNodes ?? []);
  const linkActive = linkedSet.size > 0;
  const statusNode =
    focusNode ?? (linkActive ? nodeMap.get(linkedNodes![0]) ?? null : null);

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const onPointerLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const canvasStyle: React.CSSProperties = {
    backgroundColor: CANVAS_BG,
    backgroundImage: `radial-gradient(circle, ${DOT} 1px, transparent 1px)`,
    backgroundSize: "16px 16px",
  };

  const mobileFocus = focusNode;

  return (
    <div ref={ref} className="mt-1">
      {/* ───────── Desktop blueprint canvas ───────── */}
      <div
        className="relative hidden overflow-hidden rounded-lg border select-none md:block"
        style={{
          ...canvasStyle,
          borderColor: NODE_BORDER,
          aspectRatio: `${wf.width} / ${wf.height}`,
        }}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        onClick={() => setSelected(null)}
      >
        {/* Replay button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            play();
          }}
          className="absolute right-2 top-2 z-30 inline-flex items-center gap-1 rounded-md border px-2 py-1 font-mono text-[9px] uppercase tracking-wider transition-colors"
          style={{
            borderColor: NODE_BORDER,
            backgroundColor: "rgba(255,255,255,0.92)",
            color: BAR_TEXT,
          }}
        >
          <Play size={8} strokeWidth={2} className="fill-current" />
          Replay Flow
        </button>

        <motion.div
          className="absolute inset-0"
          style={{
            rotateX,
            rotateY,
            transformPerspective: 1000,
            transformStyle: "preserve-3d",
          }}
        >
          {/* SVG wires */}
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox={`0 0 ${wf.width} ${wf.height}`}
            fill="none"
          >
            {edges.map((edge) => {
              const related = linkActive
                ? linkedSet.has(edge.from) || linkedSet.has(edge.to)
                : focusId !== null &&
                  (edge.from === focusId || edge.to === focusId);
              const eStage = edgeStage.get(edge.id);
              const flowing =
                focusId === null && eStage !== undefined && eStage === stage;
              const done =
                focusId === null &&
                eStage !== undefined &&
                stage >= 0 &&
                eStage < stage;
              const dim = linkActive ? !related : focusId !== null && !related;

              let stroke = "#CBD5E1";
              let strokeWidth = 1.4;
              let opacity = 0.9;
              let dash = "4 4";
              let animClass = "animate-[wireDash_1.8s_linear_infinite]";

              if (dim) {
                stroke = "#E2E8F0";
                opacity = 0.6;
              } else if (related) {
                stroke = edge.color;
                strokeWidth = 1.8;
                opacity = 1;
                dash = "6 5";
                animClass = "animate-[wireDash_0.55s_linear_infinite]";
              } else if (flowing) {
                stroke = edge.color;
                strokeWidth = 2;
                opacity = 1;
                dash = "6 5";
                animClass = "animate-[wireDash_0.5s_linear_infinite]";
              } else if (done) {
                stroke = edge.color;
                strokeWidth = 1.5;
                opacity = 0.55;
                dash = "none";
                animClass = "";
              }

              return (
                <g key={edge.id} opacity={opacity}>
                  <path
                    d={edge.d}
                    stroke={stroke}
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    strokeDasharray={dash === "none" ? undefined : dash}
                    className={animClass || undefined}
                  />
                  {flowing && !dim && !related && (
                    <g key={`${edge.id}-${stage}`}>
                      <circle r={5} fill={stroke} opacity={0.18}>
                        <animateMotion
                          dur="0.62s"
                          path={edge.d}
                          fill="freeze"
                          begin="0s"
                        />
                      </circle>
                      <circle r={2.5} fill={stroke}>
                        <animateMotion
                          dur="0.62s"
                          path={edge.d}
                          fill="freeze"
                          begin="0s"
                        />
                      </circle>
                    </g>
                  )}
                </g>
              );
            })}
          </svg>

          {/* Nodes */}
          {wf.nodes.map((node) => {
            const nStage = nodeStage.get(node.id) ?? -1;
            const executing = stage >= 0 && nStage === stage;
            const completed = stage >= 0 && nStage < stage;
            const focused = focusId === node.id;
            const linked = linkActive && linkedSet.has(node.id);
            const nodeDim = linkActive && !linked;
            const color = node.router ? PK : EM;
            const active = executing || focused || linked;

            return (
              <button
                key={node.id}
                type="button"
                onMouseEnter={() => {
                  setHovered(node.id);
                  onNodeHover?.(node.id);
                }}
                onMouseLeave={() => {
                  setHovered(null);
                  onNodeHover?.(null);
                }}
                onFocus={() => {
                  setHovered(node.id);
                  onNodeHover?.(node.id);
                }}
                onBlur={() => {
                  setHovered(null);
                  onNodeHover?.(null);
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelected((prev) => (prev === node.id ? null : node.id));
                  onNodeClick?.(node.id);
                }}
                className="absolute z-10 flex cursor-pointer items-center gap-1.5 rounded-lg border px-1.5 text-left transition-all duration-200"
                style={{
                  opacity: nodeDim ? 0.4 : 1,
                  backgroundColor: NODE_BG,
                  left: `${(node.x / wf.width) * 100}%`,
                  top: `${(node.y / wf.height) * 100}%`,
                  width: `${(node.w / wf.width) * 100}%`,
                  height: `${(node.h / wf.height) * 100}%`,
                  borderColor: active
                    ? color
                    : completed
                      ? `${color}66`
                      : NODE_BORDER,
                  boxShadow: active
                    ? glowFor(color, true)
                    : completed
                      ? glowFor(color, false)
                      : "0 1px 2px rgba(15,23,42,0.06)",
                  transform: focused ? "translateY(-2px)" : undefined,
                }}
              >
                {/* Ports */}
                <span
                  className="absolute -top-[3px] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full border bg-[#94A3B8]"
                  style={{ borderColor: CANVAS_BG }}
                />
                <span
                  className="absolute -bottom-[3px] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full border bg-[#94A3B8]"
                  style={{ borderColor: CANVAS_BG }}
                />
                {rightPorts.has(node.id) && (
                  <span
                    className="absolute -right-[3px] top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full border bg-[#94A3B8]"
                    style={{ borderColor: CANVAS_BG }}
                  />
                )}
                {leftPorts.has(node.id) && (
                  <span
                    className="absolute -left-[3px] top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full border bg-[#94A3B8]"
                    style={{ borderColor: CANVAS_BG }}
                  />
                )}

                <NodeIcon icon={node.icon} color={color} active={active} />
                <span className="min-w-0 flex-1 leading-none">
                  <span
                    className="block truncate text-[10px] font-medium leading-tight"
                    style={{ color: NODE_TEXT }}
                  >
                    {node.label}
                  </span>
                  {node.sub && (
                    <span
                      className="mt-0.5 block truncate font-mono text-[8px] leading-tight"
                      style={{ color: NODE_SUB }}
                    >
                      {node.sub}
                    </span>
                  )}
                </span>
                {executing && (
                  <span
                    className="absolute -right-1 -top-1 h-1.5 w-1.5 rounded-full"
                    style={{
                      backgroundColor: color,
                      boxShadow: `0 0 0 2px ${color}22`,
                    }}
                  />
                )}
              </button>
            );
          })}
        </motion.div>

        {/* Fixed status bar: never covers workflow nodes */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex h-[30px] items-center gap-2 border-t px-2.5"
          style={{ backgroundColor: BAR_BG, borderColor: NODE_BORDER }}
          onClick={(e) => e.stopPropagation()}
        >
          <span
            className="flex flex-shrink-0 items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider"
            style={{ color: BAR_TEXT }}
          >
            <span
              className="inline-block h-1.5 w-1.5 rounded-full"
              style={{
                backgroundColor: stage >= 0 ? EM : "#94A3B8",
              }}
            />
            {stage >= 0
              ? `Step ${String(stage + 1).padStart(2, "0")} / ${String(wf.stages.length).padStart(2, "0")}`
              : "Idle"}
          </span>
          <span
            className="h-3 w-px flex-shrink-0"
            style={{ backgroundColor: DOT }}
          />
          {statusNode ? (
            <p className="min-w-0 flex-1 truncate text-[10px] leading-none">
              <span
                className="font-mono text-[9px] uppercase tracking-wider"
                style={{ color: statusNode.router ? PK : EM }}
              >
                {statusNode.label}
              </span>
              <span className="mx-1.5" style={{ color: DOT }}>
                ·
              </span>
              <span style={{ color: BAR_TEXT }}>{statusNode.tip}</span>
            </p>
          ) : (
            <p
              className="min-w-0 flex-1 truncate text-[10px] leading-none"
              style={{ color: NODE_SUB }}
            >
              Hover a node to see its value
            </p>
          )}
        </div>
      </div>

      {/* ───────── Mobile stacked flow ───────── */}
      <div
        className="rounded-lg border p-4 md:hidden"
        style={{
          ...canvasStyle,
          borderColor: NODE_BORDER,
          backgroundSize: "14px 14px",
        }}
      >
        <div className="mb-3 flex items-center justify-between">
          <span
            className="font-mono text-[9px] uppercase tracking-wider"
            style={{ color: NODE_SUB }}
          >
            {stage >= 0
              ? `Step ${String(stage + 1).padStart(2, "0")} / ${String(wf.stages.length).padStart(2, "0")}`
              : "Flow"}
          </span>
          <button
            type="button"
            onClick={play}
            className="inline-flex items-center gap-1 rounded-md border px-2 py-1 font-mono text-[9px] uppercase tracking-wider"
            style={{
              borderColor: NODE_BORDER,
              backgroundColor: NODE_BG,
              color: BAR_TEXT,
            }}
          >
            <Play size={8} strokeWidth={2} className="fill-current" />
            Replay Flow
          </button>
        </div>

        {wf.stages.map((st, i) => {
          const executing = stage === i;
          const completed = stage > i;
          return (
            <div key={i}>
              {i > 0 && (
                <div
                  className="relative mx-auto my-1 h-5 w-px overflow-hidden"
                  style={{ backgroundColor: DOT }}
                >
                  {(executing || stage < 0) && (
                    <span
                      className="absolute left-0 top-0 h-2 w-px animate-[wireFlowY_0.6s_linear_infinite]"
                      style={{ backgroundColor: EM }}
                    />
                  )}
                </div>
              )}
              <div className="flex flex-wrap justify-center gap-2">
                {st.nodes.map((id) => {
                  const node = nodeMap.get(id);
                  if (!node) return null;
                  const color = node.router ? PK : EM;
                  const focused = focusId === id;
                  const active = executing || focused;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() =>
                        setSelected((prev) => (prev === id ? null : id))
                      }
                      className="flex flex-1 basis-[42%] items-center gap-2 rounded-lg border px-2 py-2 text-left"
                      style={{
                        backgroundColor: NODE_BG,
                        borderColor: active
                          ? color
                          : completed
                            ? `${color}66`
                            : NODE_BORDER,
                        boxShadow: active
                          ? glowFor(color, true)
                          : "0 1px 2px rgba(15,23,42,0.06)",
                      }}
                    >
                      <NodeIcon
                        icon={node.icon}
                        color={color}
                        active={active}
                      />
                      <span className="min-w-0 flex-1">
                        <span
                          className="block text-[10px] font-medium leading-tight"
                          style={{ color: NODE_TEXT }}
                        >
                          {node.label}
                        </span>
                        {node.sub && (
                          <span
                            className="mt-0.5 block font-mono text-[8px] leading-tight"
                            style={{ color: NODE_SUB }}
                          >
                            {node.sub}
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}

        {mobileFocus && (
          <div
            className="mt-3 rounded-md border px-3 py-2"
            style={{ backgroundColor: BAR_BG, borderColor: NODE_BORDER }}
          >
            <p
              className="font-mono text-[9px] uppercase tracking-widest"
              style={{ color: mobileFocus.router ? PK : EM }}
            >
              {mobileFocus.label}
            </p>
            <p
              className="mt-1 text-[11px] leading-snug"
              style={{ color: BAR_TEXT }}
            >
              {mobileFocus.tip}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
