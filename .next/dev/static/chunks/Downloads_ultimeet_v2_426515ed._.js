(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/Downloads/ultimeet.v2/src/components/dashboard/StatCardsRow.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>StatCardsRow
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/icons/triangle-alert.js [app-client] (ecmascript) <export default as AlertTriangle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$list$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardList$3e$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/icons/clipboard-list.js [app-client] (ecmascript) <export default as ClipboardList>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardCheck$3e$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/icons/clipboard-check.js [app-client] (ecmascript) <export default as ClipboardCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-client] (ecmascript) <export default as ArrowRight>");
"use client";
;
;
;
;
const Card = (t0)=>{
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(46);
    if ($[0] !== "2540a9b78a385970498192be95458c0bdf83d70e85cac9902e2b2a360d9f8d10") {
        for(let $i = 0; $i < 46; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "2540a9b78a385970498192be95458c0bdf83d70e85cac9902e2b2a360d9f8d10";
    }
    const { icon: Icon, title, desc, arrowBg: t1, cardBg: t2, showBorder: t3 } = t0;
    const arrowBg = t1 === undefined ? "#ffe4e6" : t1;
    const cardBg = t2 === undefined ? "#fff1f2" : t2;
    const showBorder = t3 === undefined ? true : t3;
    const t4 = showBorder ? "border border-black/5" : "border border-transparent";
    let t5;
    if ($[1] !== t4) {
        t5 = [
            "group relative rounded-xl",
            "p-3 sm:p-4 lg:p-5",
            "shadow-[0_10px_30px_rgba(0,0,0,0.04)]",
            "transition-all duration-200",
            t4,
            "overflow-hidden",
            "h-auto"
        ];
        $[1] = t4;
        $[2] = t5;
    } else {
        t5 = $[2];
    }
    const t6 = t5.join(" ");
    let t7;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = {
            backgroundColor: "#FFFFFF"
        };
        $[3] = t7;
    } else {
        t7 = $[3];
    }
    let t8;
    if ($[4] !== cardBg) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "pointer-events-none absolute inset-0 rounded-lg opacity-0 transition-opacity duration-200 group-hover:opacity-100",
            style: {
                backgroundColor: cardBg
            }
        }, void 0, false, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/StatCardsRow.jsx",
            lineNumber: 46,
            columnNumber: 10
        }, ("TURBOPACK compile-time value", void 0));
        $[4] = cardBg;
        $[5] = t8;
    } else {
        t8 = $[5];
    }
    let t9;
    if ($[6] !== showBorder) {
        t9 = showBorder && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "pointer-events-none absolute inset-0 rounded-lg opacity-0 transition-opacity duration-200 group-hover:opacity-100",
            style: {
                boxShadow: "inset 0 0 0 1px rgba(239,68,68,0.35)"
            }
        }, void 0, false, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/StatCardsRow.jsx",
            lineNumber: 56,
            columnNumber: 24
        }, ("TURBOPACK compile-time value", void 0));
        $[6] = showBorder;
        $[7] = t9;
    } else {
        t9 = $[7];
    }
    let t10;
    if ($[8] === Symbol.for("react.memo_cache_sentinel")) {
        t10 = [
            "absolute inset-0",
            "transition-all duration-200",
            "opacity-100 scale-100",
            "group-hover:opacity-0 group-hover:scale-95"
        ];
        $[8] = t10;
    } else {
        t10 = $[8];
    }
    let t11;
    if ($[9] !== Icon) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t10.join(" "),
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                    size: 26,
                    className: "text-[#3b82f6] sm:hidden"
                }, void 0, false, {
                    fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/StatCardsRow.jsx",
                    lineNumber: 73,
                    columnNumber: 42
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                    size: 30,
                    className: "text-[#3b82f6] hidden sm:block"
                }, void 0, false, {
                    fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/StatCardsRow.jsx",
                    lineNumber: 73,
                    columnNumber: 97
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/StatCardsRow.jsx",
            lineNumber: 73,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0));
        $[9] = Icon;
        $[10] = t11;
    } else {
        t11 = $[10];
    }
    let t12;
    if ($[11] === Symbol.for("react.memo_cache_sentinel")) {
        t12 = [
            "absolute inset-0",
            "opacity-0 translate-y-0.5",
            "transition-all duration-200",
            "group-hover:opacity-100 group-hover:translate-y-0"
        ];
        $[11] = t12;
    } else {
        t12 = $[11];
    }
    let t13;
    if ($[12] !== title) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "font-semibold text-[13px] sm:text-[14px] text-black leading-5",
            children: title
        }, void 0, false, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/StatCardsRow.jsx",
            lineNumber: 88,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0));
        $[12] = title;
        $[13] = t13;
    } else {
        t13 = $[13];
    }
    let t14;
    if ($[14] !== desc) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "text-[11px] sm:text-[12px] text-black/50 mt-1 leading-4 line-clamp-2 sm:line-clamp-1",
            children: desc
        }, void 0, false, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/StatCardsRow.jsx",
            lineNumber: 96,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0));
        $[14] = desc;
        $[15] = t14;
    } else {
        t14 = $[15];
    }
    let t15;
    if ($[16] !== t13 || $[17] !== t14) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t12.join(" "),
            children: [
                t13,
                t14
            ]
        }, void 0, true, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/StatCardsRow.jsx",
            lineNumber: 104,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0));
        $[16] = t13;
        $[17] = t14;
        $[18] = t15;
    } else {
        t15 = $[18];
    }
    let t16;
    if ($[19] !== t11 || $[20] !== t15) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative mb-2 min-h-[28px] sm:min-h-[32px]",
            children: [
                t11,
                t15
            ]
        }, void 0, true, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/StatCardsRow.jsx",
            lineNumber: 113,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0));
        $[19] = t11;
        $[20] = t15;
        $[21] = t16;
    } else {
        t16 = $[21];
    }
    let t17;
    if ($[22] === Symbol.for("react.memo_cache_sentinel")) {
        t17 = [
            "font-semibold text-[13px] sm:text-[14px] text-black leading-5",
            "transition-opacity duration-200",
            "group-hover:opacity-0"
        ];
        $[22] = t17;
    } else {
        t17 = $[22];
    }
    let t18;
    if ($[23] !== title) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t17.join(" "),
            children: title
        }, void 0, false, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/StatCardsRow.jsx",
            lineNumber: 129,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0));
        $[23] = title;
        $[24] = t18;
    } else {
        t18 = $[24];
    }
    let t19;
    if ($[25] === Symbol.for("react.memo_cache_sentinel")) {
        t19 = [
            "text-[11px] sm:text-[12px] text-black/50 leading-4",
            "line-clamp-2 sm:line-clamp-1",
            "transition-opacity duration-200",
            "opacity-100",
            "group-hover:opacity-0"
        ];
        $[25] = t19;
    } else {
        t19 = $[25];
    }
    let t20;
    if ($[26] !== desc) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t19.join(" "),
            children: desc
        }, void 0, false, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/StatCardsRow.jsx",
            lineNumber: 144,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0));
        $[26] = desc;
        $[27] = t20;
    } else {
        t20 = $[27];
    }
    let t21;
    if ($[28] === Symbol.for("react.memo_cache_sentinel")) {
        t21 = [
            "absolute left-0 -top-3",
            "flex items-center",
            "opacity-0 translate-y-1",
            "transition-all duration-200",
            "group-hover:opacity-100 group-hover:translate-y-0"
        ];
        $[28] = t21;
    } else {
        t21 = $[28];
    }
    let t22;
    if ($[29] !== arrowBg) {
        t22 = {
            backgroundColor: arrowBg
        };
        $[29] = arrowBg;
        $[30] = t22;
    } else {
        t22 = $[30];
    }
    let t23;
    if ($[31] === Symbol.for("react.memo_cache_sentinel")) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
            size: 16
        }, void 0, false, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/StatCardsRow.jsx",
            lineNumber: 169,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0));
        $[31] = t23;
    } else {
        t23 = $[31];
    }
    let t24;
    if ($[32] !== t22) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t21.join(" "),
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "inline-flex items-center justify-center h-8 w-8 rounded-md text-white",
                style: t22,
                children: t23
            }, void 0, false, {
                fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/StatCardsRow.jsx",
                lineNumber: 176,
                columnNumber: 42
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/StatCardsRow.jsx",
            lineNumber: 176,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0));
        $[32] = t22;
        $[33] = t24;
    } else {
        t24 = $[33];
    }
    let t25;
    if ($[34] !== t20 || $[35] !== t24) {
        t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mt-1 relative",
            children: [
                t20,
                t24
            ]
        }, void 0, true, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/StatCardsRow.jsx",
            lineNumber: 184,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0));
        $[34] = t20;
        $[35] = t24;
        $[36] = t25;
    } else {
        t25 = $[36];
    }
    let t26;
    if ($[37] !== t16 || $[38] !== t18 || $[39] !== t25) {
        t26 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative",
            children: [
                t16,
                t18,
                t25
            ]
        }, void 0, true, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/StatCardsRow.jsx",
            lineNumber: 193,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0));
        $[37] = t16;
        $[38] = t18;
        $[39] = t25;
        $[40] = t26;
    } else {
        t26 = $[40];
    }
    let t27;
    if ($[41] !== t26 || $[42] !== t6 || $[43] !== t8 || $[44] !== t9) {
        t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t6,
            style: t7,
            children: [
                t8,
                t9,
                t26
            ]
        }, void 0, true, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/StatCardsRow.jsx",
            lineNumber: 203,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0));
        $[41] = t26;
        $[42] = t6;
        $[43] = t8;
        $[44] = t9;
        $[45] = t27;
    } else {
        t27 = $[45];
    }
    return t27;
};
_c = Card;
function StatCardsRow() {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(4);
    if ($[0] !== "2540a9b78a385970498192be95458c0bdf83d70e85cac9902e2b2a360d9f8d10") {
        for(let $i = 0; $i < 4; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "2540a9b78a385970498192be95458c0bdf83d70e85cac9902e2b2a360d9f8d10";
    }
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = [
            {
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"],
                title: "Design handoff clarification",
                desc: "Confirm hover behavior: scale or shadow?",
                arrowBg: "#db7278ff",
                cardBg: "#fff1f2",
                showBorder: true
            },
            {
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$list$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardList$3e$__["ClipboardList"],
                title: "UX improvement suggestion",
                desc: "Users hesitate on pricing. Try simplifying plans.",
                arrowBg: "#476FFF",
                cardBg: "#FFFFFF",
                showBorder: false
            },
            {
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardCheck$3e$__["ClipboardCheck"],
                title: "Homepage hero needs revision",
                desc: "Hero looks strong, but CTA needs more contrast.",
                arrowBg: "#476FFF",
                cardBg: "#FFFFFF",
                showBorder: false
            }
        ];
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    const cards = t0;
    let t1;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = [
            "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
            "gap-3 sm:gap-4 lg:gap-5"
        ];
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    let t2;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t1.join(" "),
            children: cards.map(_StatCardsRowCardsMap)
        }, void 0, false, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/StatCardsRow.jsx",
            lineNumber: 260,
            columnNumber: 10
        }, this);
        $[3] = t2;
    } else {
        t2 = $[3];
    }
    return t2;
}
_c1 = StatCardsRow;
function _StatCardsRowCardsMap(c) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Card, {
        ...c
    }, c.title, false, {
        fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/StatCardsRow.jsx",
        lineNumber: 268,
        columnNumber: 10
    }, this);
}
var _c, _c1;
__turbopack_context__.k.register(_c, "Card");
__turbopack_context__.k.register(_c1, "StatCardsRow");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/ultimeet.v2/src/components/dashboard/DecisionsSection.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>DecisionCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/icons/zap.js [app-client] (ecmascript) <export default as Zap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$react$2d$icons$2f$md$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/react-icons/md/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$src$2f$components$2f$dashboard$2f$SidebarContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/src/components/dashboard/SidebarContext.jsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
// import React from "react";
// import { Zap } from "lucide-react";
// const DecisionCard = ({ title, desc, number }) => {
//   return (
//     <div className="relative" >
//       {/* MAIN CARD BACKGROUND */}
//       <div
//         className="absolute  overflow-hidden"
//       >
//         {/* Gray background shapes */}
//       <div
//   className="
//     absolute top-0 -left-20
//     bg-[#FFF]
//     rounded-t-[12px]
//     overflow-visible
//     relative
//     before:content-['']
//     before:absolute
//     before:top-0
//     before:-right-10
//     before:w-[71px]
//     before:h-[43px]
//     before:bg-[#000]
//     before:rounded-bl-[22px]
//   "
//   style={{
//     width: "516.86px",
//     height: "43.7px",
//   }}
// />
//         <div
//           className="absolute top-[42.81px] left-0"
//           style={{
//             width: '565px',
//             height: '155.19px',
//             background: '#ffffffff',
//             borderRadius: '0px 22px 22px 22px'
//           }}
//         />
//         {/* CARD CONTENT */}
//         <div className="relative p-[27px_24px] w-full h-full flex flex-col gap-[10px] z-10">
//           {/* Title and description */}
//           <div className="flex flex-col gap-[8px]">
//             <div
//               className="font-semibold text-[#131313]"
//               style={{
//                 fontFamily: "'Inter', sans-serif",
//                 fontSize: '20px',
//                 lineHeight: '24px'
//               }}
//             >
//               {title}
//             </div>
//             <div
//               className="font-normal text-[#5A5A59]"
//               style={{
//                 fontFamily: "'Inter', sans-serif",
//                 fontSize: '16px',
//                 lineHeight: '19px',
//                 width: '517px'
//               }}
//             >
//               {desc}
//             </div>
//           </div>
//           {/* Bottom section */}
//           <div className="flex justify-between items-center mt-[26px]">
//             {/* Blue icon circle */}
//             <div
//               className="flex items-center justify-center bg-[#3452FF] rounded-[24px]"
//               style={{ width: '48px', height: '48px' }}
//             >
//               <Zap size={24} className="text-white" />
//             </div>
//             {/* Number */}
//             <div
//               className="font-normal text-[#5A5A59]"
//               style={{
//                 fontFamily: "'Acme', sans-serif",
//                 fontSize: '32px',
//                 lineHeight: '41px'
//               }}
//             >
//               {number}
//             </div>
//           </div>
//         </div>
//         {/* TOP-RIGHT BUTTON */}
//         <button
//           className="absolute top-0 right-0 flex justify-center items-center bg-white
//          rounded-[66px] z-20"
//           style={{
//             width: '71px',
//             height: '36px',
//             left: '494px'
//           }}
//           aria-label="Open"
//         >
//           <div className="w-4 h-4 relative">
//             {/* Custom arrow icon */}
//             <div
//               className="absolute border-[1.5px] border-[#131313]"
//               style={{
//                 left: '44.19%',
//                 right: '-19.19%',
//                 top: '44.19%',
//                 bottom: '55.81%',
//                 transform: 'rotate(-45deg)'
//               }}
//             />
//             <div
//               className="absolute border-[1.5px] border-[#131313]"
//               style={{
//                 left: '50.09%',
//                 right: '16.58%',
//                 top: '20.62%',
//                 bottom: '12.71%',
//                 transform: 'rotate(-45deg)'
//               }}
//             />
//           </div>
//         </button>
//       </div>
//     </div>
//   );
// };
// export default function DecisionsSection() {
//   return (
//     <section className="mt-8">
//       <h2
//         className="font-bold uppercase text-black mb-3"
//         style={{
//           fontFamily: "'Inter', sans-serif",
//           fontSize: '24px',
//           lineHeight: '29px',
//           width: 'auto',
//         }}
//       >
//         DECISIONS TO CONSIDER THIS WEEK
//       </h2>
//       <div
//         className="flex"
//         style={{
//           gap: '27px',
//           width: '1155px',
//           height: '200px'
//         }}
//       >
//         <DecisionCard
//           title="Security Timing"
//           desc="Do we need to involve security earlier in mid-market deals to prevent late-stage stalls?"
//           number="01"
//         />
//         <DecisionCard
//           title="Pipeline Confidence"
//           desc="Do we need to involve security earlier in mid-market deals to prevent late-stage stalls?"
//           number="02"
//         />
//       </div>
//     </section>
//   );
// }
"use client";
;
;
;
;
;
const items = [
    {
        title: "Security Timing",
        desc: "Do we need to involve security earlier in mid-market deals to prevent late-stage stalls?",
        no: "01"
    },
    {
        title: "Security Timing",
        desc: "Do we need to involve security earlier in mid-market deals to prevent late-stage stalls?",
        no: "02"
    }
];
function DecisionCard() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(6);
    if ($[0] !== "c0ad3eb8796c28551badaa96a24382d5f7f0f06e1c4a7a93f3528b66656342ba") {
        for(let $i = 0; $i < 6; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "c0ad3eb8796c28551badaa96a24382d5f7f0f06e1c4a7a93f3528b66656342ba";
    }
    const { collapsed } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$src$2f$components$2f$dashboard$2f$SidebarContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSidebar"])();
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
            className: "text-[18px] font-bold uppercase",
            children: "Decisions to consider this week"
        }, void 0, false, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/DecisionsSection.jsx",
            lineNumber: 203,
            columnNumber: 10
        }, this);
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    let t1;
    if ($[2] !== collapsed) {
        t1 = items.map({
            "DecisionCard[items.map()]": (it)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                    className: [
                        "group relative overflow-hidden rounded-2xl w-full",
                        "bg-white md:bg-transparent",
                        "shadow-sm md:shadow-none",
                        "border border-black/5 md:border-transparent",
                        "min-h-[170px] sm:min-h-[180px]"
                    ].join(" "),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                            src: "/images/Union.png",
                            alt: "",
                            className: "absolute inset-0 w-full h-full transition-transform duration-300 group-hover:scale-[1.02]"
                        }, void 0, false, {
                            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/DecisionsSection.jsx",
                            lineNumber: 211,
                            columnNumber: 278
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative z-20 flex flex-col justify-between h-full p-5 pr-16",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-start gap-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "min-w-0",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "text-[15px] font-semibold text-black",
                                                    children: it.title
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/DecisionsSection.jsx",
                                                    lineNumber: 211,
                                                    columnNumber: 561
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "mt-1 text-[13px] leading-5 text-[#5A5A59] break-words",
                                                    children: it.desc
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/DecisionsSection.jsx",
                                                    lineNumber: 211,
                                                    columnNumber: 629
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/DecisionsSection.jsx",
                                            lineNumber: 211,
                                            columnNumber: 536
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: [
                                                "text-xl absolute z-20 top-0 right-0",
                                                "rounded-full py-[5.5px] flex items-center justify-center",
                                                "bg-white text-black",
                                                "transition-colors duration-200",
                                                "group-hover:bg-black group-hover:text-white",
                                                collapsed ? "px-7" : "px-[22px]"
                                            ].join(" "),
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$react$2d$icons$2f$md$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MdArrowOutward"], {}, void 0, false, {
                                                fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/DecisionsSection.jsx",
                                                lineNumber: 211,
                                                columnNumber: 982
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/DecisionsSection.jsx",
                                            lineNumber: 211,
                                            columnNumber: 717
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/DecisionsSection.jsx",
                                    lineNumber: 211,
                                    columnNumber: 496
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-4 flex items-center justify-between",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-[#3452FF] p-3 rounded-full shrink-0",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__["Zap"], {
                                                size: 20,
                                                className: "text-white"
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/DecisionsSection.jsx",
                                                lineNumber: 211,
                                                columnNumber: 1124
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/DecisionsSection.jsx",
                                            lineNumber: 211,
                                            columnNumber: 1068
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-[28px] text-[#5A5A59] font-medium shrink-0",
                                            children: it.no
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/DecisionsSection.jsx",
                                            lineNumber: 211,
                                            columnNumber: 1170
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/DecisionsSection.jsx",
                                    lineNumber: 211,
                                    columnNumber: 1012
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/DecisionsSection.jsx",
                            lineNumber: 211,
                            columnNumber: 418
                        }, this)
                    ]
                }, it.no, true, {
                    fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/DecisionsSection.jsx",
                    lineNumber: 211,
                    columnNumber: 42
                }, this)
        }["DecisionCard[items.map()]"]);
        $[2] = collapsed;
        $[3] = t1;
    } else {
        t1 = $[3];
    }
    let t2;
    if ($[4] !== t1) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "bg-[#f6f7fb]  ",
            children: [
                t0,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 w-full",
                    children: t1
                }, void 0, false, {
                    fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/DecisionsSection.jsx",
                    lineNumber: 220,
                    columnNumber: 50
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/DecisionsSection.jsx",
            lineNumber: 220,
            columnNumber: 10
        }, this);
        $[4] = t1;
        $[5] = t2;
    } else {
        t2 = $[5];
    }
    return t2;
}
_s(DecisionCard, "LjK9+QrAtaZLkUt035LfOpanG5k=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$src$2f$components$2f$dashboard$2f$SidebarContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSidebar"]
    ];
});
_c = DecisionCard;
var _c;
__turbopack_context__.k.register(_c, "DecisionCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AskAISection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/icons/send.js [app-client] (ecmascript) <export default as Send>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/next/navigation.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
/* Suggestion pill (Figma: Frame 784/783/782) */ const Suggestion = (t0)=>{
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(9);
    if ($[0] !== "20d55f0cf0fc59e4dc14ec203984d72476e4c186195125bd0d58fe4031b5cea5") {
        for(let $i = 0; $i < 9; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "20d55f0cf0fc59e4dc14ec203984d72476e4c186195125bd0d58fe4031b5cea5";
    }
    const { text, onClick } = t0;
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = [
            "box-border",
            "flex items-center justify-center",
            "px-[8.88281px] py-[8.88281px]",
            "gap-[8.88px]",
            "bg-[rgba(255,255,255,0.5)]",
            "border border-white",
            "rounded-[7.10625px]",
            "text-left",
            "hover:bg-white/70 transition",
            "w-full sm:w-[261.15px]",
            "min-h-[33.77px] sm:min-h-[49.77px]"
        ];
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    let t2;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = {
            borderWidth: "0.888281px"
        };
        $[2] = t2;
    } else {
        t2 = $[2];
    }
    let t3;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = {
            fontFamily: "'DM Sans', ui-sans-serif, system-ui"
        };
        $[3] = t3;
    } else {
        t3 = $[3];
    }
    let t4;
    if ($[4] !== text) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-[#160211] text-[12.4359px] leading-[16px]",
            style: t3,
            children: text
        }, void 0, false, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
            lineNumber: 48,
            columnNumber: 10
        }, ("TURBOPACK compile-time value", void 0));
        $[4] = text;
        $[5] = t4;
    } else {
        t4 = $[5];
    }
    let t5;
    if ($[6] !== onClick || $[7] !== t4) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            onClick: onClick,
            className: t1.join(" "),
            style: t2,
            children: t4
        }, void 0, false, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
            lineNumber: 56,
            columnNumber: 10
        }, ("TURBOPACK compile-time value", void 0));
        $[6] = onClick;
        $[7] = t4;
        $[8] = t5;
    } else {
        t5 = $[8];
    }
    return t5;
};
_c = Suggestion;
function AskAISection(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(38);
    if ($[0] !== "20d55f0cf0fc59e4dc14ec203984d72476e4c186195125bd0d58fe4031b5cea5") {
        for(let $i = 0; $i < 38; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "20d55f0cf0fc59e4dc14ec203984d72476e4c186195125bd0d58fe4031b5cea5";
    }
    const { orbSrc: t1, orbAlt: t2, orbHref: t3 } = t0;
    const orbSrc = t1 === undefined ? "/images/246de995d31d3c2b14e654c3afcc7762b6dbfae5.png" : t1;
    const orbAlt = t2 === undefined ? "AI" : t2;
    const orbHref = t3 === undefined ? "/MarketWaveGraph" : t3;
    const [value, setValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    let t4;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = [
            "What can I ask you to do?",
            "Which one of my projects is performing the best?",
            "What projects should I be concerned about right now?"
        ];
        $[1] = t4;
    } else {
        t4 = $[1];
    }
    const suggestions = t4;
    let t5;
    if ($[2] !== orbHref || $[3] !== router) {
        t5 = ({
            "AskAISection[handleOrbClick]": ()=>router.push(orbHref)
        })["AskAISection[handleOrbClick]"];
        $[2] = orbHref;
        $[3] = router;
        $[4] = t5;
    } else {
        t5 = $[4];
    }
    const handleOrbClick = t5;
    let t6;
    if ($[5] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = [
            "relative overflow-hidden bg-white",
            "rounded-[28.425px]",
            "border border-black/5",
            "mx-auto",
            "w-full",
            "lg:w-[1155px] lg:h-[373px]",
            "min-h-[360px]",
            "px-4 sm:px-6 lg:px-0",
            "py-5 lg:py-0"
        ];
        $[5] = t6;
    } else {
        t6 = $[5];
    }
    let t7;
    if ($[6] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = {
            width: "483.22px",
            height: "335.67px",
            left: "338px",
            top: "150px"
        };
        $[6] = t7;
    } else {
        t7 = $[6];
    }
    let t8;
    if ($[7] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute",
            style: {
                width: "248.72px",
                height: "202.56px",
                left: "calc(50% - 248.72px/2 + 119.37px)",
                top: "150px",
                background: "#89BCFF",
                filter: "blur(133.242px)"
            }
        }, void 0, false, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
            lineNumber: 124,
            columnNumber: 10
        }, this);
        $[7] = t8;
    } else {
        t8 = $[7];
    }
    let t9;
    if ($[8] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "pointer-events-none absolute opacity-50",
            style: t7,
            children: [
                t8,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "absolute",
                    style: {
                        width: "367.75px",
                        height: "299.5px",
                        left: "calc(50% - 367.75px/2 - 55.63px)",
                        top: "186.17px",
                        background: "#FF86E1",
                        filter: "blur(222.07px)"
                    }
                }, void 0, false, {
                    fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
                    lineNumber: 138,
                    columnNumber: 82
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
            lineNumber: 138,
            columnNumber: 10
        }, this);
        $[8] = t9;
    } else {
        t9 = $[8];
    }
    let t10;
    if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
        t10 = [
            "w-12 h-12 rounded-full object-cover",
            "shadow-[0_8px_18px_rgba(0,0,0,0.10)]",
            "hover:scale-[1.04] active:scale-[0.98] transition"
        ];
        $[9] = t10;
    } else {
        t10 = $[9];
    }
    let t11;
    if ($[10] !== orbAlt || $[11] !== orbSrc) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
            src: orbSrc,
            alt: orbAlt,
            draggable: false,
            className: t10.join(" ")
        }, void 0, false, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
            lineNumber: 159,
            columnNumber: 11
        }, this);
        $[10] = orbAlt;
        $[11] = orbSrc;
        $[12] = t11;
    } else {
        t11 = $[12];
    }
    let t12;
    if ($[13] !== handleOrbClick || $[14] !== t11) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            onClick: handleOrbClick,
            "aria-label": "Open AI",
            className: "absolute right-5 top-5 lg:right-6 lg:top-1/2 lg:-translate-y-1/2 z-20",
            children: t11
        }, void 0, false, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
            lineNumber: 168,
            columnNumber: 11
        }, this);
        $[13] = handleOrbClick;
        $[14] = t11;
        $[15] = t12;
    } else {
        t12 = $[15];
    }
    let t13;
    if ($[16] === Symbol.for("react.memo_cache_sentinel")) {
        t13 = [
            "absolute left-1/2 -translate-x-1/2",
            "flex flex-col items-center gap-[10px]",
            "z-10",
            "top-7 lg:top-[66px]"
        ];
        $[16] = t13;
    } else {
        t13 = $[16];
    }
    let t14;
    if ($[17] === Symbol.for("react.memo_cache_sentinel")) {
        t14 = {
            width: "363.31px",
            height: "72.6px"
        };
        $[17] = t14;
    } else {
        t14 = $[17];
    }
    let t15;
    if ($[18] === Symbol.for("react.memo_cache_sentinel")) {
        t15 = {
            width: "31.98px",
            height: "33.6px"
        };
        $[18] = t15;
    } else {
        t15 = $[18];
    }
    let t16;
    if ($[19] === Symbol.for("react.memo_cache_sentinel")) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative",
            style: t15,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "absolute rounded-sm",
                style: {
                    width: "18.65px",
                    height: "18.65px",
                    left: "165.66px",
                    top: "14.95px",
                    background: "#160211",
                    display: "none"
                }
            }, void 0, false, {
                fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
                lineNumber: 204,
                columnNumber: 49
            }, this)
        }, void 0, false, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
            lineNumber: 204,
            columnNumber: 11
        }, this);
        $[19] = t16;
    } else {
        t16 = $[19];
    }
    let t17;
    let t18;
    if ($[20] === Symbol.for("react.memo_cache_sentinel")) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t13.join(" "),
            style: t14,
            children: [
                t16,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-center text-[#160211]",
                    style: {
                        fontFamily: "'Manrope', ui-sans-serif, system-ui",
                        fontWeight: 400,
                        fontSize: "21.3187px",
                        lineHeight: "29px",
                        width: "363.31px"
                    },
                    children: "Ask our AI anything"
                }, void 0, false, {
                    fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
                    lineNumber: 219,
                    columnNumber: 59
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
            lineNumber: 219,
            columnNumber: 11
        }, this);
        t18 = [
            "absolute left-1/2 -translate-x-1/2",
            "flex flex-col items-center",
            "gap-[34px]",
            "z-10",
            "px-0",
            "top-[120px] lg:top-[184px]",
            "w-[92%] sm:w-[95%] lg:w-[977px]"
        ];
        $[20] = t17;
        $[21] = t18;
    } else {
        t17 = $[20];
        t18 = $[21];
    }
    let t19;
    if ($[22] === Symbol.for("react.memo_cache_sentinel")) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-full text-[#56637E]",
            style: {
                fontFamily: "'Manrope', ui-sans-serif, system-ui",
                fontWeight: 700,
                fontSize: "12.4359px",
                lineHeight: "17px"
            },
            children: "Suggestions on what to ask Our AI"
        }, void 0, false, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
            lineNumber: 235,
            columnNumber: 11
        }, this);
        $[22] = t19;
    } else {
        t19 = $[22];
    }
    let t20;
    let t21;
    if ($[23] === Symbol.for("react.memo_cache_sentinel")) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-full flex flex-col items-start gap-[14px]",
            children: [
                t19,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-full flex flex-col sm:flex-row items-stretch sm:items-start gap-3",
                    children: suggestions.map({
                        "AskAISection[suggestions.map()]": (s, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Suggestion, {
                                text: s,
                                onClick: {
                                    "AskAISection[suggestions.map() > <Suggestion>.onClick]": ()=>setValue(s)
                                }["AskAISection[suggestions.map() > <Suggestion>.onClick]"]
                            }, idx, false, {
                                fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
                                lineNumber: 249,
                                columnNumber: 58
                            }, this)
                    }["AskAISection[suggestions.map()]"])
                }, void 0, false, {
                    fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
                    lineNumber: 248,
                    columnNumber: 77
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
            lineNumber: 248,
            columnNumber: 11
        }, this);
        t21 = [
            "w-full",
            "box-border",
            "flex items-center justify-between",
            "gap-[8.88px]",
            "bg-white",
            "rounded-[7.10625px]",
            "px-[12px]"
        ];
        $[23] = t20;
        $[24] = t21;
    } else {
        t20 = $[23];
        t21 = $[24];
    }
    let t22;
    if ($[25] === Symbol.for("react.memo_cache_sentinel")) {
        t22 = {
            height: "49.74px",
            border: "0.888281px solid rgba(22, 2, 17, 0.3)"
        };
        $[25] = t22;
    } else {
        t22 = $[25];
    }
    let t23;
    if ($[26] === Symbol.for("react.memo_cache_sentinel")) {
        t23 = ({
            "AskAISection[<input>.onChange]": (e)=>setValue(e.target.value)
        })["AskAISection[<input>.onChange]"];
        $[26] = t23;
    } else {
        t23 = $[26];
    }
    let t24;
    if ($[27] === Symbol.for("react.memo_cache_sentinel")) {
        t24 = [
            "flex-1 bg-transparent outline-none",
            "text-[#56637E]",
            "placeholder:text-[#56637E]"
        ];
        $[27] = t24;
    } else {
        t24 = $[27];
    }
    let t25;
    if ($[28] === Symbol.for("react.memo_cache_sentinel")) {
        t25 = {
            fontFamily: "'Manrope', ui-sans-serif, system-ui",
            fontWeight: 400,
            fontSize: "12.4359px",
            lineHeight: "17px"
        };
        $[28] = t25;
    } else {
        t25 = $[28];
    }
    let t26;
    if ($[29] !== value) {
        t26 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
            value: value,
            onChange: t23,
            placeholder: "Ask me anything about your projects",
            className: t24.join(" "),
            style: t25
        }, void 0, false, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
            lineNumber: 300,
            columnNumber: 11
        }, this);
        $[29] = value;
        $[30] = t26;
    } else {
        t26 = $[30];
    }
    let t27;
    if ($[31] === Symbol.for("react.memo_cache_sentinel")) {
        t27 = {
            width: "31.98px",
            height: "31.98px"
        };
        $[31] = t27;
    } else {
        t27 = $[31];
    }
    let t28;
    if ($[32] === Symbol.for("react.memo_cache_sentinel")) {
        t28 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            className: "grid place-items-center",
            "aria-label": "Send",
            style: t27,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__["Send"], {
                size: 18,
                style: {
                    color: "rgba(69, 98, 136, 0.5)"
                }
            }, void 0, false, {
                fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
                lineNumber: 318,
                columnNumber: 99
            }, this)
        }, void 0, false, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
            lineNumber: 318,
            columnNumber: 11
        }, this);
        $[32] = t28;
    } else {
        t28 = $[32];
    }
    let t29;
    if ($[33] !== t26) {
        t29 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t18.join(" "),
            children: [
                t20,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: t21.join(" "),
                    style: t22,
                    children: [
                        t26,
                        t28
                    ]
                }, void 0, true, {
                    fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
                    lineNumber: 327,
                    columnNumber: 47
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
            lineNumber: 327,
            columnNumber: 11
        }, this);
        $[33] = t26;
        $[34] = t29;
    } else {
        t29 = $[34];
    }
    let t30;
    if ($[35] !== t12 || $[36] !== t29) {
        t30 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "relative w-full",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: t6.join(" "),
                children: [
                    t9,
                    t12,
                    t17,
                    t29
                ]
            }, void 0, true, {
                fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
                lineNumber: 335,
                columnNumber: 48
            }, this)
        }, void 0, false, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
            lineNumber: 335,
            columnNumber: 11
        }, this);
        $[35] = t12;
        $[36] = t29;
        $[37] = t30;
    } else {
        t30 = $[37];
    }
    return t30;
}
_s(AskAISection, "kbYtuRZP8nv0OH/MTcswQrdzLCE=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c1 = AskAISection;
var _c, _c1;
__turbopack_context__.k.register(_c, "Suggestion");
__turbopack_context__.k.register(_c1, "AskAISection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/shared/src/utils.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "hasA11yProp",
    ()=>hasA11yProp,
    "mergeClasses",
    ()=>mergeClasses,
    "toCamelCase",
    ()=>toCamelCase,
    "toKebabCase",
    ()=>toKebabCase,
    "toPascalCase",
    ()=>toPascalCase
]);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const toKebabCase = (string)=>string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const toCamelCase = (string)=>string.replace(/^([A-Z])|[\s-_]+(\w)/g, (match, p1, p2)=>p2 ? p2.toUpperCase() : p1.toLowerCase());
const toPascalCase = (string)=>{
    const camelCase = toCamelCase(string);
    return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};
