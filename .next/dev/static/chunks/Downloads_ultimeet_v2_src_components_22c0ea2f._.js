(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/Downloads/ultimeet.v2/src/components/Reusblecomponet/AppFallingIcons.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AppFallingIcons
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/styled-jsx/style.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const safe = (p)=>encodeURI(p);
// ✅ small deterministic random (so hydration mismatch na ho)
function mulberry32(seed) {
    return function() {
        let t = seed += 0x6d2b79f5;
        t = Math.imul(t ^ t >>> 15, t | 1);
        t ^= t + Math.imul(t ^ t >>> 7, t | 61);
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
}
function useIsMobile(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(4);
    if ($[0] !== "e440a4e1e0b6d1007227725e358324855eeb78ea888325c357bf4eea2681b73d") {
        for(let $i = 0; $i < 4; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "e440a4e1e0b6d1007227725e358324855eeb78ea888325c357bf4eea2681b73d";
    }
    const breakpoint = t0 === undefined ? 640 : t0;
    const [isMobile, setIsMobile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    let t1;
    let t2;
    if ($[1] !== breakpoint) {
        t1 = ({
            "useIsMobile[useEffect()]": ()=>{
                const onResize = {
                    "useIsMobile[useEffect() > onResize]": ()=>setIsMobile(window.innerWidth < breakpoint)
                }["useIsMobile[useEffect() > onResize]"];
                onResize();
                window.addEventListener("resize", onResize, {
                    passive: true
                });
                return ()=>window.removeEventListener("resize", onResize);
            }
        })["useIsMobile[useEffect()]"];
        t2 = [
            breakpoint
        ];
        $[1] = breakpoint;
        $[2] = t1;
        $[3] = t2;
    } else {
        t1 = $[2];
        t2 = $[3];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t1, t2);
    return isMobile;
}
_s(useIsMobile, "0VTTNJATKABQPGLm9RVT0tKGUgU=");
function AppFallingIcons(t0) {
    _s1();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(17);
    if ($[0] !== "e440a4e1e0b6d1007227725e358324855eeb78ea888325c357bf4eea2681b73d") {
        for(let $i = 0; $i < 17; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "e440a4e1e0b6d1007227725e358324855eeb78ea888325c357bf4eea2681b73d";
    }
    const { zIndex: t1, className: t2, topClass } = t0;
    const zIndex = t1 === undefined ? 10 : t1;
    const className = t2 === undefined ? "" : t2;
    const isMobile = useIsMobile(640);
    let t3;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = [
            {
                src: "/logo/Group.png",
                alt: "Gmail"
            },
            {
                src: "/logo/Group (1).png",
                alt: "Slack"
            },
            {
                src: "/logo/salesforce logo 1.png",
                alt: "Salesforce"
            },
            {
                src: "/logo/teams 1.png",
                alt: "Teams"
            },
            {
                src: "/logo/salesforce logo 1.png",
                alt: "Zoom"
            },
            {
                src: "/logo/hubspot_icon.jpeg.png",
                alt: "Hubspot"
            },
            {
                src: "/logo/zoom_symbol.png",
                alt: "Slack 2"
            },
            {
                src: "/logo/Group.png",
                alt: "Gmail 2"
            }
        ];
        $[1] = t3;
    } else {
        t3 = $[1];
    }
    const base = t3;
    let t4;
    if ($[2] !== isMobile) {
        t4 = isMobile ? base.slice(0, 5) : base;
        $[2] = isMobile;
        $[3] = t4;
    } else {
        t4 = $[3];
    }
    const list = t4;
    let t5;
    if ($[4] !== isMobile || $[5] !== list) {
        t5 = list.map({
            "AppFallingIcons[list.map()]": (b, i)=>{
                const r = mulberry32(12345 + i * 999)();
                const step = isMobile ? 18 : 12;
                const jitter = isMobile ? 14 : 10;
                const left = Math.round(6 + i * step + (r - 0.5) * jitter);
                const size = Math.round((isMobile ? 58 : 76) + r * (isMobile ? 10 : 12));
                const rot = `${Math.round((r - 0.5) * 20)}deg`;
                const dur = `${(isMobile ? 7.2 : 6.2) + r * 2.2}s`;
                const delay = `${(r * (isMobile ? 2.8 : 2.2)).toFixed(2)}s`;
                const dx = `${Math.round((isMobile ? 6 : 8) + r * (isMobile ? 10 : 14))}px`;
                const driftDur = `${(3.2 + r * 1.8).toFixed(2)}s`;
                const depth = r < 0.33 ? 1 : r < 0.66 ? 2 : 3;
                return {
                    ...b,
                    left,
                    size,
                    r: rot,
                    dur,
                    delay,
                    depth,
                    dx,
                    driftDur
                };
            }
        }["AppFallingIcons[list.map()]"]);
        $[4] = isMobile;
        $[5] = list;
        $[6] = t5;
    } else {
        t5 = $[6];
    }
    const items = t5;
    const resolvedTopClass = topClass ?? (isMobile ? "-top-[14vh]" : "-top-[22vh]");
    const t6 = `pointer-events-none absolute inset-0 ${className}`;
    let t7;
    if ($[7] !== zIndex) {
        t7 = {
            zIndex
        };
        $[7] = zIndex;
        $[8] = t7;
    } else {
        t7 = $[8];
    }
    let t8;
    if ($[9] !== items || $[10] !== resolvedTopClass) {
        t8 = items.map({
            "AppFallingIcons[items.map()]": (it, i_0)=>{
                const depth_0 = it.depth ?? 2;
                const opacity = depth_0 === 1 ? 1 : depth_0 === 2 ? 0.85 : 0.72;
                const scale = depth_0 === 1 ? 1.02 : depth_0 === 2 ? 0.98 : 0.95;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: `absolute ${resolvedTopClass}`,
                    style: {
                        left: `${Math.max(2, Math.min(96, it.left))}%`,
                        width: it.size,
                        height: it.size,
                        "--r": it.r,
                        "--dur": it.dur,
                        "--delay": it.delay,
                        "--dx": it.dx,
                        "--driftDur": it.driftDur,
                        "--opa": opacity,
                        "--scale": scale
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "fall",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "drift",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "tile",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    src: safe(it.src),
                                    alt: it.alt,
                                    width: it.size,
                                    height: it.size,
                                    className: "iconImg",
                                    priority: false
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/ultimeet.v2/src/components/Reusblecomponet/AppFallingIcons.jsx",
                                    lineNumber: 175,
                                    columnNumber: 79
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/Downloads/ultimeet.v2/src/components/Reusblecomponet/AppFallingIcons.jsx",
                                lineNumber: 175,
                                columnNumber: 57
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/Downloads/ultimeet.v2/src/components/Reusblecomponet/AppFallingIcons.jsx",
                            lineNumber: 175,
                            columnNumber: 34
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Downloads/ultimeet.v2/src/components/Reusblecomponet/AppFallingIcons.jsx",
                        lineNumber: 175,
                        columnNumber: 12
                    }, this)
                }, `${it.alt}-${i_0}`, false, {
                    fileName: "[project]/Downloads/ultimeet.v2/src/components/Reusblecomponet/AppFallingIcons.jsx",
                    lineNumber: 164,
                    columnNumber: 16
                }, this);
            }
        }["AppFallingIcons[items.map()]"]);
        $[9] = items;
        $[10] = resolvedTopClass;
        $[11] = t8;
    } else {
        t8 = $[11];
    }
    let t9;
    if ($[12] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            id: "88a4ffa178c3f12c",
            children: ".fall.jsx-88a4ffa178c3f12c{animation:fallLoop var(--dur)linear infinite;animation-delay:var(--delay);will-change:transform,opacity}@keyframes fallLoop{0%{transform:translateY(-22vh)rotate(var(--r))scale(var(--scale));opacity:0}8%{opacity:var(--opa)}70%{transform:translateY(100vh)rotate(var(--r))scale(var(--scale));opacity:var(--opa)}to{transform:translateY(122vh)rotate(var(--r))scale(var(--scale));opacity:0}}.drift.jsx-88a4ffa178c3f12c{animation:driftLoop var(--driftDur)ease-in-out infinite;animation-delay:var(--delay);will-change:transform}@keyframes driftLoop{0%{transform:translateX(calc(var(--dx)*-1))}50%{transform:translateX(var(--dx))}to{transform:translateX(calc(var(--dx)*-1))}}.tile.jsx-88a4ffa178c3f12c{background:#fff;border:1px solid #0000000f;border-radius:14px;place-items:center;width:80%;height:80%;padding:14px;display:grid;box-shadow:0 14px 28px #0000001a}@media (width<=640px){.tile.jsx-88a4ffa178c3f12c{border-radius:12px;padding:10px;box-shadow:0 10px 20px #00000014}}.iconImg.jsx-88a4ffa178c3f12c{object-fit:contain;width:44%;height:44%}@media (width<=640px){.iconImg.jsx-88a4ffa178c3f12c{width:48%;height:48%}}@media (prefers-reduced-motion:reduce){.fall.jsx-88a4ffa178c3f12c,.drift.jsx-88a4ffa178c3f12c{animation:none!important}}"
        }, void 0, false, void 0, this);
        $[12] = t9;
    } else {
        t9 = $[12];
    }
    let t10;
    if ($[13] !== t6 || $[14] !== t7 || $[15] !== t8) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t6,
            style: t7,
            "aria-hidden": "true",
            children: [
                t8,
                t9
            ]
        }, void 0, true, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/Reusblecomponet/AppFallingIcons.jsx",
            lineNumber: 193,
            columnNumber: 11
        }, this);
        $[13] = t6;
        $[14] = t7;
        $[15] = t8;
        $[16] = t10;
    } else {
        t10 = $[16];
    }
    return t10;
}
_s1(AppFallingIcons, "zdJ8C3X+YlDYVai5EPOd8CzoqSU=", false, function() {
    return [
        useIsMobile
    ];
});
_c = AppFallingIcons;
var _c;
__turbopack_context__.k.register(_c, "AppFallingIcons");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>GetStartedPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/styled-jsx/style.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$react$2d$icons$2f$go$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/react-icons/go/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$react$2d$icons$2f$sl$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/react-icons/sl/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$src$2f$components$2f$Reusblecomponet$2f$AppFallingIcons$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/src/components/Reusblecomponet/AppFallingIcons.jsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
const safe = (p)=>encodeURI(p);
function GetStartedPage() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(15);
    if ($[0] !== "a25542215d8a3630b27eee1da16922be8eb964f1f38511a51f5252a0d5d4f7d8") {
        for(let $i = 0; $i < 15; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "a25542215d8a3630b27eee1da16922be8eb964f1f38511a51f5252a0d5d4f7d8";
    }
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    let t0;
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute inset-0 z-0",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    src: safe("/images/Group 42.png"),
                    alt: "Gradient background",
                    fill: true,
                    priority: true,
                    className: "object-cover"
                }, void 0, false, {
                    fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
                    lineNumber: 22,
                    columnNumber: 48
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "absolute inset-0"
                }, void 0, false, {
                    fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
                    lineNumber: 22,
                    columnNumber: 171
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
            lineNumber: 22,
            columnNumber: 10
        }, this);
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$src$2f$components$2f$Reusblecomponet$2f$AppFallingIcons$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
            lineNumber: 23,
            columnNumber: 10
        }, this);
        $[1] = t0;
        $[2] = t1;
    } else {
        t0 = $[1];
        t1 = $[2];
    }
    let t2;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "heroTitle text-[18px] leading-[1.2] sm:text-[28px] font-semibold px-2",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    style: {
                        color: "#FFFFFF"
                    },
                    children: "Your day just got "
                }, void 0, false, {
                    fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
                    lineNumber: 32,
                    columnNumber: 97
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "font-bold text-black/30",
                    children: "SIMPLER."
                }, void 0, false, {
                    fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
                    lineNumber: 34,
                    columnNumber: 35
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
            lineNumber: 32,
            columnNumber: 10
        }, this);
        $[3] = t2;
    } else {
        t2 = $[3];
    }
    let t3;
    if ($[4] !== router) {
        t3 = ({
            "GetStartedPage[<button>.onClick]": ()=>router.push("/integration")
        })["GetStartedPage[<button>.onClick]"];
        $[4] = router;
        $[5] = t3;
    } else {
        t3 = $[5];
    }
    let t4;
    if ($[6] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = [
            "group inline-flex items-center justify-center gap-3",
            "rounded-full bg-white/90",
            "border border-black/10",
            "px-4 py-1.5 sm:px-3 sm:py-1",
            "text-[13px] sm:text-sm font-semibold text-black/70",
            "transition",
            "hover:bg-[#3452FF] hover:text-white",
            "w-full max-w-[320px] sm:w-auto",
            "active:scale-[0.99]"
        ];
        $[6] = t4;
    } else {
        t4 = $[6];
    }
    let t5;
    if ($[7] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = [
            "grid h-9 w-9 sm:h-7 sm:w-7 place-items-center rounded-full",
            "bg-black/5 text-black/60",
            "transition",
            "group-hover:bg-white/20 group-hover:text-white",
            "shrink-0"
        ];
        $[7] = t5;
    } else {
        t5 = $[7];
    }
    let t6;
    if ($[8] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "block group-hover:hidden",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$react$2d$icons$2f$go$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GoArrowUpRight"], {
                size: 18
            }, void 0, false, {
                fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
                lineNumber: 65,
                columnNumber: 53
            }, this)
        }, void 0, false, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
            lineNumber: 65,
            columnNumber: 10
        }, this);
        $[8] = t6;
    } else {
        t6 = $[8];
    }
    let t7;
    if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: t5.join(" "),
            children: [
                t6,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "hidden group-hover:block",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$react$2d$icons$2f$sl$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SlArrowRight"], {
                        size: 10
                    }, void 0, false, {
                        fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
                        lineNumber: 72,
                        columnNumber: 88
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
                    lineNumber: 72,
                    columnNumber: 45
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
            lineNumber: 72,
            columnNumber: 10
        }, this);
        $[9] = t7;
    } else {
        t7 = $[9];
    }
    let t8;
    if ($[10] !== t3) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative z-20 flex min-h-screen items-center justify-center px-4 py-10 sm:py-12",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pop-in w-full max-w-[680px]",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "glassCard rounded-[22px] sm:rounded-[34px]",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "px-5 py-6 sm:px-8 sm:py-8 text-center",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "heroStage",
                            children: [
                                t2,
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "heroCTA flex justify-center",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: t3,
                                        className: t4.join(" "),
                                        children: [
                                            "Let’s Get Started",
                                            t7
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
                                        lineNumber: 79,
                                        columnNumber: 343
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
                                    lineNumber: 79,
                                    columnNumber: 298
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
                            lineNumber: 79,
                            columnNumber: 267
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
                        lineNumber: 79,
                        columnNumber: 212
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
                    lineNumber: 79,
                    columnNumber: 152
                }, this)
            }, void 0, false, {
                fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
                lineNumber: 79,
                columnNumber: 107
            }, this)
        }, void 0, false, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
            lineNumber: 79,
            columnNumber: 10
        }, this);
        $[10] = t3;
        $[11] = t8;
    } else {
        t8 = $[11];
    }
    let t9;
    if ($[12] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            id: "357bc8f00a796d7e",
            children: ".glassCard.jsx-357bc8f00a796d7e{-webkit-backdrop-filter:blur(10px);background:#ffffff14;border:1px solid #ffffff47}.pop-in.jsx-357bc8f00a796d7e{animation:.75s cubic-bezier(.2,.9,.2,1) both popIn}@keyframes popIn{0%{opacity:0;transform:translateY(10px)scale(.985)}to{opacity:1;transform:translateY(0)scale(1)}}.heroStage.jsx-357bc8f00a796d7e{place-items:center;min-height:170px;display:grid;position:relative;overflow:hidden}@media (width<=640px){.heroStage.jsx-357bc8f00a796d7e{min-height:190px}}.heroTitle.jsx-357bc8f00a796d7e{opacity:0;will-change:transform,opacity;animation:2.6s linear .5s forwards titleTopToBottom;position:absolute;top:0;left:0;right:0;transform:translateY(-45px)}@keyframes titleTopToBottom{0%{opacity:0;transform:translateY(-45px)}10%{opacity:1}90%{opacity:1}to{opacity:0;transform:translateY(120px)}}.heroCTA.jsx-357bc8f00a796d7e{opacity:0;will-change:transform,opacity;animation:.9s cubic-bezier(.2,.9,.2,1) .35s forwards ctaBottomToCenter;transform:translateY(90px)}@keyframes ctaBottomToCenter{0%{opacity:0;transform:translateY(90px)}to{opacity:1;transform:translateY(0)}}"
        }, void 0, false, void 0, this);
        $[12] = t9;
    } else {
        t9 = $[12];
    }
    let t10;
    if ($[13] !== t8) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
            className: "relative min-h-screen overflow-hidden bg-white",
            children: [
                t0,
                t1,
                t8,
                t9
            ]
        }, void 0, true, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
            lineNumber: 94,
            columnNumber: 11
        }, this);
        $[13] = t8;
        $[14] = t10;
    } else {
        t10 = $[14];
    }
    return t10;
}
_s(GetStartedPage, "fN7XvhJ+p5oE6+Xlo0NJmXpxjC8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = GetStartedPage;
var _c;
__turbopack_context__.k.register(_c, "GetStartedPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=Downloads_ultimeet_v2_src_components_22c0ea2f._.js.map