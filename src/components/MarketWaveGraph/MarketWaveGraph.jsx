"use client";

import React, { useMemo, useRef, useState, useEffect } from "react";
import { Search, ChevronDown, X } from "lucide-react";
import Image from "next/image";
import { API } from "@/lib/api";
import { getUserId } from "@/lib/storage";
import { useI18n } from "@/i18n/useI18n";


function clamp(n, a, b) {
  return Math.max(a, Math.min(b, n));
}
function lerp(a, b, t) {
  return a + (b - a) * t;
}

function mulberry32(seed) {
  let t = seed >>> 0;
  return function () {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function catmullRomToBezier(points) {
  if (!points || points.length < 2) return "";
  const p = points;
  let d = `M ${p[0].x} ${p[0].y}`;

  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] || p[i];
    const p1 = p[i];
    const p2 = p[i + 1];
    const p3 = p[i + 2] || p2;

    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;

    d += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p2.x} ${p2.y}`;
  }
  return d;
}

function buildWavyPath(sx, sy, ex, ey, seed, intensity = 1) {
  const dx = ex - sx;
  const dy = ey - sy;
  const len = Math.sqrt(dx * dx + dy * dy) || 1;

  const ux = dx / len;
  const uy = dy / len;
  const px = -uy;
  const py = ux;

  const rand = mulberry32(seed);

  const ampBase = clamp(len * 0.06, 10, 26) * intensity;
  const jitter = clamp(len * 0.008, 1.5, 5) * intensity;

  const ptsCount = clamp(Math.round(len / 90) + 5, 7, 12);
  const points = [];

  const phase = rand() * Math.PI * 2;
  const freq = 2.2 + rand() * 1.0;

  for (let i = 0; i < ptsCount; i++) {
    const t = i / (ptsCount - 1);

    const bx = lerp(sx, ex, t);
    const by = lerp(sy, ey, t);

    const taper = Math.pow(1 - Math.abs(0.5 - t) * 2, 0.65);

    const wave = Math.sin(t * Math.PI * freq + phase) * ampBase * taper;
    const j = (rand() - 0.5) * 2 * jitter * taper;

    const off = wave + j;

    points.push({
      x: bx + px * off,
      y: by + py * off,
    });
  }

  return catmullRomToBezier(points);
}

function makeAcronym(name) {
  const s = (name || "").trim();
  if (!s) return "";

  const parts = s.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();

  const caps = s.replace(/[^A-Za-z]/g, "").match(/[A-Z]/g);
  if (caps && caps.length >= 2) return (caps[0] + caps[1]).toUpperCase();

  const letters = s.replace(/[^A-Za-z]/g, "");
  return (letters.slice(0, 2) || s.slice(0, 2)).toUpperCase();
}

function breakLabel(name) {
  const s = (name || "").trim();
  if (!s) return "";
  const parts = s.split(/\s+/).filter(Boolean);
  if (parts.length === 1) return s;
  return parts.slice(0, 2).join("\n");
}

export default function IntelligenceGraphHero({
  title = "The Intelligence Graph",
  subtitle = "Turning fragmented communication into a coherent, actionable map.",
}) {
  const [projects, setProjects] = useState([]);
  const [fetching, setFetching] = useState(true);
  const { t } = useI18n();
  const iTitle = t("mindMap.title", title);
  const iSubtitle = t("mindMap.subtitle", subtitle);

  useEffect(() => {
    const run = async () => {
      setFetching(true);

      const finalUserId = getUserId();
      console.log("✅ FINAL USER_ID (sent to API):", finalUserId);

      const res = await API.mindMap({ user_id: finalUserId });
      console.log("✅ mindMap response:", res);

      if (!res?.success) {
        console.log("❌ mindMap:", res?.message, "status:", res?.status);

        setProjects([]);
        setFetching(false);

        showToast(res?.message || "No projects found", "error", 2800);
        return;
      }

      const list = Array.isArray(res?.data) ? res.data : [];
      if (!list.length) {
        setProjects([]);
        setFetching(false);
        showToast("No projects found for this user", "info", 2600);
        return;
      }


      const cleaned = list
        .map((p) => ({
          project_id: p?.project_id,
          project_name: String(p?.project_name || "").trim(),
          people_involved: Array.isArray(p?.people_involved) ? p.people_involved : [],
          tasks: Array.isArray(p?.top_tasks)
            ? p.top_tasks
            : Array.isArray(p?.task_description)
              ? p.task_description
              : [],
        }))
        .filter((p) => p.project_name.length > 0);

      setProjects(cleaned);
      setFetching(false);
    };

    run();
  }, []);




  const items = useMemo(() => projects.map((p) => p.project_name), [projects]);

  const ALWAYS_BIG = useMemo(() => new Set(items.slice(0, 4)), [items]);
  const ALWAYS_SMALL = useMemo(() => new Set(items.slice(4)), [items]);

  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState("");
  const [smallFocus, setSmallFocus] = useState("");

  const wrapRef = useRef(null);
  const inputRef = useRef(null);

  const innerRef = useRef(null);
  const [innerBox, setInnerBox] = useState({ w: 0, h: 0 });
  const [graphH, setGraphH] = useState(560);

  const [hover, setHover] = useState(null);
  const tooltipRef = useRef(null);
  const [toast, setToast] = useState({ show: false, text: "", type: "info" });

  const showToast = (text, type = "info", ms = 2500) => {
    setToast({ show: true, text, type });
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => {
      setToast((v) => ({ ...v, show: false }));
    }, ms);
  };

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return items;
    return items.filter((x) => x.toLowerCase().includes(s));
  }, [q, items]);

  useEffect(() => {
    const onDown = (e) => {
      if (!open) return;
      if (!wrapRef.current) return;
      if (!wrapRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    requestAnimationFrame(() => {
      const el = inputRef.current;
      if (!el) return;
      el.focus();
      const len = el.value.length;
      el.setSelectionRange(len, len);
    });
  }, [open]);

  useEffect(() => {
    const el = innerRef.current;
    if (!el) return;

    const ro = new ResizeObserver(() => {
      const r = el.getBoundingClientRect();
      setInnerBox({ w: Math.round(r.width), h: Math.round(r.height) });
    });
    ro.observe(el);

    const r = el.getBoundingClientRect();
    setInnerBox({ w: Math.round(r.width), h: Math.round(r.height) });

    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const w = innerBox.w || 0;
    if (!w) return;

    const isMobile = w < 520;

    const baseByWidth = Math.round(w * (isMobile ? 0.58 : 0.46));
    const extraByCount = Math.min(
      isMobile ? 220 : 260,
      items.length * (isMobile ? 6 : 8),
    );

    const minH = isMobile ? 480 : 520;
    const pad = isMobile ? 170 : 220;

    setGraphH(Math.max(minH, baseByWidth + pad + extraByCount));
  }, [innerBox.w, items.length]);

  const pick = (name) => {
    setSelected(name);
    setQ(name);
    setOpen(false);
    if (ALWAYS_SMALL.has(name)) setSmallFocus(name);
    else setSmallFocus("");
  };

  const pickFromGraph = (name) => {
    setSelected(name);
    setQ(name);
    setOpen(false);

    if (ALWAYS_SMALL.has(name)) setSmallFocus((v) => (v === name ? "" : name));
    else setSmallFocus("");
  };

  const clearSelection = () => {
    setSelected("");
    setQ("");
    setOpen(false);
    setSmallFocus("");
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  const showClear = Boolean(selected) || Boolean(smallFocus);

  const byName = useMemo(() => {
    const m = new Map();
    for (const p of projects) m.set(p.project_name, p);
    return m;
  }, [projects]);

  /* ---------------------------
     ACTIVE / FADE LOGIC
  --------------------------- */
  const activeProject = smallFocus || selected || "";
  const isNotActive = (name) => !!activeProject && name !== activeProject;
  const chipIsNotActive = (projectName) =>
    !!activeProject && projectName !== activeProject;

  /* ---------------------------
     AUTO LAYOUT (balanced)
  --------------------------- */
  const layout = useMemo(() => {
    const cx = 50;
    const cy = 48;

    const bigNames = items.slice(0, 4);
    const rest = items.slice(4);

    const bigAngles = [225, 315, 45, 135];

    const all = [];

    bigNames.forEach((name, i) => {
      const a = (bigAngles[i] || -90) * (Math.PI / 180);
      all.push({ name, angle: a, kind: "big" });
    });

    const topArc = { start: 210, end: 330 };
    const bottomArc = { start: 30, end: 150 };

    const topList = [];
    const bottomList = [];
    rest.forEach((name, i) => {
      if (i % 2 === 0) topList.push(name);
      else bottomList.push(name);
    });

    const pushArc = (names, arc) => {
      const n = names.length || 1;
      const step = (arc.end - arc.start) / n;
      names.forEach((name, i) => {
        const deg = arc.start + step * (i + 0.5);
        const a = deg * (Math.PI / 180);
        all.push({ name, angle: a, kind: "small" });
      });
    };

    pushArc(topList, topArc);
    pushArc(bottomList, bottomArc);

    const bigR = { rx: 44, ry: 31 };
    const smallR = { rx: 44, ry: 36 };
    const chipR = { rx: 27, ry: 20 };

    const nodes = [{ id: "center", kind: "center", x: cx, y: cy }];

    all.forEach((p, idx) => {
      const R = p.kind === "big" ? bigR : smallR;

      const nx = cx + Math.cos(p.angle) * R.rx;
      const ny = cy + Math.sin(p.angle) * R.ry;

      const baseChx = cx + Math.cos(p.angle) * chipR.rx;
      const baseChy = cy + Math.sin(p.angle) * chipR.ry;

      const perp = p.angle + Math.PI / 2;
      const wobble = (idx % 2 === 0 ? 1 : -1) * (p.kind === "big" ? 1.0 : 1.6);

      const chx = baseChx + Math.cos(perp) * wobble;
      const chy = baseChy + Math.sin(perp) * wobble;

      nodes.push({
        id: `chip:${p.name}`,
        kind: "chip",
        for: p.name,
        x: clamp(chx, 4, 96),
        y: clamp(chy, 6, 94),
        label: (() => {
          const proj = projects.find((x) => x.project_name === p.name);
          const people = Array.isArray(proj?.people_involved) ? proj.people_involved : [];

          const letters = people
            .map((nm) => String(nm || "").trim())
            .filter(Boolean)
            .map((nm) => nm[0]?.toUpperCase())
            .filter(Boolean);

          const text = letters.slice(0, 3).join("");
          return text || makeAcronym(p.name);
        })(),


      });

      nodes.push({
        id: p.name,
        kind: p.kind,
        x: clamp(nx, 4, 96),
        y: clamp(ny, 6, 94),
        label: breakLabel(p.name),
      });
    });

    const sizeFor = (k) => {
      if (k === "big") return 7.8;
      if (k === "small") return 6.8;
      if (k === "chip") return 3.0;
      return 0;
    };

    const mobilityFor = (k) => {
      if (k === "big") return 0.35;
      if (k === "small") return 1.0;
      if (k === "chip") return 0.85;
      return 0;
    };

    const movable = nodes.filter((n) => n.kind !== "center");

    for (let iter = 0; iter < 80; iter++) {
      let moved = 0;

      for (let i = 0; i < movable.length; i++) {
        for (let j = i + 1; j < movable.length; j++) {
          const a = movable[i];
          const b = movable[j];

          const isSameProjectPair =
            (String(a.id).startsWith("chip:") && a.for === b.id) ||
            (String(b.id).startsWith("chip:") && b.for === a.id);

          const dx = b.x - a.x;
          const dy = (b.y - a.y) * 1.12;
          const d = Math.sqrt(dx * dx + dy * dy) || 0.0001;

          const minDist =
            sizeFor(a.kind) + sizeFor(b.kind) + (isSameProjectPair ? 1.2 : 2.0);

          if (d < minDist) {
            const push = (minDist - d) * 0.12;

            const nx = dx / d;
            const ny = dy / d;

            const ma = mobilityFor(a.kind);
            const mb = mobilityFor(b.kind);

            a.x = clamp(a.x - nx * push * ma, 3, 97);
            a.y = clamp(a.y - (ny / 1.12) * push * ma, 5, 95);

            b.x = clamp(b.x + nx * push * mb, 3, 97);
            b.y = clamp(b.y + (ny / 1.12) * push * mb, 5, 95);

            moved++;
          }
        }
      }

      if (!moved) break;
    }

    const edges = [];
    all.forEach((p) => {
      edges.push({ from: "center", to: `chip:${p.name}`, type: "solid" });
      edges.push({
        from: `chip:${p.name}`,
        to: p.name,
        type: p.kind === "big" ? "solid" : "faint",
      });
    });

    return { nodes, edges };
  }, [items, projects]);

  const nodes = layout.nodes;
  const edges = layout.edges;

  const nodePx = useMemo(() => {
    const map = new Map();
    for (const n of nodes) {
      map.set(n.id, {
        ...n,
        px: (n.x / 100) * innerBox.w,
        py: (n.y / 100) * innerBox.h,
      });
    }
    return map;
  }, [nodes, innerBox.w, innerBox.h]);

  const smallState = (name) => {
    if (!ALWAYS_SMALL.has(name)) return { scale: 1, opacity: 1 };
    if (!smallFocus) return { scale: 1, opacity: 1 };
    if (smallFocus === name) return { scale: 1.12, opacity: 1 };
    return { scale: 0.95, opacity: 0.55 };
  };

  const onMoveInInner = (e) => {
    if (!innerRef.current) return;
    if (!hover) return;

    const r = innerRef.current.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;

    setHover((h) => (h ? { ...h, x, y } : h));
  };

  const showTooltip = hover && hover.name && byName.get(hover.name);
  const tooltipData = showTooltip ? byName.get(hover.name) : null;

  const getProjectForEdge = (e) => {
    if (e.from === "center" && String(e.to || "").startsWith("chip:")) {
      return String(e.to).slice("chip:".length);
    }
    if (String(e.from || "").startsWith("chip:")) {
      return String(e.to || "").startsWith("chip:")
        ? String(e.to).slice("chip:".length)
        : String(e.to || "").replace(/^chip:/, "");
    }
    if (String(e.to || "").startsWith("chip:"))
      return String(e.to).slice("chip:".length);
    return String(e.to || "");
  };

  return (
    <section className="w-full">
      <div className="w-full overflow-hidden bg-white">
        <div className="relative px-4 sm:px-6 pt-5 sm:pt-6 pb-5">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(116.63deg, #F3F6FF 0.28%, #F3EDF7 50.14%, #FDF3F9 100%)",
            }}
          />

          <div className="relative flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 sm:gap-6">
            <div className="min-w-0">
              <h2 className="text-[24px] sm:text-[28px] leading-[1.15] font-semibold text-black">
                {iTitle}
              </h2>
              <p className="mt-1 text-[12px] sm:text-[13px] text-black/60">
                {iSubtitle}
              </p>

            </div>
            <div ref={wrapRef} className="relative w-full sm:w-auto">
              <div
                className={[
                  "w-full sm:w-[280px] h-11",
                  "rounded-xl bg-white",
                  "border border-black/10",
                  "px-3",
                  "flex items-center justify-between gap-2",
                  "shadow-[0_12px_30px_rgba(0,0,0,0.08)]",
                ].join(" ")}
                onClick={() => setOpen(true)}
              >
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  <Search size={16} className="text-black/35 shrink-0" />
                  <input
                    ref={inputRef}
                    value={q}
                    onChange={(e) => {
                      const val = e.target.value;
                      setQ(val);
                      if (!open) setOpen(true);
                      if (selected && val !== selected) setSelected("");
                      if (smallFocus && val !== smallFocus) setSmallFocus("");
                    }}
                    placeholder="Search project"
                    className={[
                      "w-full bg-transparent",
                      "text-[13px] font-medium text-black/70",
                      "outline-none",
                      "placeholder:text-black/35",
                    ].join(" ")}
                  />
                </div>

                <div className="flex items-center gap-1">
                  {showClear && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        clearSelection();
                      }}
                      className="w-7 h-7 rounded-md grid place-items-center text-black/35 hover:text-black/60 hover:bg-black/[0.04] transition"
                      aria-label="Clear selection"
                      title="Clear"
                    >
                      <X size={16} />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setOpen((v) => !v);
                    }}
                    className="w-7 h-7 rounded-md grid place-items-center text-black/35 hover:bg-black/[0.04]"
                    aria-label="Toggle dropdown"
                  >
                    <ChevronDown
                      size={18}
                      className={[
                        "transition-transform",
                        open ? "rotate-180" : "rotate-0",
                      ].join(" ")}
                    />
                  </button>
                </div>
              </div>

              {open && (
                <div
                  className={[
                    "absolute right-0 mt-0 z-[50]",
                    "w-full sm:w-[280px]",
                    "rounded-xl bg-white",
                    "border border-black/10",
                    "shadow-[0_18px_45px_rgba(0,0,0,0.14)]",
                    "overflow-hidden",
                  ].join(" ")}
                >
                  <div className="max-h-[260px] overflow-auto no-scrollbar">
                    {filtered.map((x) => (
                      <button
                        key={x}
                        type="button"
                        onClick={() => pick(x)}
                        className={[
                          "w-full text-left",
                          "px-4 py-3",
                          "text-[13px] text-black/70",
                          "bg-white",
                          "hover:bg-black/[0.03]",
                          "border-b border-black/5 last:border-b-0",
                          x === selected ? "font-semibold" : "",
                        ].join(" ")}
                      >
                        {x}
                      </button>
                    ))}

                    {!filtered.length && (
                      <div className="px-4 py-6 text-[13px] text-black/50">
                        No results
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="h-px w-full bg-black/10" />

        <div
          className="relative w-full rounded-2xl bg-white overflow-hidden"
          style={{ height: graphH }}
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(246,247,255,1) 70%, rgba(245,238,255,1) 100%)",
            }}
          />

          <div
            ref={innerRef}
            className="absolute inset-4 sm:inset-10"
            onMouseMove={onMoveInInner}
            onMouseLeave={() => setHover(null)}
          >
            <div className="pointer-events-none absolute inset-0">
              {Array.from({ length: 18 }).map((_, i) => {
                const left = (i * 37) % 100;
                const top = ((i * 53) % 100) * 0.95;
                const s = 3 + (i % 3);
                return (
                  <span
                    key={i}
                    className="absolute rounded-full"
                    style={{
                      left: `${left}%`,
                      top: `${top}%`,
                      width: s,
                      height: s,
                      opacity: 0.22,
                      background: "rgba(120,140,255,0.35)",
                    }}
                  />
                );
              })}
            </div>

            <div className="absolute inset-0 z-10 pointer-events-none">
              {innerBox.w > 0 && innerBox.h > 0 && (
                <svg
                  width={innerBox.w}
                  height={innerBox.h}
                  viewBox={`0 0 ${innerBox.w} ${innerBox.h}`}
                  className="absolute inset-0"
                  style={{ overflow: "visible" }}
                >
                  <defs>
                    <filter
                      id="pulseGlow"
                      x="-80%"
                      y="-80%"
                      width="260%"
                      height="260%"
                    >
                      <feGaussianBlur stdDeviation="6" result="blur" />
                      <feColorMatrix
                        in="blur"
                        type="matrix"
                        values="
                        1 0 0 0 0
                        0 1 0 0 0
                        0 0 1 0 0
                        0 0 0 0.55 0"
                        result="glow"
                      />
                      <feMerge>
                        <feMergeNode in="glow" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>

                    <filter
                      id="softGlow"
                      x="-50%"
                      y="-50%"
                      width="200%"
                      height="200%"
                    >
                      <feGaussianBlur stdDeviation="3.5" />
                    </filter>
                  </defs>

                  {edges.map((e, idx) => {
                    const A = nodePx.get(e.from);
                    const B = nodePx.get(e.to);
                    if (!A || !B) return null;

                    const projectName = getProjectForEdge(e);

                    // ✅ only clicked project full visible, others dim (but visible)
                    const fadeEdge =
                      activeProject && projectName !== activeProject;
                    const opacity = fadeEdge ? 0.22 : 1;

                    const x1 = A.px,
                      y1 = A.py;
                    const x2 = B.px,
                      y2 = B.py;

                    const dx = x2 - x1;
                    const dy = y2 - y1;
                    const len = Math.sqrt(dx * dx + dy * dy) || 1;

                    const ux = dx / len;
                    const uy = dy / len;

                    const basePadStart = e.type === "solid" ? 14 : 1;
                    const basePadEnd = e.type === "solid" ? 14 : 1;

                    const brainGap =
                      Math.round(Math.min(innerBox.w, innerBox.h) * 0.14) - 19;
                    const padStart =
                      e.from === "center"
                        ? Math.max(basePadStart, brainGap)
                        : basePadStart;
                    const padEnd = basePadEnd;

                    const sx = x1 + ux * padStart;
                    const sy = y1 + uy * padStart;
                    const ex = x2 - ux * padEnd;
                    const ey = y2 - uy * padEnd;

                    // ✅ STRAIGHT LINE (no wavy)
                    const dPath = `M ${sx} ${sy} L ${ex} ${ey}`;

                    const coreStroke = "rgba(85,110,255,0.95)";

                    return (
                      <g
                        key={idx}
                        style={{
                          opacity,
                          transition: "opacity 260ms ease",
                        }}
                      >
                        <path
                          d={dPath}
                          fill="none"
                          strokeWidth={10}
                          strokeLinecap="round"
                          filter="url(#softGlow)"
                        />
                        <path
                          d={dPath}
                          fill="none"
                          stroke={coreStroke}
                          strokeWidth={1.8}
                          strokeLinecap="round"
                          style={{
                            filter:
                              "drop-shadow(0 2px 10px rgba(120,110,255,0.18))",
                          }}
                        />
                        <path
                          d={dPath}
                          fill="none"
                          pathLength="1000"
                          stroke="rgba(240,245,255,0.95)"
                          strokeWidth={1.2}
                          strokeLinecap="round"
                          strokeDasharray="30 930"
                          filter="url(#pulseGlow)"
                        >
                          <animate
                            attributeName="stroke-dashoffset"
                            from="0"
                            to="-1000"
                            dur="2.2s"
                            repeatCount="indefinite"
                          />
                        </path>
                      </g>
                    );
                  })}
                </svg>
              )}
            </div>

            <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
              <div className="relative z-20 w-[140px] sm:w-[190px] lg:w-[240px] aspect-[1/1]">
                <Image
                  src="/images/brain.png"
                  alt="Mind Graph"
                  fill
                  className="object-contain select-none"
                  priority
                  draggable={false}
                />
              </div>
            </div>

            <div className="absolute inset-0 z-30">
              {nodes.map((n) => {
                if (n.kind === "center") return null;

                // CHIP
                if (n.kind === "chip") {
                  const projectName = n.for;
                  const p = byName.get(projectName);

                  const isFaded = chipIsNotActive(projectName);
                  const textOpacity = isFaded ? 0.75 : 1;

                  return (
                    <button
                      key={n.id}
                      type="button"
                      className={[
                        "absolute",
                        "rounded-full",
                        "shadow-[0_10px_22px_rgba(80,110,255,0.25)]",
                        "grid place-items-center",
                        "font-semibold",
                        "select-none",
                        "cursor-pointer",
                        "overflow-hidden",
                        "focus:outline-none",
                      ].join(" ")}
                      style={{
                        left: `${n.x}%`,
                        top: `${n.y}%`,
                        transform: `translate(-50%, -50%) scale(${isFaded ? 0.92 : 1})`,
                        opacity: isFaded ? 0.55 : 1,
                        width: "clamp(22px, 2.6vw, 34px)",
                        height: "clamp(22px, 2.6vw, 34px)",
                        fontSize: "clamp(9px, 1.1vw, 12px)",
                        transition: "transform 220ms ease, opacity 220ms ease",
                      }}
                      onClick={() => pickFromGraph(projectName)}
                      onMouseEnter={(e) => {
                        if (!p) return;
                        const r = innerRef.current?.getBoundingClientRect();
                        if (!r) return;
                        setHover({
                          type: "chip",
                          name: projectName,
                          x: e.clientX - r.left,
                          y: e.clientY - r.top,
                        });
                      }}
                      onMouseLeave={() => setHover(null)}
                      title={projectName}
                    >
                      <span
                        className="pointer-events-none absolute inset-0 rounded-full"
                        style={{ background: "#6a7cff" }}
                      />
                      <span
                        className="relative text-white"
                        style={{ opacity: textOpacity }}
                      >
                        {n.label}
                      </span>
                    </button>
                  );
                }

                // BIG
                if (n.kind === "big") {
                  const p = byName.get(n.id);
                  const faded = isNotActive(n.id);

                  return (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => pickFromGraph(n.id)}
                      onMouseEnter={(e) => {
                        if (!p) return;
                        const r = innerRef.current?.getBoundingClientRect();
                        if (!r) return;
                        setHover({
                          type: "node",
                          name: n.id,
                          x: e.clientX - r.left,
                          y: e.clientY - r.top,
                        });
                      }}
                      onMouseLeave={() => setHover(null)}
                      className={[
                        "absolute",
                        "rounded-full",
                        "border border-[#7f93ff]/35",
                        "shadow-[0_14px_30px_rgba(80,110,255,0.18)]",
                        "grid place-items-center",
                        "text-center",
                        "px-5",
                        "focus:outline-none",
                        "overflow-hidden",
                        selected === n.id ? "ring-2 ring-[#6a7cff]/55" : "",
                      ].join(" ")}
                      style={{
                        left: `${n.x}%`,
                        top: `${n.y}%`,
                        transform: `translate(-50%, -50%) scale(${faded ? 0.5 : 1})`,
                        opacity: faded ? 0.5 : 1,
                        width: "clamp(78px, 9vw, 118px)",
                        height: "clamp(78px, 9vw, 118px)",
                        background: "#fff",
                        transition: "transform 220ms ease, opacity 220ms ease",
                      }}
                    >
                      <span
                        className="pointer-events-none absolute inset-0 rounded-full"
                        style={{
                          background:
                            "radial-gradient(circle at 35% 30%, rgba(120,160,255,0.22) 0%, rgba(255,255,255,0) 60%)",
                        }}
                      />
                      <span className="relative text-[12px] sm:text-[13px] font-semibold text-[#2a2a2a] leading-[1.05] whitespace-pre-line">
                        {n.label}
                      </span>
                    </button>
                  );
                }

                // SMALL
                if (n.kind === "small") {
                  const st = smallState(n.id);
                  const p = byName.get(n.id);

                  const faded = isNotActive(n.id);
                  const fadeOpacity = faded ? 0.9 : 1;
                  const fadeScale = faded ? 0.5 : 1;

                  return (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => pickFromGraph(n.id)}
                      onMouseEnter={(e) => {
                        if (!p) return;
                        const r = innerRef.current?.getBoundingClientRect();
                        if (!r) return;
                        setHover({
                          type: "node",
                          name: n.id,
                          x: e.clientX - r.left,
                          y: e.clientY - r.top,
                        });
                      }}
                      onMouseLeave={() => setHover(null)}
                      className={[
                        "absolute",
                        "rounded-full",
                        "border border-[#7f93ff]/30",
                        "shadow-[0_14px_30px_rgba(80,110,255,0.14)]",
                        "grid place-items-center",
                        "px-4",
                        "focus:outline-none",
                        "overflow-hidden",
                        selected === n.id ? "ring-2 ring-[#6a7cff]/45" : "",
                      ].join(" ")}
                      style={{
                        left: `${n.x}%`,
                        top: `${n.y}%`,
                        transform: `translate(-50%, -50%) scale(${st.scale * fadeScale})`,
                        opacity: fadeOpacity,
                        width: "clamp(64px, 7.5vw, 96px)",
                        height: "clamp(64px, 7.5vw, 96px)",
                        background: "#ffffffff",
                        transition: "transform 220ms ease, opacity 220ms ease",
                      }}
                    >
                      <span
                        className="relative text-[12px] font-semibold text-[#2a2a2a] leading-[1.05] text-center whitespace-pre-line"
                        style={{ opacity: st.opacity * (faded ? 0.85 : 1) }}
                      >
                        {n.label}
                      </span>
                    </button>
                  );
                }

                return null;
              })}
            </div>

            {showTooltip && tooltipData && (
              <div
                ref={tooltipRef}
                className="pointer-events-none absolute z-[80]"
                style={{
                  left: clamp(
                    hover.x + 14,
                    10,
                    (innerBox.w || 0) -
                    Math.min(340, Math.max(0, (innerBox.w || 0) - 20)),
                  ),
                  top: clamp(hover.y + 14, 10, (innerBox.h || 0) - 180),
                }}
              >
                <div className="w-[320px] max-w-[86vw] sm:max-w-[78vw] rounded-2xl border border-black/10 bg-white/85 backdrop-blur-md shadow-[0_18px_45px_rgba(0,0,0,0.12)] p-4">
                  <div className="text-[13px] font-semibold text-black">
                    {tooltipData.project_name}
                  </div>

                  {hover?.type === "chip" && (
                    <div className="mt-3">
                      <div className="text-[11px] font-semibold text-black/55">
                        People
                      </div>

                      <div className="mt-1 flex flex-wrap gap-2">
                        <ul className="mt-1 space-y-1">
                          {(tooltipData.people_involved || []).map((person, idx) => {
                            // ✅ priority source (agar aapke API me hai)
                            // 1) person object ho to direct
                            const name =
                              typeof person === "object"
                                ? (person?.name || person?.employee_name || person?.employee || "").toString()
                                : String(person || "");

                            const pr =
                              typeof person === "object"
                                ? (person?.employee_priority ?? person?.priority ?? null)
                                : null;

                            if (!name.trim()) return null;

                            return (
                              <li
                                key={`${name}-${idx}`}
                                className="flex items-start justify-between gap-3"
                              >
                                <span className="text-[12px] text-black/75">
                                  • {name}
                                </span>

                                {pr !== null && pr !== undefined && pr !== "" && (
                                  <span className="shrink-0 text-[11px] px-2 py-0.5 rounded-full bg-black/[0.04] text-black/70 border border-black/5">
                                    {pr}
                                  </span>
                                )}
                              </li>
                            );
                          })}

                          {(!tooltipData.people_involved || tooltipData.people_involved.length === 0) && (
                            <li className="text-[12px] text-black/45">No people</li>
                          )}
                        </ul>

                        {(!tooltipData.people_involved ||
                          tooltipData.people_involved.length === 0) && (
                            <span className="text-[12px] text-black/45">
                              No people
                            </span>
                          )}
                      </div>
                    </div>
                  )}

                  {hover?.type === "node" && (
                    <div className="mt-3">
                      <div className="flex items-center justify-between gap-3">
                        <div className="text-[11px] font-semibold text-black/55">Tasks</div>

                        <div className="flex items-center gap-2">
                          <div className="text-[11px] font-semibold text-black/55">
                            Employee Priority
                          </div>
                          <span className="text-[11px] px-2 py-0.5 rounded-full bg-black/[0.04] text-black/70 border border-black/5">
                            {tooltipData?.employee_priority ?? "—"}
                          </span>
                        </div>
                      </div>

                      <ul className="mt-2 space-y-1">
                        {(tooltipData?.tasks || tooltipData?.task_description || []).map((t, idx) => {
                          const desc =
                            typeof t === "string"
                              ? t
                              : String(t?.task_description || t?.description || "").trim();

                          const pr =
                            typeof t === "object" && t !== null
                              ? (t?.employee_priority ?? t?.priority)
                              : null;

                          if (!desc) return null;

                          return (
                            <li key={`${desc}-${idx}`} className="flex items-start justify-between gap-3">
                              <span className="text-[12px] text-black/75">
                                • {desc}
                              </span>

                              {pr !== null && pr !== undefined && (
                                <span className="shrink-0 text-[11px] px-2 py-0.5 rounded-full bg-black/[0.04] text-black/70 border border-black/5">
                                  {pr}
                                </span>
                              )}
                            </li>
                          );
                        })}

                        {(!tooltipData?.tasks?.length &&
                          !tooltipData?.task_description?.length) && (
                            <li className="text-[12px] text-black/45">No tasks</li>
                          )}
                      </ul>
                    </div>
                  )}

                </div>
              </div>
            )}
          </div>

          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.0)_0%,rgba(255,255,255,0.12)_70%,rgba(255,255,255,0.22)_100%)]" />
        </div>
      </div>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          width: 0px;
          height: 0px;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
      {/* ✅ Bottom Toast */}
      <div
        className={[
          "fixed left-1/2 bottom-5 z-[9999] -translate-x-1/2",
          "transition-all duration-300",
          toast.show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none",
        ].join(" ")}
      >
        <div
          className={[
            "min-w-[280px] max-w-[92vw] sm:min-w-[360px]",
            "rounded-2xl border border-black/10",
            "px-4 py-3 shadow-[0_18px_45px_rgba(0,0,0,0.16)]",
            "backdrop-blur-md",
            toast.type === "error"
              ? "bg-red-50/90 text-red-900"
              : toast.type === "success"
                ? "bg-emerald-50/90 text-emerald-900"
                : "bg-white/85 text-black",
          ].join(" ")}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="text-[13px] font-semibold leading-[1.25]">
              {toast.text}
            </div>
            <button
              type="button"
              onClick={() => setToast((v) => ({ ...v, show: false }))}
              className="shrink-0 rounded-md p-1 text-black/45 hover:text-black/70 hover:bg-black/[0.04]"
              aria-label="Close"
              title="Close"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      </div>

    </section>
  );
}