const mergeClasses = (...classes)=>classes.filter((className, index, array)=>{
        return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
    }).join(" ").trim();
const hasA11yProp = (props)=>{
    for(const prop in props){
        if (prop.startsWith("aria-") || prop === "role" || prop === "title") {
            return true;
        }
    }
};
;
 //# sourceMappingURL=utils.js.map
}),
"[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/defaultAttributes.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>defaultAttributes
]);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var defaultAttributes = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
};
;
 //# sourceMappingURL=defaultAttributes.js.map
}),
"[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/Icon.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Icon
]);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$defaultAttributes$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/defaultAttributes.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/shared/src/utils.js [app-client] (ecmascript)");
;
;
;
const Icon = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(({ color = "currentColor", size = 24, strokeWidth = 2, absoluteStrokeWidth, className = "", children, iconNode, ...rest }, ref)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createElement"])("svg", {
        ref,
        ...__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$defaultAttributes$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        width: size,
        height: size,
        stroke: color,
        strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mergeClasses"])("lucide", className),
        ...!children && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hasA11yProp"])(rest) && {
            "aria-hidden": "true"
        },
        ...rest
    }, [
        ...iconNode.map(([tag, attrs])=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createElement"])(tag, attrs)),
        ...Array.isArray(children) ? children : [
            children
        ]
    ]));
