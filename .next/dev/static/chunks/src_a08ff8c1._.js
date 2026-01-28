(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/lib/storage.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "STORAGE_KEYS",
    ()=>STORAGE_KEYS,
    "clearUserId",
    ()=>clearUserId,
    "getUserId",
    ()=>getUserId,
    "saveUserId",
    ()=>saveUserId
]);
const STORAGE_KEYS = {
    USER_ID: "ULTIMEET_USER_ID"
};
const saveUserId = (userId)=>{
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    localStorage.setItem(STORAGE_KEYS.USER_ID, userId);
};
const getUserId = ()=>{
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    return localStorage.getItem(STORAGE_KEYS.USER_ID) || "";
};
const clearUserId = ()=>{
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    localStorage.removeItem(STORAGE_KEYS.USER_ID);
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/integration/integration.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>PickAppsHero
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$md$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-icons/md/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$io5$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-icons/io5/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/storage.jsx [app-client] (ecmascript)"); // ✅ add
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
function PickAppsHero() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(26);
    if ($[0] !== "bc4d478ca01dc153a447604167fcec4cd72564e701ecde135b67da33ed764879") {
        for(let $i = 0; $i < 26; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "bc4d478ca01dc153a447604167fcec4cd72564e701ecde135b67da33ed764879";
    }
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [, setHoveredTile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = {
            x: 0,
            y: 0
        };
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    const [, setMousePosition] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t0);
    const [selectedTiles] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(_PickAppsHeroUseState);
    let t1;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = {
            hubspot: "https://appconnect.ultimeet.io/hubspot_connect",
            slack: "https://appconnect.ultimeet.io/slack_connect",
            gmail: "https://appconnect.ultimeet.io/gmail_connect",
            outlook: "https://appconnect.ultimeet.io/outlook_connect",
            teams: "",
            zoom: ""
        };
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    const APP_LINKS = t1;
    let t2;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = [
            {
                id: "hubspot",
                src: "/logo/hubspot_icon.jpeg.png",
                alt: "Hubspot",
                posClass: "left-[8%] top-[16%] -rotate-12 md:left-[36%] md:top-[12%] md:-rotate-12",
                title: "HubSpot CRM",
                description: "Marketing, sales, and service software"
            },
            {
                id: "slack",
                src: "/logo/Group (1).png",
                alt: "Slack",
                posClass: "right-[8%] top-[16%] rotate-12 md:right-[29%] md:top-[14%] md:rotate-6",
                title: "Slack",
                description: "Team communication platform"
            },
            {
                id: "outlook",
                src: "/logo/Microsoft_Office_Outlook_Logo_512px.png",
                alt: "Salesforce",
                posClass: "left-[8%] top-[38%] -rotate-12 md:left-[18%] md:top-[40%] md:-rotate-10",
                title: "Salesforce",
                description: "Customer relationship management"
            },
            {
                id: "teams",
                src: "/logo/teams 1.png",
                alt: "Teams",
                posClass: "right-[8%] top-[38%] rotate-12 md:right-[19%] md:top-[44%] md:rotate-10",
                title: "Microsoft Teams",
                description: "Collaboration and meetings"
            },
            {
                id: "zoom",
                src: "/logo/zoom_symbol.png",
                alt: "Zoom",
                posClass: "left-[10%] bottom-[14%] -rotate-12 md:left-[35%] md:bottom-[8%] md:-rotate-12",
                title: "Zoom",
                description: "Video conferencing"
            },
            {
                id: "gmail",
                src: "/logo/Group.png",
                alt: "Gmail",
                posClass: "right-[10%] bottom-[14%] rotate-12 md:right-[34%] md:bottom-[8%] md:rotate-10",
                title: "Gmail",
                description: "Email by Google"
            }
        ];
        $[3] = t2;
    } else {
        t2 = $[3];
    }
    const tiles = t2;
    let t3;
    if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = ({
            "PickAppsHero[handleMouseMove]": (e)=>{
                setMousePosition({
                    x: e.clientX,
                    y: e.clientY
                });
            }
        })["PickAppsHero[handleMouseMove]"];
        $[4] = t3;
    } else {
        t3 = $[4];
    }
    const handleMouseMove = t3;
    let t4;
    if ($[5] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = ({
            "PickAppsHero[handleTileHover]": (index)=>setHoveredTile(index)
        })["PickAppsHero[handleTileHover]"];
        $[5] = t4;
    } else {
        t4 = $[5];
    }
    const handleTileHover = t4;
    let t5;
    if ($[6] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = ({
            "PickAppsHero[handleTileLeave]": ()=>setHoveredTile(null)
        })["PickAppsHero[handleTileLeave]"];
        $[6] = t5;
    } else {
        t5 = $[6];
    }
    const handleTileLeave = t5;
    let t6;
    if ($[7] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = ({
            "PickAppsHero[openApp]": (appId)=>{
                const base = (APP_LINKS?.[appId] || "").trim();
                if (!base) {
                    return;
                }
                const user_id = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getUserId"])();
                const u = new URL(base);
                if (user_id) {
                    u.searchParams.set("user_id", user_id);
                }
                window.location.assign(u.toString());
            }
        })["PickAppsHero[openApp]"];
        $[7] = t6;
    } else {
        t6 = $[7];
    }
    const openApp = t6;
    let t7;
    if ($[8] !== router || $[9] !== selectedTiles) {
        t7 = ({
            "PickAppsHero[syncSelectedApps]": ()=>{
                const selected = Array.from(selectedTiles);
                if (selected.length === 0) {
                    router.push("/dashboard");
                    return;
                }
                const first = tiles[selected[0]];
                openApp(first?.id);
            }
        })["PickAppsHero[syncSelectedApps]"];
        $[8] = router;
        $[9] = selectedTiles;
        $[10] = t7;
    } else {
        t7 = $[10];
    }
    const syncSelectedApps = t7;
    let t8;
    if ($[11] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute inset-0 pointer-events-none",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 flex items-center justify-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative h-[100%] w-[100%]",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        src: safe("/images/Ellipse 12.png"),
                        alt: "Gradient background",
                        fill: true,
                        priority: true,
                        className: "object-cover"
                    }, void 0, false, {
                        fileName: "[project]/src/components/integration/integration.jsx",
                        lineNumber: 177,
                        columnNumber: 175
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/integration/integration.jsx",
                    lineNumber: 177,
                    columnNumber: 131
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/integration/integration.jsx",
                lineNumber: 177,
                columnNumber: 64
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/integration/integration.jsx",
            lineNumber: 177,
            columnNumber: 10
        }, this);
        $[11] = t8;
    } else {
        t8 = $[11];
    }
    let t9;
    if ($[12] !== router) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute right-6 top-6 z-40",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "text-sm text-black/60 hover:text-black/80 transition",
                onClick: {
                    "PickAppsHero[<button>.onClick]": ()=>router.push("/dashboard")
                }["PickAppsHero[<button>.onClick]"],
                children: "Skip for now"
            }, void 0, false, {
                fileName: "[project]/src/components/integration/integration.jsx",
                lineNumber: 184,
                columnNumber: 55
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/integration/integration.jsx",
            lineNumber: 184,
            columnNumber: 10
        }, this);
        $[12] = router;
        $[13] = t9;
    } else {
        t9 = $[13];
    }
    let t10;
    if ($[14] !== selectedTiles) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute inset-0 z-30 pointer-events-auto",
            children: tiles.map({
                "PickAppsHero[tiles.map()]": (t, index_1)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: [
                            "absolute",
                            t.posClass,
                            "cursor-pointer",
                            "transition-all duration-300 ease-out",
                            "hover:scale-110 hover:-translate-y-2 hover:z-[999]",
                            "will-change-transform"
                        ].join(" "),
                        onMouseEnter: {
                            "PickAppsHero[tiles.map() > <div>.onMouseEnter]": ()=>handleTileHover(index_1)
                        }["PickAppsHero[tiles.map() > <div>.onMouseEnter]"],
                        onMouseLeave: handleTileLeave,
                        onClick: {
                            "PickAppsHero[tiles.map() > <div>.onClick]": ()=>openApp(t.id)
                        }["PickAppsHero[tiles.map() > <div>.onClick]"],
                        role: "button",
                        tabIndex: 0,
                        onKeyDown: {
                            "PickAppsHero[tiles.map() > <div>.onKeyDown]": (e_0)=>{
                                if (e_0.key === "Enter" || e_0.key === " ") {
                                    e_0.preventDefault();
                                    openApp(t.id);
                                }
                            }
                        }["PickAppsHero[tiles.map() > <div>.onKeyDown]"],
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AppTile, {
                            src: t.src,
                            alt: t.alt,
                            selected: selectedTiles.has(index_1)
                        }, void 0, false, {
                            fileName: "[project]/src/components/integration/integration.jsx",
                            lineNumber: 206,
                            columnNumber: 59
                        }, this)
                    }, t.id, false, {
                        fileName: "[project]/src/components/integration/integration.jsx",
                        lineNumber: 195,
                        columnNumber: 54
                    }, this)
            }["PickAppsHero[tiles.map()]"])
        }, void 0, false, {
            fileName: "[project]/src/components/integration/integration.jsx",
            lineNumber: 194,
            columnNumber: 11
        }, this);
        $[14] = selectedTiles;
        $[15] = t10;
    } else {
        t10 = $[15];
    }
    let t11;
    if ($[16] === Symbol.for("react.memo_cache_sentinel")) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
            className: "mx-auto max-w-[720px] text-[40px] leading-[1.05] sm:text-[46px] font-extrabold text-[#0D2AAE]",
            children: [
                "Pick your apps.",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                    fileName: "[project]/src/components/integration/integration.jsx",
                    lineNumber: 215,
                    columnNumber: 136
                }, this),
                "I'll sync them."
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/integration/integration.jsx",
            lineNumber: 215,
            columnNumber: 11
        }, this);
        $[16] = t11;
    } else {
        t11 = $[16];
    }
    let t12;
    if ($[17] === Symbol.for("react.memo_cache_sentinel")) {
        t12 = [
            "group relative inline-flex items-center",
            "rounded-full bg-white/90",
            "border border-black/10",
            "pl-9 pr-4 py-1.5",
            "text-sm font-semibold text-black/70",
            "hover:bg-white transition",
            "mt-8",
            "w-fit"
        ];
        $[17] = t12;
    } else {
        t12 = $[17];
    }
    let t13;
    let t14;
    if ($[18] === Symbol.for("react.memo_cache_sentinel")) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "absolute left-1 top-1/2 -translate-y-1/2 grid h-7 w-7 place-items-center transition",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$md$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MdSync"], {
                size: 18
            }, void 0, false, {
                fileName: "[project]/src/components/integration/integration.jsx",
                lineNumber: 230,
                columnNumber: 113
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/integration/integration.jsx",
            lineNumber: 230,
            columnNumber: 11
        }, this);
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: "Sync Apps"
        }, void 0, false, {
            fileName: "[project]/src/components/integration/integration.jsx",
            lineNumber: 231,
            columnNumber: 11
        }, this);
        $[18] = t13;
        $[19] = t14;
    } else {
        t13 = $[18];
        t14 = $[19];
    }
    let t15;
    if ($[20] !== syncSelectedApps) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative z-40 flex min-h-screen items-center justify-center px-6 pointer-events-none",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center pointer-events-auto",
                children: [
                    t11,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: syncSelectedApps,
                        className: t12.join(" "),
                        children: [
                            t13,
                            t14
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/integration/integration.jsx",
                        lineNumber: 240,
                        columnNumber: 167
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/integration/integration.jsx",
                lineNumber: 240,
                columnNumber: 113
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/integration/integration.jsx",
            lineNumber: 240,
            columnNumber: 11
        }, this);
        $[20] = syncSelectedApps;
        $[21] = t15;
    } else {
        t15 = $[21];
    }
    let t16;
    if ($[22] !== t10 || $[23] !== t15 || $[24] !== t9) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
            className: "relative min-h-screen overflow-hidden",
            onMouseMove: handleMouseMove,
            children: [
                t8,
                t9,
                t10,
                t15
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/integration/integration.jsx",
            lineNumber: 248,
            columnNumber: 11
        }, this);
        $[22] = t10;
        $[23] = t15;
        $[24] = t9;
        $[25] = t16;
    } else {
        t16 = $[25];
    }
    return t16;
}
_s(PickAppsHero, "ho+uo+02rKRwql8HZDRNRQCH7+Q=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = PickAppsHero;
function _PickAppsHeroUseState() {
    return new Set();
}
function AppTile(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(12);
    if ($[0] !== "bc4d478ca01dc153a447604167fcec4cd72564e701ecde135b67da33ed764879") {
        for(let $i = 0; $i < 12; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "bc4d478ca01dc153a447604167fcec4cd72564e701ecde135b67da33ed764879";
    }
    const { src, alt, selected: t1 } = t0;
    const selected = t1 === undefined ? false : t1;
    let t2;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = [
            "relative grid place-items-center bg-white rounded-xl shadow-sm",
            "w-[88px] h-[88px]",
            "sm:w-[96px] sm:h-[96px]",
            "md:w-[72px] md:h-[72px]"
        ];
        $[1] = t2;
    } else {
        t2 = $[1];
    }
    const t3 = t2.join(" ");
    let t4;
    if ($[2] !== selected) {
        t4 = selected && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "absolute -right-1 -top-2 z-20",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$io5$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["IoCheckmarkCircle"], {
                size: 18,
                color: "#156e15ff"
            }, void 0, false, {
                fileName: "[project]/src/components/integration/integration.jsx",
                lineNumber: 285,
                columnNumber: 70
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/integration/integration.jsx",
            lineNumber: 285,
            columnNumber: 22
        }, this);
        $[2] = selected;
        $[3] = t4;
    } else {
        t4 = $[3];
    }
    let t5;
    if ($[4] !== src) {
        t5 = safe(src);
        $[4] = src;
        $[5] = t5;
    } else {
        t5 = $[5];
    }
    let t6;
    if ($[6] !== alt || $[7] !== t5) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative w-full h-full",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                src: t5,
                alt: alt,
                fill: true,
                priority: true,
                className: "object-contain p-4"
            }, void 0, false, {
                fileName: "[project]/src/components/integration/integration.jsx",
                lineNumber: 301,
                columnNumber: 50
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/integration/integration.jsx",
            lineNumber: 301,
            columnNumber: 10
        }, this);
        $[6] = alt;
        $[7] = t5;
        $[8] = t6;
    } else {
        t6 = $[8];
    }
    let t7;
    if ($[9] !== t4 || $[10] !== t6) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t3,
            children: [
                t4,
                t6
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/integration/integration.jsx",
            lineNumber: 310,
            columnNumber: 10
        }, this);
        $[9] = t4;
        $[10] = t6;
        $[11] = t7;
    } else {
        t7 = $[11];
    }
    return t7;
}
_c1 = AppTile;
var _c, _c1;
__turbopack_context__.k.register(_c, "PickAppsHero");
__turbopack_context__.k.register(_c1, "AppTile");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_a08ff8c1._.js.map