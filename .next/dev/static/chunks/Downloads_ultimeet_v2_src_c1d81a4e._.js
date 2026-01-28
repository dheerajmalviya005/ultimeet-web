(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/Downloads/ultimeet.v2/src/data/jsondata.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// ✅ /src/data/projectsData.js
__turbopack_context__.s([
    "PROJECTS_DATA",
    ()=>PROJECTS_DATA
]);
const PROJECTS_DATA = {
    Projects: [
        {
            project_name: "Ultimeet",
            project_tasks: [
                "Sync app",
                "Design page",
                "Deploy web"
            ],
            people_involved: [
                "Dheeraj Malviya",
                "Mitesh",
                "Satyam"
            ]
        },
        {
            project_name: "VidyaAI",
            project_tasks: [
                "UI redesign",
                "API integration",
                "Performance optimization"
            ],
            people_involved: [
                "Dheeraj Malviya",
                "Aman"
            ]
        },
        {
            project_name: "PayFlow Gateway System",
            project_tasks: [
                "Cashfree integration",
                "Payment status page",
                "Invoice email flow"
            ],
            people_involved: [
                "Mitesh",
                "Satyam"
            ]
        },
        {
            project_name: "Enterprise Sales ",
            project_tasks: [
                "Lead management",
                "Role-based access",
                "Branch dashboard"
            ],
            people_involved: [
                "Dheeraj Malviya",
                "Mitesh"
            ]
        },
        {
            project_name: "BulkLead Importer",
            project_tasks: [
                "CSV upload",
                "Column mapping",
                "Validation & save to DB"
            ],
            people_involved: [
                "Dheeraj Malviya",
                "Satyam"
            ]
        },
        {
            project_name: "Business Intelligence Dashboard",
            project_tasks: [
                "Admin dashboard API",
                "Tables UI",
                "Branch filtering"
            ],
            people_involved: [
                "Dheeraj Malviya",
                "Aman"
            ]
        },
        {
            project_name: "MarketWatch Web Platform",
            project_tasks: [
                "Top marquee",
                "Charts module",
                "Performance optimization"
            ],
            people_involved: [
                "Dheeraj Malviya"
            ]
        },
        {
            project_name: "SmartNews AI Engine",
            project_tasks: [
                "Scrape news",
                "Summarize",
                "Tag categories"
            ],
            people_involved: [
                "Dheeraj Malviya",
                "Satyam"
            ]
        },
        {
            project_name: "HomeNest Property Portal",
            project_tasks: [
                "Property filters",
                "Chat module",
                "Image/video uploads"
            ],
            people_involved: [
                "Dheeraj Malviya",
                "Mitesh"
            ]
        },
        {
            project_name: "SecureKYC Verification System",
            project_tasks: [
                "Mobile/email step",
                "OTP verify",
                "Secure submission UI"
            ],
            people_involved: [
                "Dheeraj Malviya",
                "Aman"
            ]
        },
        {
            project_name: "NotifyX Communication Service",
            project_tasks: [
                "WhatsApp alerts",
                "Email alerts",
                "Push notifications"
            ],
            people_involved: [
                "Satyam"
            ]
        },
        {
            project_name: "AutoDeploy CI/CD Manager",
            project_tasks: [
                "Docker build",
                "Deploy on server",
                "Auto restart services"
            ],
            people_involved: [
                "Dheeraj Malviya"
            ]
        }
    ]
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>IntelligenceGraphHero
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/styled-jsx/style.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/icons/search.js [app-client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-client] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$src$2f$data$2f$jsondata$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/src/data/jsondata.jsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
function clamp(n, a, b) {
    return Math.max(a, Math.min(b, n));
}
function lerp(a, b, t) {
    return a + (b - a) * t;
}
function mulberry32(seed) {
    let t = seed >>> 0;
    return function() {
        t += 0x6d2b79f5;
        let r = Math.imul(t ^ t >>> 15, 1 | t);
        r ^= r + Math.imul(r ^ r >>> 7, 61 | r);
        return ((r ^ r >>> 14) >>> 0) / 4294967296;
    };
}
function catmullRomToBezier(points) {
    if (!points || points.length < 2) return "";
    const p = points;
    let d = `M ${p[0].x} ${p[0].y}`;
    for(let i = 0; i < p.length - 1; i++){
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
    for(let i = 0; i < ptsCount; i++){
        const t = i / (ptsCount - 1);
        const bx = lerp(sx, ex, t);
        const by = lerp(sy, ey, t);
        const taper = Math.pow(1 - Math.abs(0.5 - t) * 2, 0.65);
        const wave = Math.sin(t * Math.PI * freq + phase) * ampBase * taper;
        const j = (rand() - 0.5) * 2 * jitter * taper;
        const off = wave + j;
        points.push({
            x: bx + px * off,
            y: by + py * off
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
function IntelligenceGraphHero(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(159);
    if ($[0] !== "79a070079de0272d7aa953a6eae0b249cc5f6f3cca0576057b071c143601bcce") {
        for(let $i = 0; $i < 159; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "79a070079de0272d7aa953a6eae0b249cc5f6f3cca0576057b071c143601bcce";
    }
    const { title: t1, subtitle: t2 } = t0;
    const title = t1 === undefined ? "The Intelligence Graph" : t1;
    const subtitle = t2 === undefined ? "Turning fragmented communication into a coherent, actionable map." : t2;
    let t3;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = (__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$src$2f$data$2f$jsondata$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PROJECTS_DATA"]?.Projects || []).map(_IntelligenceGraphHeroAnonymous).filter(_IntelligenceGraphHeroAnonymous2);
        $[1] = t3;
    } else {
        t3 = $[1];
    }
    const projects = t3;
    let t4;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = projects.map(_IntelligenceGraphHeroProjectsMap);
        $[2] = t4;
    } else {
        t4 = $[2];
    }
    const items = t4;
    let t5;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = new Set(items.slice(4));
        $[3] = t5;
    } else {
        t5 = $[3];
    }
    const ALWAYS_SMALL = t5;
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [q, setQ] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [selected, setSelected] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [smallFocus, setSmallFocus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const wrapRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const inputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const innerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    let t6;
    if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = {
            w: 0,
            h: 0
        };
        $[4] = t6;
    } else {
        t6 = $[4];
    }
    const [innerBox, setInnerBox] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t6);
    const [graphH, setGraphH] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(560);
    const [hover, setHover] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const tooltipRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    let t7;
    if ($[5] !== q) {
        bb0: {
            const s = q.trim().toLowerCase();
            if (!s) {
                t7 = items;
                break bb0;
            }
            t7 = items.filter({
                "IntelligenceGraphHero[items.filter()]": (x)=>x.toLowerCase().includes(s)
            }["IntelligenceGraphHero[items.filter()]"]);
        }
        $[5] = q;
        $[6] = t7;
    } else {
        t7 = $[6];
    }
    const filtered = t7;
    let t8;
    let t9;
    if ($[7] !== open) {
        t8 = ({
            "IntelligenceGraphHero[useEffect()]": ()=>{
                const onDown = {
                    "IntelligenceGraphHero[useEffect() > onDown]": (e)=>{
                        if (!open) {
                            return;
                        }
                        if (!wrapRef.current) {
                            return;
                        }
                        if (!wrapRef.current.contains(e.target)) {
                            setOpen(false);
                        }
                    }
                }["IntelligenceGraphHero[useEffect() > onDown]"];
                document.addEventListener("mousedown", onDown);
                return ()=>document.removeEventListener("mousedown", onDown);
            }
        })["IntelligenceGraphHero[useEffect()]"];
        t9 = [
            open
        ];
        $[7] = open;
        $[8] = t8;
        $[9] = t9;
    } else {
        t8 = $[8];
        t9 = $[9];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t8, t9);
    let t10;
    let t11;
    if ($[10] !== open) {
        t10 = ({
            "IntelligenceGraphHero[useEffect()]": ()=>{
                if (!open) {
                    return;
                }
                requestAnimationFrame({
                    "IntelligenceGraphHero[useEffect() > requestAnimationFrame()]": ()=>{
                        const el = inputRef.current;
                        if (!el) {
                            return;
                        }
                        el.focus();
                        const len = el.value.length;
                        el.setSelectionRange(len, len);
                    }
                }["IntelligenceGraphHero[useEffect() > requestAnimationFrame()]"]);
            }
        })["IntelligenceGraphHero[useEffect()]"];
        t11 = [
            open
        ];
        $[10] = open;
        $[11] = t10;
        $[12] = t11;
    } else {
        t10 = $[11];
        t11 = $[12];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t10, t11);
    let t12;
    let t13;
    if ($[13] === Symbol.for("react.memo_cache_sentinel")) {
        t12 = ({
            "IntelligenceGraphHero[useEffect()]": ()=>{
                const el_0 = innerRef.current;
                if (!el_0) {
                    return;
                }
                const ro = new ResizeObserver(()=>{
                    const r = el_0.getBoundingClientRect();
                    setInnerBox({
                        w: Math.round(r.width),
                        h: Math.round(r.height)
                    });
                });
                ro.observe(el_0);
                const r_0 = el_0.getBoundingClientRect();
                setInnerBox({
                    w: Math.round(r_0.width),
                    h: Math.round(r_0.height)
                });
                return ()=>ro.disconnect();
            }
        })["IntelligenceGraphHero[useEffect()]"];
        t13 = [];
        $[13] = t12;
        $[14] = t13;
    } else {
        t12 = $[13];
        t13 = $[14];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t12, t13);
    let t14;
    let t15;
    if ($[15] !== innerBox.w) {
        t14 = ({
            "IntelligenceGraphHero[useEffect()]": ()=>{
                const w = innerBox.w || 0;
                if (!w) {
                    return;
                }
                const isMobile = w < 520;
                const baseByWidth = Math.round(w * (isMobile ? 0.58 : 0.46));
                const extraByCount = Math.min(isMobile ? 220 : 260, items.length * (isMobile ? 6 : 8));
                const minH = isMobile ? 480 : 520;
                const pad = isMobile ? 170 : 220;
                setGraphH(Math.max(minH, baseByWidth + pad + extraByCount));
            }
        })["IntelligenceGraphHero[useEffect()]"];
        t15 = [
            innerBox.w,
            items.length
        ];
        $[15] = innerBox.w;
        $[16] = t14;
        $[17] = t15;
    } else {
        t14 = $[16];
        t15 = $[17];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t14, t15);
    let t16;
    if ($[18] === Symbol.for("react.memo_cache_sentinel")) {
        t16 = ({
            "IntelligenceGraphHero[pick]": (name)=>{
                setSelected(name);
                setQ(name);
                setOpen(false);
                if (ALWAYS_SMALL.has(name)) {
                    setSmallFocus(name);
                } else {
                    setSmallFocus("");
                }
            }
        })["IntelligenceGraphHero[pick]"];
        $[18] = t16;
    } else {
        t16 = $[18];
    }
    const pick = t16;
    let t17;
    if ($[19] === Symbol.for("react.memo_cache_sentinel")) {
        t17 = ({
            "IntelligenceGraphHero[pickFromGraph]": (name_0)=>{
                setSelected(name_0);
                setQ(name_0);
                setOpen(false);
                if (ALWAYS_SMALL.has(name_0)) {
                    setSmallFocus({
                        "IntelligenceGraphHero[pickFromGraph > setSmallFocus()]": (v)=>v === name_0 ? "" : name_0
                    }["IntelligenceGraphHero[pickFromGraph > setSmallFocus()]"]);
                } else {
                    setSmallFocus("");
                }
            }
        })["IntelligenceGraphHero[pickFromGraph]"];
        $[19] = t17;
    } else {
        t17 = $[19];
    }
    const pickFromGraph = t17;
    let t18;
    if ($[20] === Symbol.for("react.memo_cache_sentinel")) {
        t18 = ({
            "IntelligenceGraphHero[clearSelection]": ()=>{
                setSelected("");
                setQ("");
                setOpen(false);
                setSmallFocus("");
                requestAnimationFrame({
                    "IntelligenceGraphHero[clearSelection > requestAnimationFrame()]": ()=>inputRef.current?.focus()
                }["IntelligenceGraphHero[clearSelection > requestAnimationFrame()]"]);
            }
        })["IntelligenceGraphHero[clearSelection]"];
        $[20] = t18;
    } else {
        t18 = $[20];
    }
    const clearSelection = t18;
    const showClear = Boolean(selected) || Boolean(smallFocus);
    let m;
    if ($[21] === Symbol.for("react.memo_cache_sentinel")) {
        m = new Map();
        for (const p_2 of projects){
            m.set(p_2.project_name, p_2);
        }
        $[21] = m;
    } else {
        m = $[21];
    }
    const byName = m;
    const activeProject = smallFocus || selected || "";
    let t19;
    if ($[22] !== activeProject) {
        t19 = ({
            "IntelligenceGraphHero[isNotActive]": (name_1)=>!!activeProject && name_1 !== activeProject
        })["IntelligenceGraphHero[isNotActive]"];
        $[22] = activeProject;
        $[23] = t19;
    } else {
        t19 = $[23];
    }
    const isNotActive = t19;
    let t20;
    if ($[24] !== activeProject) {
        t20 = ({
            "IntelligenceGraphHero[chipIsNotActive]": (projectName)=>!!activeProject && projectName !== activeProject
        })["IntelligenceGraphHero[chipIsNotActive]"];
        $[24] = activeProject;
        $[25] = t20;
    } else {
        t20 = $[25];
    }
    const chipIsNotActive = t20;
    let t21;
    if ($[26] === Symbol.for("react.memo_cache_sentinel")) {
        const bigNames = items.slice(0, 4);
        const rest = items.slice(4);
        const bigAngles = [
            225,
            315,
            45,
            135
        ];
        const all = [];
        bigNames.forEach({
            "IntelligenceGraphHero[bigNames.forEach()]": (name_2, i)=>{
                const a = (bigAngles[i] || -90) * (Math.PI / 180);
                all.push({
                    name: name_2,
                    angle: a,
                    kind: "big"
                });
            }
        }["IntelligenceGraphHero[bigNames.forEach()]"]);
        const topArc = {
            start: 210,
            end: 330
        };
        const bottomArc = {
            start: 30,
            end: 150
        };
        const topList = [];
        const bottomList = [];
        rest.forEach({
            "IntelligenceGraphHero[rest.forEach()]": (name_3, i_0)=>{
                if (i_0 % 2 === 0) {
                    topList.push(name_3);
                } else {
                    bottomList.push(name_3);
                }
            }
        }["IntelligenceGraphHero[rest.forEach()]"]);
        const pushArc = {
            "IntelligenceGraphHero[pushArc]": (names, arc)=>{
                const n = names.length || 1;
                const step = (arc.end - arc.start) / n;
                names.forEach({
                    "IntelligenceGraphHero[pushArc > names.forEach()]": (name_4, i_1)=>{
                        const deg = arc.start + step * (i_1 + 0.5);
                        const a_0 = deg * (Math.PI / 180);
                        all.push({
                            name: name_4,
                            angle: a_0,
                            kind: "small"
                        });
                    }
                }["IntelligenceGraphHero[pushArc > names.forEach()]"]);
            }
        }["IntelligenceGraphHero[pushArc]"];
        pushArc(topList, topArc);
        pushArc(bottomList, bottomArc);
        const bigR = {
            rx: 44,
            ry: 31
        };
        const smallR = {
            rx: 44,
            ry: 36
        };
        const chipR = {
            rx: 27,
            ry: 20
        };
        const nodes = [
            {
                id: "center",
                kind: "center",
                x: 50,
                y: 48
            }
        ];
        all.forEach({
            "IntelligenceGraphHero[all.forEach()]": (p_3, idx)=>{
                const R = p_3.kind === "big" ? bigR : smallR;
                const nx = 50 + Math.cos(p_3.angle) * R.rx;
                const ny = 48 + Math.sin(p_3.angle) * R.ry;
                const baseChx = 50 + Math.cos(p_3.angle) * chipR.rx;
                const baseChy = 48 + Math.sin(p_3.angle) * chipR.ry;
                const perp = p_3.angle + Math.PI / 2;
                const wobble = (idx % 2 === 0 ? 1 : -1) * (p_3.kind === "big" ? 1 : 1.6);
                const chx = baseChx + Math.cos(perp) * wobble;
                const chy = baseChy + Math.sin(perp) * wobble;
                nodes.push({
                    id: `chip:${p_3.name}`,
                    kind: "chip",
                    for: p_3.name,
                    x: clamp(chx, 4, 96),
                    y: clamp(chy, 6, 94),
                    label: makeAcronym(p_3.name)
                });
                nodes.push({
                    id: p_3.name,
                    kind: p_3.kind,
                    x: clamp(nx, 4, 96),
                    y: clamp(ny, 6, 94),
                    label: breakLabel(p_3.name)
                });
            }
        }["IntelligenceGraphHero[all.forEach()]"]);
        const sizeFor = _IntelligenceGraphHeroSizeFor;
        const mobilityFor = _IntelligenceGraphHeroMobilityFor;
        const movable = nodes.filter(_IntelligenceGraphHeroNodesFilter);
        for(let iter = 0; iter < 80; iter++){
            let moved = 0;
            for(let i_2 = 0; i_2 < movable.length; i_2++){
                for(let j = i_2 + 1; j < movable.length; j++){
                    const a_1 = movable[i_2];
                    const b = movable[j];
                    const isSameProjectPair = String(a_1.id).startsWith("chip:") && a_1.for === b.id || String(b.id).startsWith("chip:") && b.for === a_1.id;
                    const dx = b.x - a_1.x;
                    const dy = (b.y - a_1.y) * 1.12;
                    const d = Math.sqrt(dx * dx + dy * dy) || 0.0001;
                    const minDist = sizeFor(a_1.kind) + sizeFor(b.kind) + (isSameProjectPair ? 1.2 : 2);
                    if (d < minDist) {
                        const push = (minDist - d) * 0.12;
                        const nx_0 = dx / d;
                        const ny_0 = dy / d;
                        const ma = mobilityFor(a_1.kind);
                        const mb = mobilityFor(b.kind);
                        a_1.x = clamp(a_1.x - nx_0 * push * ma, 3, 97);
                        a_1.y = clamp(a_1.y - ny_0 / 1.12 * push * ma, 5, 95);
                        b.x = clamp(b.x + nx_0 * push * mb, 3, 97);
                        b.y = clamp(b.y + ny_0 / 1.12 * push * mb, 5, 95);
                        moved++;
                    }
                }
            }
            if (!moved) {
                break;
            }
        }
        const edges = [];
        all.forEach({
            "IntelligenceGraphHero[all.forEach()]": (p_4)=>{
                edges.push({
                    from: "center",
                    to: `chip:${p_4.name}`,
                    type: "solid"
                });
                edges.push({
                    from: `chip:${p_4.name}`,
                    to: p_4.name,
                    type: p_4.kind === "big" ? "solid" : "faint"
                });
            }
        }["IntelligenceGraphHero[all.forEach()]"]);
        t21 = {
            nodes,
            edges
        };
        $[26] = t21;
    } else {
        t21 = $[26];
    }
    const layout = t21;
    const nodes_0 = layout.nodes;
    const edges_0 = layout.edges;
    let map;
    if ($[27] !== innerBox.h || $[28] !== innerBox.w) {
        map = new Map();
        for (const n_1 of nodes_0){
            map.set(n_1.id, {
                ...n_1,
                px: n_1.x / 100 * innerBox.w,
                py: n_1.y / 100 * innerBox.h
            });
        }
        $[27] = innerBox.h;
        $[28] = innerBox.w;
        $[29] = map;
    } else {
        map = $[29];
    }
    const nodePx = map;
    let t22;
    if ($[30] !== smallFocus) {
        t22 = ({
            "IntelligenceGraphHero[smallState]": (name_5)=>{
                if (!ALWAYS_SMALL.has(name_5)) {
                    return {
                        scale: 1,
                        opacity: 1
                    };
                }
                if (!smallFocus) {
                    return {
                        scale: 1,
                        opacity: 1
                    };
                }
                if (smallFocus === name_5) {
                    return {
                        scale: 1.12,
                        opacity: 1
                    };
                }
                return {
                    scale: 0.95,
                    opacity: 0.55
                };
            }
        })["IntelligenceGraphHero[smallState]"];
        $[30] = smallFocus;
        $[31] = t22;
    } else {
        t22 = $[31];
    }
    const smallState = t22;
    let t23;
    if ($[32] !== hover) {
        t23 = ({
            "IntelligenceGraphHero[onMoveInInner]": (e_0)=>{
                if (!innerRef.current) {
                    return;
                }
                if (!hover) {
                    return;
                }
                const r_1 = innerRef.current.getBoundingClientRect();
                const x_0 = e_0.clientX - r_1.left;
                const y = e_0.clientY - r_1.top;
                setHover({
                    "IntelligenceGraphHero[onMoveInInner > setHover()]": (h)=>h ? {
                            ...h,
                            x: x_0,
                            y
                        } : h
                }["IntelligenceGraphHero[onMoveInInner > setHover()]"]);
            }
        })["IntelligenceGraphHero[onMoveInInner]"];
        $[32] = hover;
        $[33] = t23;
    } else {
        t23 = $[33];
    }
    const onMoveInInner = t23;
    let t24;
    if ($[34] !== hover) {
        t24 = hover && hover.name && byName.get(hover.name);
        $[34] = hover;
        $[35] = t24;
    } else {
        t24 = $[35];
    }
    const showTooltip = t24;
    let t25;
    let t26;
    let t27;
    let t28;
    let t29;
    let t30;
    let t31;
    let t32;
    let t33;
    let t34;
    let t35;
    let t36;
    let t37;
    let t38;
    let t39;
    let t40;
    if ($[36] !== activeProject || $[37] !== chipIsNotActive || $[38] !== filtered || $[39] !== graphH || $[40] !== hover || $[41] !== innerBox.h || $[42] !== innerBox.w || $[43] !== isNotActive || $[44] !== nodePx || $[45] !== onMoveInInner || $[46] !== open || $[47] !== q || $[48] !== selected || $[49] !== showClear || $[50] !== showTooltip || $[51] !== smallFocus || $[52] !== smallState || $[53] !== subtitle || $[54] !== title) {
        const tooltipData = showTooltip ? byName.get(hover.name) : null;
        const getProjectForEdge = _IntelligenceGraphHeroGetProjectForEdge;
        t40 = "w-full";
        t37 = "w-full overflow-hidden bg-white";
        let t41;
        if ($[71] === Symbol.for("react.memo_cache_sentinel")) {
            t41 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pointer-events-none absolute inset-0",
                style: {
                    background: "linear-gradient(116.63deg, #F3F6FF 0.28%, #F3EDF7 50.14%, #FDF3F9 100%)"
                }
            }, void 0, false, {
                fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                lineNumber: 646,
                columnNumber: 13
            }, this);
            $[71] = t41;
        } else {
            t41 = $[71];
        }
        let t42;
        if ($[72] !== title) {
            t42 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                className: "text-[24px] sm:text-[28px] leading-[1.15] font-semibold text-black",
                children: title
            }, void 0, false, {
                fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                lineNumber: 655,
                columnNumber: 13
            }, this);
            $[72] = title;
            $[73] = t42;
        } else {
            t42 = $[73];
        }
        let t43;
        if ($[74] !== subtitle) {
            t43 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mt-1 text-[12px] sm:text-[13px] text-black/60",
                children: subtitle
            }, void 0, false, {
                fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                lineNumber: 663,
                columnNumber: 13
            }, this);
            $[74] = subtitle;
            $[75] = t43;
        } else {
            t43 = $[75];
        }
        let t44;
        if ($[76] !== t42 || $[77] !== t43) {
            t44 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-w-0",
                children: [
                    t42,
                    t43
                ]
            }, void 0, true, {
                fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                lineNumber: 671,
                columnNumber: 13
            }, this);
            $[76] = t42;
            $[77] = t43;
            $[78] = t44;
        } else {
            t44 = $[78];
        }
        let t45;
        if ($[79] === Symbol.for("react.memo_cache_sentinel")) {
            t45 = [
                "w-full sm:w-[280px] h-11",
                "rounded-xl bg-white",
                "border border-black/10",
                "px-3",
                "flex items-center justify-between gap-2",
                "shadow-[0_12px_30px_rgba(0,0,0,0.08)]"
            ];
            $[79] = t45;
        } else {
            t45 = $[79];
        }
        const t46 = t45.join(" ");
        let t47;
        if ($[80] === Symbol.for("react.memo_cache_sentinel")) {
            t47 = ({
                "IntelligenceGraphHero[<div>.onClick]": ()=>setOpen(true)
            })["IntelligenceGraphHero[<div>.onClick]"];
            $[80] = t47;
        } else {
            t47 = $[80];
        }
        let t48;
        if ($[81] === Symbol.for("react.memo_cache_sentinel")) {
            t48 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                size: 16,
                className: "text-black/35 shrink-0"
            }, void 0, false, {
                fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                lineNumber: 697,
                columnNumber: 13
            }, this);
            $[81] = t48;
        } else {
            t48 = $[81];
        }
        let t49;
        if ($[82] !== open || $[83] !== selected || $[84] !== smallFocus) {
            t49 = ({
                "IntelligenceGraphHero[<input>.onChange]": (e_2)=>{
                    const val = e_2.target.value;
                    setQ(val);
                    if (!open) {
                        setOpen(true);
                    }
                    if (selected && val !== selected) {
                        setSelected("");
                    }
                    if (smallFocus && val !== smallFocus) {
                        setSmallFocus("");
                    }
                }
            })["IntelligenceGraphHero[<input>.onChange]"];
            $[82] = open;
            $[83] = selected;
            $[84] = smallFocus;
            $[85] = t49;
        } else {
            t49 = $[85];
        }
        let t50;
        if ($[86] === Symbol.for("react.memo_cache_sentinel")) {
            t50 = [
                "w-full bg-transparent",
                "text-[13px] font-medium text-black/70",
                "outline-none",
                "placeholder:text-black/35"
            ];
            $[86] = t50;
        } else {
            t50 = $[86];
        }
        let t51;
        if ($[87] !== q || $[88] !== t49) {
            t51 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-2 min-w-0 flex-1",
                children: [
                    t48,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        ref: inputRef,
                        value: q,
                        onChange: t49,
                        placeholder: "Search project",
                        className: t50.join(" ")
                    }, void 0, false, {
                        fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                        lineNumber: 735,
                        columnNumber: 74
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                lineNumber: 735,
                columnNumber: 13
            }, this);
            $[87] = q;
            $[88] = t49;
            $[89] = t51;
        } else {
            t51 = $[89];
        }
        let t52;
        if ($[90] !== showClear) {
            t52 = showClear && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: {
                    "IntelligenceGraphHero[<button>.onClick]": (e_3)=>{
                        e_3.stopPropagation();
                        clearSelection();
                    }
                }["IntelligenceGraphHero[<button>.onClick]"],
                className: "w-7 h-7 rounded-md grid place-items-center text-black/35 hover:text-black/60 hover:bg-black/[0.04] transition",
                "aria-label": "Clear selection",
                title: "Clear",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                    size: 16
                }, void 0, false, {
                    fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                    lineNumber: 749,
                    columnNumber: 218
                }, this)
            }, void 0, false, {
                fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                lineNumber: 744,
                columnNumber: 26
            }, this);
            $[90] = showClear;
            $[91] = t52;
        } else {
            t52 = $[91];
        }
        let t53;
        if ($[92] === Symbol.for("react.memo_cache_sentinel")) {
            t53 = ({
                "IntelligenceGraphHero[<button>.onClick]": (e_4)=>{
                    e_4.stopPropagation();
                    setOpen(_IntelligenceGraphHeroButtonOnClickSetOpen);
                }
            })["IntelligenceGraphHero[<button>.onClick]"];
            $[92] = t53;
        } else {
            t53 = $[92];
        }
        const t54 = open ? "rotate-180" : "rotate-0";
        let t55;
        if ($[93] !== t54) {
            t55 = [
                "transition-transform",
                t54
            ];
            $[93] = t54;
            $[94] = t55;
        } else {
            t55 = $[94];
        }
        const t56 = t55.join(" ");
        let t57;
        if ($[95] !== t56) {
            t57 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: t53,
                className: "w-7 h-7 rounded-md grid place-items-center text-black/35 hover:bg-black/[0.04]",
                "aria-label": "Toggle dropdown",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                    size: 18,
                    className: t56
                }, void 0, false, {
                    fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                    lineNumber: 779,
                    columnNumber: 169
                }, this)
            }, void 0, false, {
                fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                lineNumber: 779,
                columnNumber: 13
            }, this);
            $[95] = t56;
            $[96] = t57;
        } else {
            t57 = $[96];
        }
        let t58;
        if ($[97] !== t52 || $[98] !== t57) {
            t58 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-1",
                children: [
                    t52,
                    t57
                ]
            }, void 0, true, {
                fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                lineNumber: 787,
                columnNumber: 13
            }, this);
            $[97] = t52;
            $[98] = t57;
            $[99] = t58;
        } else {
            t58 = $[99];
        }
        let t59;
        if ($[100] !== t51 || $[101] !== t58) {
            t59 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: t46,
                onClick: t47,
                children: [
                    t51,
                    t58
                ]
            }, void 0, true, {
                fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                lineNumber: 796,
                columnNumber: 13
            }, this);
            $[100] = t51;
            $[101] = t58;
            $[102] = t59;
        } else {
            t59 = $[102];
        }
        let t60;
        if ($[103] !== filtered || $[104] !== open || $[105] !== selected) {
            t60 = open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: [
                    "absolute right-0 mt-0 z-[50]",
                    "w-full sm:w-[280px]",
                    "rounded-xl bg-white",
                    "border border-black/10",
                    "shadow-[0_18px_45px_rgba(0,0,0,0.14)]",
                    "overflow-hidden"
                ].join(" "),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-h-[260px] overflow-auto no-scrollbar",
                    children: [
                        filtered.map({
                            "IntelligenceGraphHero[filtered.map()]": (x_1)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: {
                                        "IntelligenceGraphHero[filtered.map() > <button>.onClick]": ()=>pick(x_1)
                                    }["IntelligenceGraphHero[filtered.map() > <button>.onClick]"],
                                    className: [
                                        "w-full text-left",
                                        "px-4 py-3",
                                        "text-[13px] text-black/70",
                                        "bg-white",
                                        "hover:bg-black/[0.03]",
                                        "border-b border-black/5 last:border-b-0",
                                        x_1 === selected ? "font-semibold" : ""
                                    ].join(" "),
                                    children: x_1
                                }, x_1, false, {
                                    fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                    lineNumber: 806,
                                    columnNumber: 61
                                }, this)
                        }["IntelligenceGraphHero[filtered.map()]"]),
                        !filtered.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "px-4 py-6 text-[13px] text-black/50",
                            children: "No results"
                        }, void 0, false, {
                            fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                            lineNumber: 809,
                            columnNumber: 76
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                    lineNumber: 805,
                    columnNumber: 213
                }, this)
            }, void 0, false, {
                fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                lineNumber: 805,
                columnNumber: 21
            }, this);
            $[103] = filtered;
            $[104] = open;
            $[105] = selected;
            $[106] = t60;
        } else {
            t60 = $[106];
        }
        let t61;
        if ($[107] !== t59 || $[108] !== t60) {
            t61 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: wrapRef,
                className: "relative w-full sm:w-auto",
                children: [
                    t59,
                    t60
                ]
            }, void 0, true, {
                fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                lineNumber: 819,
                columnNumber: 13
            }, this);
            $[107] = t59;
            $[108] = t60;
            $[109] = t61;
        } else {
            t61 = $[109];
        }
        if ($[110] !== t44 || $[111] !== t61) {
            t38 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative px-4 sm:px-6 pt-5 sm:pt-6 pb-5",
                children: [
                    t41,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 sm:gap-6",
                        children: [
                            t44,
                            t61
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                        lineNumber: 827,
                        columnNumber: 75
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                lineNumber: 827,
                columnNumber: 13
            }, this);
            $[110] = t44;
            $[111] = t61;
            $[112] = t38;
        } else {
            t38 = $[112];
        }
        if ($[113] === Symbol.for("react.memo_cache_sentinel")) {
            t39 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "h-px w-full bg-black/10"
            }, void 0, false, {
                fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                lineNumber: 835,
                columnNumber: 13
            }, this);
            $[113] = t39;
        } else {
            t39 = $[113];
        }
        t34 = "relative w-full rounded-2xl bg-white overflow-hidden";
        if ($[114] !== graphH) {
            t35 = {
                height: graphH
            };
            $[114] = graphH;
            $[115] = t35;
        } else {
            t35 = $[115];
        }
        if ($[116] === Symbol.for("react.memo_cache_sentinel")) {
            t36 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pointer-events-none absolute inset-0",
                style: {
                    background: "linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(246,247,255,1) 70%, rgba(245,238,255,1) 100%)"
                }
            }, void 0, false, {
                fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                lineNumber: 851,
                columnNumber: 13
            }, this);
            $[116] = t36;
        } else {
            t36 = $[116];
        }
        t25 = innerRef;
        t26 = "absolute inset-4 sm:inset-10";
        t27 = onMoveInInner;
        if ($[117] === Symbol.for("react.memo_cache_sentinel")) {
            t28 = ({
                "IntelligenceGraphHero[<div>.onMouseLeave]": ()=>setHover(null)
            })["IntelligenceGraphHero[<div>.onMouseLeave]"];
            $[117] = t28;
        } else {
            t28 = $[117];
        }
        if ($[118] === Symbol.for("react.memo_cache_sentinel")) {
            t29 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pointer-events-none absolute inset-0",
                children: Array.from({
                    length: 18
                }).map(_IntelligenceGraphHeroAnonymous3)
            }, void 0, false, {
                fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                lineNumber: 870,
                columnNumber: 13
            }, this);
            $[118] = t29;
        } else {
            t29 = $[118];
        }
        let t62;
        if ($[119] !== activeProject || $[120] !== innerBox.h || $[121] !== innerBox.w || $[122] !== nodePx) {
            t62 = innerBox.w > 0 && innerBox.h > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: innerBox.w,
                height: innerBox.h,
                viewBox: `0 0 ${innerBox.w} ${innerBox.h}`,
                className: "absolute inset-0",
                style: {
                    overflow: "visible"
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("filter", {
                                id: "pulseGlow",
                                x: "-80%",
                                y: "-80%",
                                width: "260%",
                                height: "260%",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("feGaussianBlur", {
                                        stdDeviation: "6",
                                        result: "blur"
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                        lineNumber: 881,
                                        columnNumber: 84
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("feColorMatrix", {
                                        in: "blur",
                                        type: "matrix",
                                        values: "\n                        1 0 0 0 0\n                        0 1 0 0 0\n                        0 0 1 0 0\n                        0 0 0 0.55 0",
                                        result: "glow"
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                        lineNumber: 881,
                                        columnNumber: 133
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("feMerge", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("feMergeNode", {
                                                in: "glow"
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                lineNumber: 881,
                                                columnNumber: 352
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("feMergeNode", {
                                                in: "SourceGraphic"
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                lineNumber: 881,
                                                columnNumber: 377
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                        lineNumber: 881,
                                        columnNumber: 343
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                lineNumber: 881,
                                columnNumber: 16
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("filter", {
                                id: "softGlow",
                                x: "-50%",
                                y: "-50%",
                                width: "200%",
                                height: "200%",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("feGaussianBlur", {
                                    stdDeviation: "3.5"
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                    lineNumber: 881,
                                    columnNumber: 497
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                lineNumber: 881,
                                columnNumber: 430
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                        lineNumber: 881,
                        columnNumber: 10
                    }, this),
                    edges_0.map({
                        "IntelligenceGraphHero[edges_0.map()]": (e_5, idx_0)=>{
                            const A = nodePx.get(e_5.from);
                            const B = nodePx.get(e_5.to);
                            if (!A || !B) {
                                return null;
                            }
                            const projectName_0 = getProjectForEdge(e_5);
                            const fadeEdge = activeProject && projectName_0 !== activeProject;
                            const opacity = fadeEdge ? 0.22 : 1;
                            const x1 = A.px;
                            const y1 = A.py;
                            const x2 = B.px;
                            const y2 = B.py;
                            const dx_0 = x2 - x1;
                            const dy_0 = y2 - y1;
                            const len_0 = Math.sqrt(dx_0 * dx_0 + dy_0 * dy_0) || 1;
                            const ux = dx_0 / len_0;
                            const uy = dy_0 / len_0;
                            const basePadStart = e_5.type === "solid" ? 14 : 1;
                            const basePadEnd = e_5.type === "solid" ? 14 : 1;
                            const brainGap = Math.round(Math.min(innerBox.w, innerBox.h) * 0.14) - 19;
                            const padStart = e_5.from === "center" ? Math.max(basePadStart, brainGap) : basePadStart;
                            const padEnd = basePadEnd;
                            const sx = x1 + ux * padStart;
                            const sy = y1 + uy * padStart;
                            const ex = x2 - ux * padEnd;
                            const ey = y2 - uy * padEnd;
                            const dPath = `M ${sx} ${sy} L ${ex} ${ey}`;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                style: {
                                    opacity,
                                    transition: "opacity 260ms ease"
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: dPath,
                                        fill: "none",
                                        strokeWidth: 10,
                                        strokeLinecap: "round",
                                        filter: "url(#softGlow)"
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                        lineNumber: 913,
                                        columnNumber: 16
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: dPath,
                                        fill: "none",
                                        stroke: "rgba(85,110,255,0.95)",
                                        strokeWidth: 1.8,
                                        strokeLinecap: "round",
                                        style: {
                                            filter: "drop-shadow(0 2px 10px rgba(120,110,255,0.18))"
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                        lineNumber: 913,
                                        columnNumber: 109
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: dPath,
                                        fill: "none",
                                        pathLength: "1000",
                                        stroke: "rgba(240,245,255,0.95)",
                                        strokeWidth: 1.2,
                                        strokeLinecap: "round",
                                        strokeDasharray: "30 930",
                                        filter: "url(#pulseGlow)",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("animate", {
                                            attributeName: "stroke-dashoffset",
                                            from: "0",
                                            to: "-1000",
                                            dur: "2.2s",
                                            repeatCount: "indefinite"
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                            lineNumber: 915,
                                            columnNumber: 188
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                        lineNumber: 915,
                                        columnNumber: 20
                                    }, this)
                                ]
                            }, idx_0, true, {
                                fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                lineNumber: 910,
                                columnNumber: 20
                            }, this);
                        }
                    }["IntelligenceGraphHero[edges_0.map()]"])
                ]
            }, void 0, true, {
                fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                lineNumber: 879,
                columnNumber: 49
            }, this);
            $[119] = activeProject;
            $[120] = innerBox.h;
            $[121] = innerBox.w;
            $[122] = nodePx;
            $[123] = t62;
        } else {
            t62 = $[123];
        }
        if ($[124] !== t62) {
            t30 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 z-10 pointer-events-none",
                children: t62
            }, void 0, false, {
                fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                lineNumber: 927,
                columnNumber: 13
            }, this);
            $[124] = t62;
            $[125] = t30;
        } else {
            t30 = $[125];
        }
        if ($[126] === Symbol.for("react.memo_cache_sentinel")) {
            t31 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 z-20 flex items-center justify-center pointer-events-none",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative z-20 w-[140px] sm:w-[190px] lg:w-[240px] aspect-[1/1]",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        src: "/images/brain.png",
                        alt: "Mind Graph",
                        fill: true,
                        className: "object-contain select-none",
                        priority: true,
                        draggable: false
                    }, void 0, false, {
                        fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                        lineNumber: 934,
                        columnNumber: 185
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                    lineNumber: 934,
                    columnNumber: 105
                }, this)
            }, void 0, false, {
                fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                lineNumber: 934,
                columnNumber: 13
            }, this);
            $[126] = t31;
        } else {
            t31 = $[126];
        }
        let t63;
        if ($[127] !== chipIsNotActive || $[128] !== isNotActive || $[129] !== selected || $[130] !== smallState) {
            t63 = nodes_0.map({
                "IntelligenceGraphHero[nodes_0.map()]": (n_2)=>{
                    if (n_2.kind === "center") {
                        return null;
                    }
                    if (n_2.kind === "chip") {
                        const projectName_1 = n_2.for;
                        const p_5 = byName.get(projectName_1);
                        const isFaded = chipIsNotActive(projectName_1);
                        const textOpacity = isFaded ? 0.75 : 1;
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: [
                                "absolute",
                                "rounded-full",
                                "shadow-[0_10px_22px_rgba(80,110,255,0.25)]",
                                "grid place-items-center",
                                "font-semibold",
                                "select-none",
                                "cursor-pointer",
                                "overflow-hidden",
                                "focus:outline-none"
                            ].join(" "),
                            style: {
                                left: `${n_2.x}%`,
                                top: `${n_2.y}%`,
                                transform: `translate(-50%, -50%) scale(${isFaded ? 0.92 : 1})`,
                                opacity: isFaded ? 0.55 : 1,
                                width: "clamp(22px, 2.6vw, 34px)",
                                height: "clamp(22px, 2.6vw, 34px)",
                                fontSize: "clamp(9px, 1.1vw, 12px)",
                                transition: "transform 220ms ease, opacity 220ms ease"
                            },
                            onClick: {
                                "IntelligenceGraphHero[nodes_0.map() > <button>.onClick]": ()=>pickFromGraph(projectName_1)
                            }["IntelligenceGraphHero[nodes_0.map() > <button>.onClick]"],
                            onMouseEnter: {
                                "IntelligenceGraphHero[nodes_0.map() > <button>.onMouseEnter]": (e_6)=>{
                                    if (!p_5) {
                                        return;
                                    }
                                    const r_2 = innerRef.current?.getBoundingClientRect();
                                    if (!r_2) {
                                        return;
                                    }
                                    setHover({
                                        type: "chip",
                                        name: projectName_1,
                                        x: e_6.clientX - r_2.left,
                                        y: e_6.clientY - r_2.top
                                    });
                                }
                            }["IntelligenceGraphHero[nodes_0.map() > <button>.onMouseEnter]"],
                            onMouseLeave: {
                                "IntelligenceGraphHero[nodes_0.map() > <button>.onMouseLeave]": ()=>setHover(null)
                            }["IntelligenceGraphHero[nodes_0.map() > <button>.onMouseLeave]"],
                            title: projectName_1,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "pointer-events-none absolute inset-0 rounded-full",
                                    style: {
                                        background: "#6a7cff"
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                    lineNumber: 980,
                                    columnNumber: 102
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "relative text-white",
                                    style: {
                                        opacity: textOpacity
                                    },
                                    children: n_2.label
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                    lineNumber: 982,
                                    columnNumber: 20
                                }, this)
                            ]
                        }, n_2.id, true, {
                            fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                            lineNumber: 951,
                            columnNumber: 20
                        }, this);
                    }
                    if (n_2.kind === "big") {
                        const p_6 = byName.get(n_2.id);
                        const faded = isNotActive(n_2.id);
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: {
                                "IntelligenceGraphHero[nodes_0.map() > <button>.onClick]": ()=>pickFromGraph(n_2.id)
                            }["IntelligenceGraphHero[nodes_0.map() > <button>.onClick]"],
                            onMouseEnter: {
                                "IntelligenceGraphHero[nodes_0.map() > <button>.onMouseEnter]": (e_7)=>{
                                    if (!p_6) {
                                        return;
                                    }
                                    const r_3 = innerRef.current?.getBoundingClientRect();
                                    if (!r_3) {
                                        return;
                                    }
                                    setHover({
                                        type: "node",
                                        name: n_2.id,
                                        x: e_7.clientX - r_3.left,
                                        y: e_7.clientY - r_3.top
                                    });
                                }
                            }["IntelligenceGraphHero[nodes_0.map() > <button>.onMouseEnter]"],
                            onMouseLeave: {
                                "IntelligenceGraphHero[nodes_0.map() > <button>.onMouseLeave]": ()=>setHover(null)
                            }["IntelligenceGraphHero[nodes_0.map() > <button>.onMouseLeave]"],
                            className: [
                                "absolute",
                                "rounded-full",
                                "border border-[#7f93ff]/35",
                                "shadow-[0_14px_30px_rgba(80,110,255,0.18)]",
                                "grid place-items-center",
                                "text-center",
                                "px-5",
                                "focus:outline-none",
                                "overflow-hidden",
                                selected === n_2.id ? "ring-2 ring-[#6a7cff]/55" : ""
                            ].join(" "),
                            style: {
                                left: `${n_2.x}%`,
                                top: `${n_2.y}%`,
                                transform: `translate(-50%, -50%) scale(${faded ? 0.5 : 1})`,
                                opacity: faded ? 0.5 : 1,
                                width: "clamp(78px, 9vw, 118px)",
                                height: "clamp(78px, 9vw, 118px)",
                                background: "#fff",
                                transition: "transform 220ms ease, opacity 220ms ease"
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "pointer-events-none absolute inset-0 rounded-full",
                                    style: {
                                        background: "radial-gradient(circle at 35% 30%, rgba(120,160,255,0.22) 0%, rgba(255,255,255,0) 60%)"
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                    lineNumber: 1018,
                                    columnNumber: 16
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "relative text-[12px] sm:text-[13px] font-semibold text-[#2a2a2a] leading-[1.05] whitespace-pre-line",
                                    children: n_2.label
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                    lineNumber: 1020,
                                    columnNumber: 20
                                }, this)
                            ]
                        }, n_2.id, true, {
                            fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                            lineNumber: 989,
                            columnNumber: 20
                        }, this);
                    }
                    if (n_2.kind === "small") {
                        const st = smallState(n_2.id);
                        const p_7 = byName.get(n_2.id);
                        const faded_0 = isNotActive(n_2.id);
                        const fadeOpacity = faded_0 ? 0.9 : 1;
                        const fadeScale = faded_0 ? 0.5 : 1;
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: {
                                "IntelligenceGraphHero[nodes_0.map() > <button>.onClick]": ()=>pickFromGraph(n_2.id)
                            }["IntelligenceGraphHero[nodes_0.map() > <button>.onClick]"],
                            onMouseEnter: {
                                "IntelligenceGraphHero[nodes_0.map() > <button>.onMouseEnter]": (e_8)=>{
                                    if (!p_7) {
                                        return;
                                    }
                                    const r_4 = innerRef.current?.getBoundingClientRect();
                                    if (!r_4) {
                                        return;
                                    }
                                    setHover({
                                        type: "node",
                                        name: n_2.id,
                                        x: e_8.clientX - r_4.left,
                                        y: e_8.clientY - r_4.top
                                    });
                                }
                            }["IntelligenceGraphHero[nodes_0.map() > <button>.onMouseEnter]"],
                            onMouseLeave: {
                                "IntelligenceGraphHero[nodes_0.map() > <button>.onMouseLeave]": ()=>setHover(null)
                            }["IntelligenceGraphHero[nodes_0.map() > <button>.onMouseLeave]"],
                            className: [
                                "absolute",
                                "rounded-full",
                                "border border-[#7f93ff]/30",
                                "shadow-[0_14px_30px_rgba(80,110,255,0.14)]",
                                "grid place-items-center",
                                "px-4",
                                "focus:outline-none",
                                "overflow-hidden",
                                selected === n_2.id ? "ring-2 ring-[#6a7cff]/45" : ""
                            ].join(" "),
                            style: {
                                left: `${n_2.x}%`,
                                top: `${n_2.y}%`,
                                transform: `translate(-50%, -50%) scale(${st.scale * fadeScale})`,
                                opacity: fadeOpacity,
                                width: "clamp(64px, 7.5vw, 96px)",
                                height: "clamp(64px, 7.5vw, 96px)",
                                background: "#ffffffff",
                                transition: "transform 220ms ease, opacity 220ms ease"
                            },
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "relative text-[12px] font-semibold text-[#2a2a2a] leading-[1.05] text-center whitespace-pre-line",
                                style: {
                                    opacity: st.opacity * (faded_0 ? 0.85 : 1)
                                },
                                children: n_2.label
                            }, void 0, false, {
                                fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                lineNumber: 1057,
                                columnNumber: 16
                            }, this)
                        }, n_2.id, false, {
                            fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                            lineNumber: 1028,
                            columnNumber: 20
                        }, this);
                    }
                    return null;
                }
            }["IntelligenceGraphHero[nodes_0.map()]"]);
            $[127] = chipIsNotActive;
            $[128] = isNotActive;
            $[129] = selected;
            $[130] = smallState;
            $[131] = t63;
        } else {
            t63 = $[131];
        }
        if ($[132] !== t63) {
            t32 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 z-30",
                children: t63
            }, void 0, false, {
                fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                lineNumber: 1073,
                columnNumber: 13
            }, this);
            $[132] = t63;
            $[133] = t32;
        } else {
            t32 = $[133];
        }
        t33 = showTooltip && tooltipData && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: tooltipRef,
            className: "pointer-events-none absolute z-[80]",
            style: {
                left: clamp(hover.x + 14, 10, (innerBox.w || 0) - Math.min(340, Math.max(0, (innerBox.w || 0) - 20))),
                top: clamp(hover.y + 14, 10, (innerBox.h || 0) - 180)
            },
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-[320px] max-w-[86vw] sm:max-w-[78vw] rounded-2xl border border-black/10 bg-white/85 backdrop-blur-md shadow-[0_18px_45px_rgba(0,0,0,0.12)] p-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-[13px] font-semibold text-black",
                        children: tooltipData.project_name
                    }, void 0, false, {
                        fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                        lineNumber: 1082,
                        columnNumber: 170
                    }, this),
                    hover?.type === "chip" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-[11px] font-semibold text-black/55",
                                children: "People"
                            }, void 0, false, {
                                fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                lineNumber: 1082,
                                columnNumber: 305
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-1 flex flex-wrap gap-2",
                                children: [
                                    (tooltipData.people_involved || []).map(_IntelligenceGraphHeroAnonymous4),
                                    (!tooltipData.people_involved || tooltipData.people_involved.length === 0) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[12px] text-black/45",
                                        children: "No people"
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                        lineNumber: 1082,
                                        columnNumber: 571
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                lineNumber: 1082,
                                columnNumber: 374
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                        lineNumber: 1082,
                        columnNumber: 283
                    }, this),
                    hover?.type === "node" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-[11px] font-semibold text-black/55",
                                children: "Tasks"
                            }, void 0, false, {
                                fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                lineNumber: 1082,
                                columnNumber: 694
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "mt-1 space-y-1",
                                children: [
                                    (tooltipData.project_tasks || []).map(_IntelligenceGraphHeroAnonymous5),
                                    (!tooltipData.project_tasks || tooltipData.project_tasks.length === 0) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: "text-[12px] text-black/45",
                                        children: "No tasks"
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                        lineNumber: 1082,
                                        columnNumber: 941
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                lineNumber: 1082,
                                columnNumber: 762
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                        lineNumber: 1082,
                        columnNumber: 672
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                lineNumber: 1082,
                columnNumber: 8
            }, this)
        }, void 0, false, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
            lineNumber: 1079,
            columnNumber: 41
        }, this);
        $[36] = activeProject;
        $[37] = chipIsNotActive;
        $[38] = filtered;
        $[39] = graphH;
        $[40] = hover;
        $[41] = innerBox.h;
        $[42] = innerBox.w;
        $[43] = isNotActive;
        $[44] = nodePx;
        $[45] = onMoveInInner;
        $[46] = open;
        $[47] = q;
        $[48] = selected;
        $[49] = showClear;
        $[50] = showTooltip;
        $[51] = smallFocus;
        $[52] = smallState;
        $[53] = subtitle;
        $[54] = title;
        $[55] = t25;
        $[56] = t26;
        $[57] = t27;
        $[58] = t28;
        $[59] = t29;
        $[60] = t30;
        $[61] = t31;
        $[62] = t32;
        $[63] = t33;
        $[64] = t34;
        $[65] = t35;
        $[66] = t36;
        $[67] = t37;
        $[68] = t38;
        $[69] = t39;
        $[70] = t40;
    } else {
        t25 = $[55];
        t26 = $[56];
        t27 = $[57];
        t28 = $[58];
        t29 = $[59];
        t30 = $[60];
        t31 = $[61];
        t32 = $[62];
        t33 = $[63];
        t34 = $[64];
        t35 = $[65];
        t36 = $[66];
        t37 = $[67];
        t38 = $[68];
        t39 = $[69];
        t40 = $[70];
    }
    let t41;
    if ($[134] !== t25 || $[135] !== t26 || $[136] !== t27 || $[137] !== t28 || $[138] !== t29 || $[139] !== t30 || $[140] !== t31 || $[141] !== t32 || $[142] !== t33) {
        t41 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: t25,
            className: t26,
            onMouseMove: t27,
            onMouseLeave: t28,
            children: [
                t29,
                t30,
                t31,
                t32,
                t33
            ]
        }, void 0, true, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
            lineNumber: 1138,
            columnNumber: 11
        }, this);
        $[134] = t25;
        $[135] = t26;
        $[136] = t27;
        $[137] = t28;
        $[138] = t29;
        $[139] = t30;
        $[140] = t31;
        $[141] = t32;
        $[142] = t33;
        $[143] = t41;
    } else {
        t41 = $[143];
    }
    let t42;
    if ($[144] === Symbol.for("react.memo_cache_sentinel")) {
        t42 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.0)_0%,rgba(255,255,255,0.12)_70%,rgba(255,255,255,0.22)_100%)]"
        }, void 0, false, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
            lineNumber: 1154,
            columnNumber: 11
        }, this);
        $[144] = t42;
    } else {
        t42 = $[144];
    }
    let t43;
    if ($[145] !== t34 || $[146] !== t35 || $[147] !== t36 || $[148] !== t41) {
        t43 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t34,
            style: t35,
            children: [
                t36,
                t41,
                t42
            ]
        }, void 0, true, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
            lineNumber: 1161,
            columnNumber: 11
        }, this);
        $[145] = t34;
        $[146] = t35;
        $[147] = t36;
        $[148] = t41;
        $[149] = t43;
    } else {
        t43 = $[149];
    }
    let t44;
    if ($[150] !== t37 || $[151] !== t38 || $[152] !== t39 || $[153] !== t43) {
        t44 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t37,
            children: [
                t38,
                t39,
                t43
            ]
        }, void 0, true, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
            lineNumber: 1172,
            columnNumber: 11
        }, this);
        $[150] = t37;
        $[151] = t38;
        $[152] = t39;
        $[153] = t43;
        $[154] = t44;
    } else {
        t44 = $[154];
    }
    let t45;
    if ($[155] === Symbol.for("react.memo_cache_sentinel")) {
        t45 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            id: "843b067f0129a497",
            children: ".no-scrollbar::-webkit-scrollbar{width:0;height:0}.no-scrollbar{-ms-overflow-style:none;scrollbar-width:none}"
        }, void 0, false, void 0, this);
        $[155] = t45;
    } else {
        t45 = $[155];
    }
    let t46;
    if ($[156] !== t40 || $[157] !== t44) {
        t46 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: t40,
            children: [
                t44,
                t45
            ]
        }, void 0, true, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
            lineNumber: 1190,
            columnNumber: 11
        }, this);
        $[156] = t40;
        $[157] = t44;
        $[158] = t46;
    } else {
        t46 = $[158];
    }
    return t46;
}
_s(IntelligenceGraphHero, "0Xi2/W4aiJoOH/omDoi4DqA1oX8=");
_c = IntelligenceGraphHero;
function _IntelligenceGraphHeroAnonymous5(t) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
        className: "text-[12px] text-black/75",
        children: [
            "• ",
            t
        ]
    }, t, true, {
        fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
        lineNumber: 1200,
        columnNumber: 10
    }, this);
}
function _IntelligenceGraphHeroAnonymous4(p_8) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "text-[12px] px-2 py-1 rounded-full bg-black/[0.04] text-black/75 border border-black/5",
        children: p_8
    }, p_8, false, {
        fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
        lineNumber: 1203,
        columnNumber: 10
    }, this);
}
function _IntelligenceGraphHeroAnonymous3(_, i_3) {
    const left = i_3 * 37 % 100;
    const top = i_3 * 53 % 100 * 0.95;
    const s_0 = 3 + i_3 % 3;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "absolute rounded-full",
        style: {
            left: `${left}%`,
            top: `${top}%`,
            width: s_0,
            height: s_0,
            opacity: 0.22,
            background: "rgba(120,140,255,0.35)"
        }
    }, i_3, false, {
        fileName: "[project]/Downloads/ultimeet.v2/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
        lineNumber: 1209,
        columnNumber: 10
    }, this);
}
function _IntelligenceGraphHeroButtonOnClickSetOpen(v_0) {
    return !v_0;
}
function _IntelligenceGraphHeroGetProjectForEdge(e_1) {
    if (e_1.from === "center" && String(e_1.to || "").startsWith("chip:")) {
        return String(e_1.to).slice(5);
    }
    if (String(e_1.from || "").startsWith("chip:")) {
        return String(e_1.to || "").startsWith("chip:") ? String(e_1.to).slice(5) : String(e_1.to || "").replace(/^chip:/, "");
    }
    if (String(e_1.to || "").startsWith("chip:")) {
        return String(e_1.to).slice(5);
    }
    return String(e_1.to || "");
}
function _IntelligenceGraphHeroNodesFilter(n_0) {
    return n_0.kind !== "center";
}
function _IntelligenceGraphHeroMobilityFor(k_0) {
    if (k_0 === "big") {
        return 0.35;
    }
    if (k_0 === "small") {
        return 1;
    }
    if (k_0 === "chip") {
        return 0.85;
    }
    return 0;
}
function _IntelligenceGraphHeroSizeFor(k) {
    if (k === "big") {
        return 7.8;
    }
    if (k === "small") {
        return 6.8;
    }
    if (k === "chip") {
        return 3;
    }
    return 0;
}
function _IntelligenceGraphHeroProjectsMap(p_1) {
    return p_1.project_name;
}
function _IntelligenceGraphHeroAnonymous2(p_0) {
    return p_0.project_name.length > 0;
}
function _IntelligenceGraphHeroAnonymous(p) {
    return {
        ...p,
        project_name: (p?.project_name || "").trim()
    };
}
var _c;
__turbopack_context__.k.register(_c, "IntelligenceGraphHero");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=Downloads_ultimeet_v2_src_c1d81a4e._.js.map