;
 //# sourceMappingURL=Icon.js.map
}),
"[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>createLucideIcon
]);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/shared/src/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/Icon.js [app-client] (ecmascript)");
;
;
;
const createLucideIcon = (iconName, iconNode)=>{
    const Component = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(({ className, ...props }, ref)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createElement"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            ref,
            iconNode,
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mergeClasses"])(`lucide-${(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toKebabCase"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toPascalCase"])(iconName))}`, `lucide-${iconName}`, className),
            ...props
        }));
    Component.displayName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toPascalCase"])(iconName);
    return Component;
};
;
 //# sourceMappingURL=createLucideIcon.js.map
}),
"[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/icons/triangle-alert.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "__iconNode",
    ()=>__iconNode,
    "default",
    ()=>TriangleAlert
]);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const __iconNode = [
    [
        "path",
        {
            d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
            key: "wmoenq"
        }
    ],
    [
        "path",
        {
            d: "M12 9v4",
            key: "juzpu7"
        }
    ],
    [
        "path",
        {
            d: "M12 17h.01",
            key: "p32p05"
        }
    ]
];
const TriangleAlert = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("triangle-alert", __iconNode);
;
 //# sourceMappingURL=triangle-alert.js.map
}),
"[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/icons/triangle-alert.js [app-client] (ecmascript) <export default as AlertTriangle>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AlertTriangle",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/icons/triangle-alert.js [app-client] (ecmascript)");
}),
"[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/icons/clipboard-list.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "__iconNode",
    ()=>__iconNode,
    "default",
    ()=>ClipboardList
]);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const __iconNode = [
    [
        "rect",
        {
            width: "8",
            height: "4",
            x: "8",
            y: "2",
            rx: "1",
            ry: "1",
            key: "tgr4d6"
        }
    ],
    [
        "path",
        {
            d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
            key: "116196"
        }
    ],
    [
        "path",
        {
            d: "M12 11h4",
            key: "1jrz19"
        }
    ],
    [
        "path",
        {
            d: "M12 16h4",
            key: "n85exb"
        }
    ],
    [
        "path",
        {
            d: "M8 11h.01",
            key: "1dfujw"
        }
    ],
    [
        "path",
        {
            d: "M8 16h.01",
            key: "18s6g9"
        }
    ]
];
const ClipboardList = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("clipboard-list", __iconNode);
;
 //# sourceMappingURL=clipboard-list.js.map
}),
"[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/icons/clipboard-list.js [app-client] (ecmascript) <export default as ClipboardList>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ClipboardList",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$list$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$list$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/icons/clipboard-list.js [app-client] (ecmascript)");
}),
"[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/icons/clipboard-check.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "__iconNode",
    ()=>__iconNode,
    "default",
    ()=>ClipboardCheck
]);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const __iconNode = [
    [
        "rect",
        {
            width: "8",
            height: "4",
            x: "8",
            y: "2",
            rx: "1",
            ry: "1",
            key: "tgr4d6"
        }
    ],
    [
        "path",
        {
            d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
            key: "116196"
        }
    ],
    [
        "path",
        {
            d: "m9 14 2 2 4-4",
            key: "df797q"
        }
    ]
];
const ClipboardCheck = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("clipboard-check", __iconNode);
;
 //# sourceMappingURL=clipboard-check.js.map
}),
"[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/icons/clipboard-check.js [app-client] (ecmascript) <export default as ClipboardCheck>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ClipboardCheck",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/icons/clipboard-check.js [app-client] (ecmascript)");
}),
"[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "__iconNode",
    ()=>__iconNode,
    "default",
    ()=>ArrowRight
]);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const __iconNode = [
    [
        "path",
        {
            d: "M5 12h14",
            key: "1ays0h"
        }
    ],
    [
        "path",
        {
            d: "m12 5 7 7-7 7",
            key: "xquz4c"
        }
    ]
];
const ArrowRight = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("arrow-right", __iconNode);
;
 //# sourceMappingURL=arrow-right.js.map
}),
"[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-client] (ecmascript) <export default as ArrowRight>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ArrowRight",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-client] (ecmascript)");
}),
"[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/icons/zap.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "__iconNode",
    ()=>__iconNode,
    "default",
    ()=>Zap
]);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const __iconNode = [
    [
        "path",
        {
            d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
            key: "1xq2db"
        }
    ]
];
const Zap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("zap", __iconNode);
;
 //# sourceMappingURL=zap.js.map
}),
"[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/icons/zap.js [app-client] (ecmascript) <export default as Zap>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Zap",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/icons/zap.js [app-client] (ecmascript)");
}),
"[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/icons/send.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "__iconNode",
    ()=>__iconNode,
    "default",
    ()=>Send
]);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const __iconNode = [
    [
        "path",
        {
            d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
            key: "1ffxy3"
        }
    ],
    [
        "path",
        {
            d: "m21.854 2.147-10.94 10.939",
            key: "12cjpa"
        }
    ]
];
const Send = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("send", __iconNode);
;
 //# sourceMappingURL=send.js.map
}),
"[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/icons/send.js [app-client] (ecmascript) <export default as Send>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Send",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/lucide-react/dist/esm/icons/send.js [app-client] (ecmascript)");
}),
]);

//# sourceMappingURL=Downloads_ultimeet_v2_426515ed._.js.map