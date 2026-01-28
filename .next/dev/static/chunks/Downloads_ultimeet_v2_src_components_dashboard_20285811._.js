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
    if ($[0] !== "08b0c45fe265a7f570eb97822abd1374ccae975d93543a2a3dc75dac6e3307de") {
        for(let $i = 0; $i < 46; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "08b0c45fe265a7f570eb97822abd1374ccae975d93543a2a3dc75dac6e3307de";
    }
    const { icon: Icon, title, desc, arrowBg: t1, cardBg: t2, showBorder: t3 } = t0;
    const arrowBg = t1 === undefined ? "#ffe4e6" : t1;
    const cardBg = t2 === undefined ? "#fff1f2" : t2;
    const showBorder = t3 === undefined ? true : t3;
    const t4 = showBorder ? "border border-black/5" : "border border-transparent";
    let t5;
    if ($[1] !== t4) {
        t5 = [
            "group relative",
            "w-full",
            "h-[210px]",
            "rounded-[20px]",
            "p-3 sm:p-4 lg:p-5",
            "shadow-[0px_2px_10px_rgba(0,0,0,0.07)]",
            "transition-all duration-200",
            t4,
            "overflow-hidden"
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
            className: "pointer-events-none absolute inset-0 rounded-[20px] opacity-0 transition-opacity duration-200 group-hover:opacity-100",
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
            className: "pointer-events-none absolute inset-0 rounded-[20px] opacity-0 transition-opacity duration-200 group-hover:opacity-100",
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
            "absolute left-0 top-0",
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
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                size: 64,
                className: "text-[#3b82f6]"
            }, void 0, false, {
                fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/StatCardsRow.jsx",
                lineNumber: 73,
                columnNumber: 42
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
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
            className: "font-bold text-[18px] leading-[22px] text-black",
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
            className: "mt-[12px] text-[14px] leading-[24px] text-[#818181] line-clamp-2",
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
            className: "relative mb-2 min-h-[64px] flex flex-col gap-[12px]",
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
            "font-bold text-[18px] leading-[22px] text-black",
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
            "text-[14px] leading-[24px] text-[#818181]",
            "line-clamp-2",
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
            className: "mt-[12px] relative",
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
            className: "relative h-full",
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
    if ($[0] !== "08b0c45fe265a7f570eb97822abd1374ccae975d93543a2a3dc75dac6e3307de") {
        for(let $i = 0; $i < 4; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "08b0c45fe265a7f570eb97822abd1374ccae975d93543a2a3dc75dac6e3307de";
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
            "gap-[27px]"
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
"[project]/Downloads/ultimeet.v2/src/components/dashboard/SidebarContext.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SidebarProvider",
    ()=>SidebarProvider,
    "useSidebar",
    ()=>useSidebar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
const SidebarContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(null);
const SidebarProvider = (t0)=>{
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(6);
    if ($[0] !== "db34cf5613b2c8bcb285b44d58585e8815577a710293676c902182bcbc617a05") {
        for(let $i = 0; $i < 6; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "db34cf5613b2c8bcb285b44d58585e8815577a710293676c902182bcbc617a05";
    }
    const { children } = t0;
    const [collapsed, setCollapsed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    let t1;
    if ($[1] !== collapsed) {
        t1 = {
            collapsed,
            setCollapsed
        };
        $[1] = collapsed;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    let t2;
    if ($[3] !== children || $[4] !== t1) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SidebarContext.Provider, {
            value: t1,
            children: children
        }, void 0, false, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/SidebarContext.jsx",
            lineNumber: 31,
            columnNumber: 10
        }, ("TURBOPACK compile-time value", void 0));
        $[3] = children;
        $[4] = t1;
        $[5] = t2;
    } else {
        t2 = $[5];
    }
    return t2;
};
_s(SidebarProvider, "IaHwFfvbaw8y79e5do0CzWS1eXc=");
_c = SidebarProvider;
const useSidebar = ()=>{
    _s1();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(1);
    if ($[0] !== "db34cf5613b2c8bcb285b44d58585e8815577a710293676c902182bcbc617a05") {
        for(let $i = 0; $i < 1; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "db34cf5613b2c8bcb285b44d58585e8815577a710293676c902182bcbc617a05";
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(SidebarContext);
};
_s1(useSidebar, "gDsCjeeItUuvgOWf1v4qoK9RF6k=");
var _c;
__turbopack_context__.k.register(_c, "SidebarProvider");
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
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$react$2d$icons$2f$hi2$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/react-icons/hi2/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/ultimeet.v2/node_modules/next/navigation.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
const Suggestion = (t0)=>{
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(5);
    if ($[0] !== "8038b64b4f00e1cbe89a5edd718e5d786947322382339a7315128e6754b8d6bb") {
        for(let $i = 0; $i < 5; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "8038b64b4f00e1cbe89a5edd718e5d786947322382339a7315128e6754b8d6bb";
    }
    const { text, onClick } = t0;
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = [
            "w-full sm:w-auto text-left",
            "box-border",
            "flex items-center justify-center",
            "px-[8.88281px] py-[8.88281px]",
            "gap-[8.88px]",
            "rounded-[7.10625px]",
            "bg-white/50 border border-white",
            "text-[12.4359px] leading-[16px] font-normal",
            "text-[#160211]",
            "hover:bg-white/70 transition"
        ];
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    let t2;
    if ($[2] !== onClick || $[3] !== text) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: onClick,
            className: t1.join(" "),
            children: text
        }, void 0, false, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
            lineNumber: 29,
            columnNumber: 10
        }, ("TURBOPACK compile-time value", void 0));
        $[2] = onClick;
        $[3] = text;
        $[4] = t2;
    } else {
        t2 = $[4];
    }
    return t2;
};
_c = Suggestion;
function AskAISection(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(34);
    if ($[0] !== "8038b64b4f00e1cbe89a5edd718e5d786947322382339a7315128e6754b8d6bb") {
        for(let $i = 0; $i < 34; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "8038b64b4f00e1cbe89a5edd718e5d786947322382339a7315128e6754b8d6bb";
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
            "relative overflow-hidden border border-black/5 bg-white",
            "rounded-[28.425px]",
            "mx-auto w-full",
            "h-[373px]",
            "pt-5 pb-4",
            "px-4 sm:px-6 lg:px-[89px]"
        ];
        $[5] = t6;
    } else {
        t6 = $[5];
    }
    let t7;
    if ($[6] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = [
            "pointer-events-none absolute inset-0",
            "bg-[radial-gradient(circle_at_center,rgba(251,231,239,0.95)_0%,rgba(237,240,255,0.80)_45%,rgba(247,247,255,0)_75%)]"
        ];
        $[6] = t7;
    } else {
        t7 = $[6];
    }
    let t8;
    if ($[7] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t7.join(" ")
        }, void 0, false, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
            lineNumber: 92,
            columnNumber: 10
        }, this);
        $[7] = t8;
    } else {
        t8 = $[7];
    }
    let t9;
    if ($[8] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = [
            "absolute",
            "right-4 md:right-6",
            "top-[6px] md:top-1/2",
            "md:-translate-y-1/2"
        ];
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
            className: t10.join(" "),
            draggable: false
        }, void 0, false, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
            lineNumber: 113,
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
            className: t9.join(" "),
            children: t11
        }, void 0, false, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
            lineNumber: 122,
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
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col items-center justify-center gap-[10px] text-[#160211]",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$react$2d$icons$2f$hi2$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HiSparkles"], {
                    size: 34
                }, void 0, false, {
                    fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
                    lineNumber: 131,
                    columnNumber: 96
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "font-normal text-[21.3187px] leading-[29px] text-center",
                    children: "Ask our AI anything"
                }, void 0, false, {
                    fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
                    lineNumber: 131,
                    columnNumber: 120
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
            lineNumber: 131,
            columnNumber: 11
        }, this);
        $[16] = t13;
    } else {
        t13 = $[16];
    }
    let t14;
    if ($[17] === Symbol.for("react.memo_cache_sentinel")) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "text-[12.4359px] leading-[17px] font-bold text-[#56637E]",
            children: "Suggestions on what to ask Our AI"
        }, void 0, false, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
            lineNumber: 138,
            columnNumber: 11
        }, this);
        $[17] = t14;
    } else {
        t14 = $[17];
    }
    let t15;
    if ($[18] === Symbol.for("react.memo_cache_sentinel")) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-full flex flex-col items-start gap-[14px]",
            children: [
                t14,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col gap-[12px] sm:flex-row sm:flex-wrap sm:items-start",
                    children: suggestions.map({
                        "AskAISection[suggestions.map()]": (s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Suggestion, {
                                text: s,
                                onClick: {
                                    "AskAISection[suggestions.map() > <Suggestion>.onClick]": ()=>setValue(s)
                                }["AskAISection[suggestions.map() > <Suggestion>.onClick]"]
                            }, s, false, {
                                fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
                                lineNumber: 146,
                                columnNumber: 51
                            }, this)
                    }["AskAISection[suggestions.map()]"])
                }, void 0, false, {
                    fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
                    lineNumber: 145,
                    columnNumber: 77
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
            lineNumber: 145,
            columnNumber: 11
        }, this);
        $[18] = t15;
    } else {
        t15 = $[18];
    }
    let t16;
    if ($[19] === Symbol.for("react.memo_cache_sentinel")) {
        t16 = [
            "relative",
            "h-[49.74px]",
            "rounded-[7.10625px]",
            "bg-white",
            "border",
            "border-[rgba(22,2,17,0.3)]",
            "border-[0.888281px]"
        ];
        $[19] = t16;
    } else {
        t16 = $[19];
    }
    let t17;
    if ($[20] === Symbol.for("react.memo_cache_sentinel")) {
        t17 = ({
            "AskAISection[<input>.onChange]": (e)=>setValue(e.target.value)
        })["AskAISection[<input>.onChange]"];
        $[20] = t17;
    } else {
        t17 = $[20];
    }
    let t18;
    if ($[21] === Symbol.for("react.memo_cache_sentinel")) {
        t18 = [
            "w-full h-full",
            "rounded-[7.10625px]",
            "bg-transparent",
            "pl-[12px] pr-14",
            "text-[12.4359px] leading-[17px] font-normal",
            "text-[#56637E]",
            "placeholder:text-[#56637E]",
            "outline-none",
            "focus:ring-2 focus:ring-black/10"
        ];
        $[21] = t18;
    } else {
        t18 = $[21];
    }
    let t19;
    if ($[22] !== value) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
            value: value,
            onChange: t17,
            placeholder: "Ask me anything about your projects",
            className: t18.join(" ")
        }, void 0, false, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
            lineNumber: 179,
            columnNumber: 11
        }, this);
        $[22] = value;
        $[23] = t19;
    } else {
        t19 = $[23];
    }
    let t20;
    if ($[24] === Symbol.for("react.memo_cache_sentinel")) {
        t20 = [
            "absolute right-2 top-1/2 -translate-y-1/2",
            "w-[31.98px] h-[31.98px]",
            "rounded-md",
            "grid place-items-center",
            "hover:bg-black/5 transition"
        ];
        $[24] = t20;
    } else {
        t20 = $[24];
    }
    let t21;
    if ($[25] === Symbol.for("react.memo_cache_sentinel")) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            className: t20.join(" "),
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__["Send"], {
                size: 18,
                className: "text-[rgba(69,98,136,0.5)]"
            }, void 0, false, {
                fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
                lineNumber: 194,
                columnNumber: 59
            }, this)
        }, void 0, false, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
            lineNumber: 194,
            columnNumber: 11
        }, this);
        $[25] = t21;
    } else {
        t21 = $[25];
    }
    let t22;
    if ($[26] !== t19) {
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-full",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: t16.join(" "),
                children: [
                    t19,
                    t21
                ]
            }, void 0, true, {
                fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
                lineNumber: 201,
                columnNumber: 35
            }, this)
        }, void 0, false, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
            lineNumber: 201,
            columnNumber: 11
        }, this);
        $[26] = t19;
        $[27] = t22;
    } else {
        t22 = $[27];
    }
    let t23;
    if ($[28] === Symbol.for("react.memo_cache_sentinel")) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "h-2 md:hidden"
        }, void 0, false, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
            lineNumber: 209,
            columnNumber: 11
        }, this);
        $[28] = t23;
    } else {
        t23 = $[28];
    }
    let t24;
    if ($[29] !== t22) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mt-6 flex justify-center",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-full flex flex-col items-center gap-[34px]",
                children: [
                    t15,
                    t22,
                    t23
                ]
            }, void 0, true, {
                fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
                lineNumber: 216,
                columnNumber: 53
            }, this)
        }, void 0, false, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
            lineNumber: 216,
            columnNumber: 11
        }, this);
        $[29] = t22;
        $[30] = t24;
    } else {
        t24 = $[30];
    }
    let t25;
    if ($[31] !== t12 || $[32] !== t24) {
        t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "mt-0",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: t6.join(" "),
                children: [
                    t8,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$ultimeet$2e$v2$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative h-full",
                        children: [
                            t12,
                            t13,
                            t24
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
                        lineNumber: 224,
                        columnNumber: 71
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
                lineNumber: 224,
                columnNumber: 37
            }, this)
        }, void 0, false, {
            fileName: "[project]/Downloads/ultimeet.v2/src/components/dashboard/AskAISection.jsx",
            lineNumber: 224,
            columnNumber: 11
        }, this);
        $[31] = t12;
        $[32] = t24;
        $[33] = t25;
    } else {
        t25 = $[33];
    }
    return t25;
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
]);

//# sourceMappingURL=Downloads_ultimeet_v2_src_components_dashboard_20285811._.js.map