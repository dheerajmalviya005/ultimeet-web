module.exports = [
"[project]/Downloads/ultimeet.v2/src/components/Reusblecomponet/AppFallingIcons.jsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AppFallingIcons
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/styled-jsx/style.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/next/image.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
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
function useIsMobile(breakpoint = 640) {
    const [isMobile, setIsMobile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const onResize = ()=>setIsMobile(window.innerWidth < breakpoint);
        onResize();
        window.addEventListener("resize", onResize, {
            passive: true
        });
        return ()=>window.removeEventListener("resize", onResize);
    }, [
        breakpoint
    ]);
    return isMobile;
}
function AppFallingIcons({ zIndex = 10, className = "", topClass }) {
    const isMobile = useIsMobile(640);
    const items = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const base = [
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
        // ✅ mobile pe fewer icons (perf + clean)
        const list = isMobile ? base.slice(0, 5) : base;
        return list.map((b, i)=>{
            const r = mulberry32(12345 + i * 999)();
            // ✅ spread positions: mobile pe wider gaps
            const step = isMobile ? 18 : 12;
            const jitter = isMobile ? 14 : 10;
            const left = Math.round(6 + i * step + (r - 0.5) * jitter);
            // ✅ size: mobile smaller
            const size = Math.round((isMobile ? 58 : 76) + r * (isMobile ? 10 : 12));
            const rot = `${Math.round((r - 0.5) * 20)}deg`;
            const dur = `${(isMobile ? 7.2 : 6.2) + r * 2.2}s`;
            const delay = `${(r * (isMobile ? 2.8 : 2.2)).toFixed(2)}s`;
            // ✅ drift: mobile less horizontal (avoid touching edges)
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
        });
    }, [
        isMobile
    ]);
    const resolvedTopClass = topClass ?? (isMobile ? "-top-[14vh]" : "-top-[22vh]");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            zIndex
        },
        "aria-hidden": "true",
        className: "jsx-88a4ffa178c3f12c" + " " + `pointer-events-none absolute inset-0 ${className}`,
        children: [
            items.map((it, i)=>{
                const depth = it.depth ?? 2;
                const opacity = depth === 1 ? 1 : depth === 2 ? 0.85 : 0.72;
                const scale = depth === 1 ? 1.02 : depth === 2 ? 0.98 : 0.95;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        left: `${Math.max(2, Math.min(96, it.left))}%`,
                        width: it.size,
                        height: it.size,
                        ["--r"]: it.r,
                        ["--dur"]: it.dur,
                        ["--delay"]: it.delay,
                        ["--dx"]: it.dx,
                        ["--driftDur"]: it.driftDur,
                        ["--opa"]: opacity,
                        ["--scale"]: scale
                    },
                    className: "jsx-88a4ffa178c3f12c" + " " + `absolute ${resolvedTopClass}`,
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "jsx-88a4ffa178c3f12c" + " " + "fall",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "jsx-88a4ffa178c3f12c" + " " + "drift",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "jsx-88a4ffa178c3f12c" + " " + "tile",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    src: safe(it.src),
                                    alt: it.alt,
                                    width: it.size,
                                    height: it.size,
                                    className: "iconImg",
                                    priority: false
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/ultimeet.v2/src/components/Reusblecomponet/AppFallingIcons.jsx",
                                    lineNumber: 115,
                                    columnNumber: 19
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/Downloads/ultimeet.v2/src/components/Reusblecomponet/AppFallingIcons.jsx",
                                lineNumber: 114,
                                columnNumber: 17
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/Downloads/ultimeet.v2/src/components/Reusblecomponet/AppFallingIcons.jsx",
                            lineNumber: 113,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Downloads/ultimeet.v2/src/components/Reusblecomponet/AppFallingIcons.jsx",
                        lineNumber: 112,
                        columnNumber: 13
                    }, this)
                }, `${it.alt}-${i}`, false, {
                    fileName: "[project]/Downloads/ultimeet.v2/src/components/Reusblecomponet/AppFallingIcons.jsx",
                    lineNumber: 93,
                    columnNumber: 11
                }, this);
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                id: "88a4ffa178c3f12c",
                children: ".fall.jsx-88a4ffa178c3f12c{animation:fallLoop var(--dur)linear infinite;animation-delay:var(--delay);will-change:transform,opacity}@keyframes fallLoop{0%{transform:translateY(-22vh)rotate(var(--r))scale(var(--scale));opacity:0}8%{opacity:var(--opa)}70%{transform:translateY(100vh)rotate(var(--r))scale(var(--scale));opacity:var(--opa)}to{transform:translateY(122vh)rotate(var(--r))scale(var(--scale));opacity:0}}.drift.jsx-88a4ffa178c3f12c{animation:driftLoop var(--driftDur)ease-in-out infinite;animation-delay:var(--delay);will-change:transform}@keyframes driftLoop{0%{transform:translateX(calc(var(--dx)*-1))}50%{transform:translateX(var(--dx))}to{transform:translateX(calc(var(--dx)*-1))}}.tile.jsx-88a4ffa178c3f12c{background:#fff;border:1px solid #0000000f;border-radius:14px;place-items:center;width:80%;height:80%;padding:14px;display:grid;box-shadow:0 14px 28px #0000001a}@media (width<=640px){.tile.jsx-88a4ffa178c3f12c{border-radius:12px;padding:10px;box-shadow:0 10px 20px #00000014}}.iconImg.jsx-88a4ffa178c3f12c{object-fit:contain;width:44%;height:44%}@media (width<=640px){.iconImg.jsx-88a4ffa178c3f12c{width:48%;height:48%}}@media (prefers-reduced-motion:reduce){.fall.jsx-88a4ffa178c3f12c,.drift.jsx-88a4ffa178c3f12c{animation:none!important}}"
            }, void 0, false, void 0, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Downloads/ultimeet.v2/src/components/Reusblecomponet/AppFallingIcons.jsx",
        lineNumber: 82,
        columnNumber: 5
    }, this);
}
}),
"[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>GetStartedPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/styled-jsx/style.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/next/image.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$react$2d$icons$2f$go$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/react-icons/go/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$react$2d$icons$2f$sl$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/react-icons/sl/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$src$2f$components$2f$Reusblecomponet$2f$AppFallingIcons$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/src/components/Reusblecomponet/AppFallingIcons.jsx [app-ssr] (ecmascript)");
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
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "jsx-357bc8f00a796d7e" + " " + "relative min-h-screen overflow-hidden bg-white",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "jsx-357bc8f00a796d7e" + " " + "absolute inset-0 z-0",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        src: safe("/images/Group 42.png"),
                        alt: "Gradient background",
                        fill: true,
                        priority: true,
                        className: "object-cover"
                    }, void 0, false, {
                        fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
                        lineNumber: 17,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "jsx-357bc8f00a796d7e" + " " + "absolute inset-0"
                    }, void 0, false, {
                        fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
                        lineNumber: 24,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
                lineNumber: 16,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$src$2f$components$2f$Reusblecomponet$2f$AppFallingIcons$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
                lineNumber: 27,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "jsx-357bc8f00a796d7e" + " " + "relative z-20 flex min-h-screen items-center justify-center px-4 py-10 sm:py-12",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "jsx-357bc8f00a796d7e" + " " + "pop-in w-full max-w-[680px]",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "jsx-357bc8f00a796d7e" + " " + "glassCard rounded-[22px] sm:rounded-[34px]",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "jsx-357bc8f00a796d7e" + " " + "px-5 py-6 sm:px-8 sm:py-8 text-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "jsx-357bc8f00a796d7e" + " " + "heroStage",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-357bc8f00a796d7e" + " " + "heroTitle text-[18px] leading-[1.2] sm:text-[28px] font-semibold px-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                style: {
                                                    color: "#FFFFFF"
                                                },
                                                className: "jsx-357bc8f00a796d7e",
                                                children: "Your day just got "
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
                                                lineNumber: 35,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "jsx-357bc8f00a796d7e" + " " + "font-bold text-black/30",
                                                children: "SIMPLER."
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
                                                lineNumber: 36,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
                                        lineNumber: 34,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-357bc8f00a796d7e" + " " + "heroCTA flex justify-center",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>router.push("/integration"),
                                            className: "jsx-357bc8f00a796d7e" + " " + ([
                                                "group inline-flex items-center justify-center gap-3",
                                                "rounded-full bg-white/90",
                                                "border border-black/10",
                                                "px-4 py-1.5 sm:px-3 sm:py-1",
                                                "text-[13px] sm:text-sm font-semibold text-black/70",
                                                "transition",
                                                "hover:bg-[#3452FF] hover:text-white",
                                                "w-full max-w-[320px] sm:w-auto",
                                                "active:scale-[0.99]"
                                            ].join(" ") || ""),
                                            children: [
                                                "Let’s Get Started",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "jsx-357bc8f00a796d7e" + " " + ([
                                                        "grid h-9 w-9 sm:h-7 sm:w-7 place-items-center rounded-full",
                                                        "bg-black/5 text-black/60",
                                                        "transition",
                                                        "group-hover:bg-white/20 group-hover:text-white",
                                                        "shrink-0"
                                                    ].join(" ") || ""),
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "jsx-357bc8f00a796d7e" + " " + "block group-hover:hidden",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$react$2d$icons$2f$go$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GoArrowUpRight"], {
                                                                size: 18
                                                            }, void 0, false, {
                                                                fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
                                                                lineNumber: 66,
                                                                columnNumber: 25
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
                                                            lineNumber: 65,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "jsx-357bc8f00a796d7e" + " " + "hidden group-hover:block",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$react$2d$icons$2f$sl$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SlArrowRight"], {
                                                                size: 10
                                                            }, void 0, false, {
                                                                fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
                                                                lineNumber: 69,
                                                                columnNumber: 25
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
                                                            lineNumber: 68,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
                                                    lineNumber: 56,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
                                            lineNumber: 40,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
                                        lineNumber: 39,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
                                lineNumber: 33,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
                            lineNumber: 32,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
                        lineNumber: 31,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
                    lineNumber: 30,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
                lineNumber: 29,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                id: "357bc8f00a796d7e",
                children: ".glassCard.jsx-357bc8f00a796d7e{-webkit-backdrop-filter:blur(10px);background:#ffffff14;border:1px solid #ffffff47}.pop-in.jsx-357bc8f00a796d7e{animation:.75s cubic-bezier(.2,.9,.2,1) both popIn}@keyframes popIn{0%{opacity:0;transform:translateY(10px)scale(.985)}to{opacity:1;transform:translateY(0)scale(1)}}.heroStage.jsx-357bc8f00a796d7e{place-items:center;min-height:170px;display:grid;position:relative;overflow:hidden}@media (width<=640px){.heroStage.jsx-357bc8f00a796d7e{min-height:190px}}.heroTitle.jsx-357bc8f00a796d7e{opacity:0;will-change:transform,opacity;animation:2.6s linear .5s forwards titleTopToBottom;position:absolute;top:0;left:0;right:0;transform:translateY(-45px)}@keyframes titleTopToBottom{0%{opacity:0;transform:translateY(-45px)}10%{opacity:1}90%{opacity:1}to{opacity:0;transform:translateY(120px)}}.heroCTA.jsx-357bc8f00a796d7e{opacity:0;will-change:transform,opacity;animation:.9s cubic-bezier(.2,.9,.2,1) .35s forwards ctaBottomToCenter;transform:translateY(90px)}@keyframes ctaBottomToCenter{0%{opacity:0;transform:translateY(90px)}to{opacity:1;transform:translateY(0)}}"
            }, void 0, false, void 0, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Downloads/ultimeet.v2/src/components/getstarted/getstarted.jsx",
        lineNumber: 15,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=Downloads_ultimeet_v2_src_components_433fbe27._.js.map