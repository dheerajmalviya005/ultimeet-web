(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/lib/axiosInstance.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/axios/lib/axios.js [app-client] (ecmascript)");
;
const axiosInstance = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].create({
    baseURL: "https://appconnect.ultimeet.io/api",
    headers: {
        "Content-Type": "application/json"
    }
});
axiosInstance.interceptors.response.use((res)=>res, (error)=>{
    const msg = error?.response?.data?.message || error?.message || "Something went wrong";
    return Promise.reject(new Error(msg));
});
const __TURBOPACK__default__export__ = axiosInstance;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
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
"[project]/src/lib/api.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "API",
    ()=>API
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$axiosInstance$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/axiosInstance.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/storage.jsx [app-client] (ecmascript)");
;
;
const API = {
    login: async ({ email, password })=>{
        const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$axiosInstance$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post("/auth/login", {
            email,
            password
        });
        if (data?.success && data?.user_id) {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["saveUserId"])(data.user_id);
        }
        return data;
    },
    signup: async ({ email, password, access_key, user_name })=>{
        const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$axiosInstance$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post("/auth/signup", {
            email,
            password,
            access_key,
            user_name
        });
        if (data?.success && data?.user_id) {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["saveUserId"])(data.user_id);
        }
        return data;
    },
    chat: async ({ query })=>{
        const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$axiosInstance$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post("/chat", {
            query
        });
        return data;
    },
    mindMap: async ({ user_id })=>{
        try {
            const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$axiosInstance$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post("/mind_map", {
                user_id
            });
            const payload = res?.data;
            if (Array.isArray(payload)) {
                return {
                    success: true,
                    data: payload,
                    message: ""
                };
            }
            const success = payload?.success !== false;
            const data = Array.isArray(payload?.data) ? payload.data : [];
            const message = payload?.message || "";
            return {
                success,
                data,
                message
            };
        } catch (err) {
            const status = err?.response?.status;
            const message = err?.response?.data?.message || err?.message || "Something went wrong";
            return {
                success: false,
                data: [],
                message: status === 404 ? "mind_map endpoint not found (404)" : message,
                status
            };
        }
    },
    topPriorities: async ({ user_id })=>{
        try {
            const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$axiosInstance$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post("/top_priorities", {
                user_id
            });
            const payload = res?.data || {};
            const success = payload?.success !== false;
            const tasks = Array.isArray(payload?.tasks) ? payload.tasks : [];
            const message = payload?.message || "";
            return {
                success,
                tasks,
                message
            };
        } catch (err) {
            const status = err?.response?.status;
            const message = err?.response?.data?.message || err?.message || "Something went wrong";
            return {
                success: false,
                tasks: [],
                message: status === 404 ? "top_priorities endpoint not found (404)" : message,
                status
            };
        }
    },
    connectedApps: async ({ user_id })=>{
        try {
            const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$axiosInstance$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].request({
                method: "GET",
                url: "/connected_apps",
                params: {
                    user_id
                },
                data: {
                    user_id
                },
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json"
                }
            });
            return res.data;
        } catch (err) {
            const status = err?.response?.status ?? null;
            return {
                success: false,
                connected_apps: [],
                message: err?.response?.data?.message || err?.message || "Something went wrong",
                status
            };
        }
    },
    logout: async ()=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clearUserId"])();
        return {
            success: true
        };
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/Reusblecomponet/GraphSkeleton.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>StatCardsRowSkeleton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
"use client";
;
;
;
function SkCard(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(9);
    if ($[0] !== "4abeef479122b79c21f0aaf0416d64cc875f4633b57f82b1ec7f5990338732f4") {
        for(let $i = 0; $i < 9; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "4abeef479122b79c21f0aaf0416d64cc875f4633b57f82b1ec7f5990338732f4";
    }
    const { variant: t1 } = t0;
    const variant = t1 === undefined ? "red" : t1;
    const isRed = variant === "red";
    const t2 = isRed ? "#fff1f2" : "#FFFFFF";
    let t3;
    if ($[1] !== t2) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "pointer-events-none absolute inset-0 rounded-[20px] opacity-0",
            style: {
                backgroundColor: t2
            }
        }, void 0, false, {
            fileName: "[project]/src/components/Reusblecomponet/GraphSkeleton.jsx",
            lineNumber: 21,
            columnNumber: 10
        }, this);
        $[1] = t2;
        $[2] = t3;
    } else {
        t3 = $[2];
    }
    let t4;
    if ($[3] !== isRed) {
        t4 = isRed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "pointer-events-none absolute inset-0 rounded-[20px]",
            style: {
                boxShadow: "inset 0 0 0 1px rgba(239,68,68,0.20)"
            }
        }, void 0, false, {
            fileName: "[project]/src/components/Reusblecomponet/GraphSkeleton.jsx",
            lineNumber: 31,
            columnNumber: 19
        }, this);
        $[3] = isRed;
        $[4] = t4;
    } else {
        t4 = $[4];
    }
    let t5;
    if ($[5] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative h-full",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "h-16 w-16 rounded-2xl bg-black/10 animate-pulse"
                }, void 0, false, {
                    fileName: "[project]/src/components/Reusblecomponet/GraphSkeleton.jsx",
                    lineNumber: 41,
                    columnNumber: 43
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-4 h-[22px] w-[70%] rounded-md bg-black/10 animate-pulse"
                }, void 0, false, {
                    fileName: "[project]/src/components/Reusblecomponet/GraphSkeleton.jsx",
                    lineNumber: 41,
                    columnNumber: 110
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-3 h-[18px] w-[85%] rounded-md bg-black/5 animate-pulse"
                }, void 0, false, {
                    fileName: "[project]/src/components/Reusblecomponet/GraphSkeleton.jsx",
                    lineNumber: 41,
                    columnNumber: 188
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-2 h-[18px] w-[65%] rounded-md bg-black/5 animate-pulse"
                }, void 0, false, {
                    fileName: "[project]/src/components/Reusblecomponet/GraphSkeleton.jsx",
                    lineNumber: 41,
                    columnNumber: 265
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/Reusblecomponet/GraphSkeleton.jsx",
            lineNumber: 41,
            columnNumber: 10
        }, this);
        $[5] = t5;
    } else {
        t5 = $[5];
    }
    let t6;
    if ($[6] !== t3 || $[7] !== t4) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "group relative w-full h-[180px] rounded-[20px] p-3 sm:p-4 lg:p-5 shadow-[0px_2px_10px_rgba(0,0,0,0.07)] border border-black/5 overflow-hidden bg-white",
            children: [
                t3,
                t4,
                t5
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/Reusblecomponet/GraphSkeleton.jsx",
            lineNumber: 48,
            columnNumber: 10
        }, this);
        $[6] = t3;
        $[7] = t4;
        $[8] = t6;
    } else {
        t6 = $[8];
    }
    return t6;
}
_c = SkCard;
function StatCardsRowSkeleton() {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(2);
    if ($[0] !== "4abeef479122b79c21f0aaf0416d64cc875f4633b57f82b1ec7f5990338732f4") {
        for(let $i = 0; $i < 2; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "4abeef479122b79c21f0aaf0416d64cc875f4633b57f82b1ec7f5990338732f4";
    }
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[27px]",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkCard, {
                    variant: "red"
                }, void 0, false, {
                    fileName: "[project]/src/components/Reusblecomponet/GraphSkeleton.jsx",
                    lineNumber: 67,
                    columnNumber: 85
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkCard, {
                    variant: "blue"
                }, void 0, false, {
                    fileName: "[project]/src/components/Reusblecomponet/GraphSkeleton.jsx",
                    lineNumber: 67,
                    columnNumber: 109
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkCard, {
                    variant: "blue"
                }, void 0, false, {
                    fileName: "[project]/src/components/Reusblecomponet/GraphSkeleton.jsx",
                    lineNumber: 67,
                    columnNumber: 134
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/Reusblecomponet/GraphSkeleton.jsx",
            lineNumber: 67,
            columnNumber: 10
        }, this);
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    return t0;
}
_c1 = StatCardsRowSkeleton;
var _c, _c1;
__turbopack_context__.k.register(_c, "SkCard");
__turbopack_context__.k.register(_c1, "StatCardsRowSkeleton");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/dashboard/StatCardsRow.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>StatCardsRow
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/triangle-alert.js [app-client] (ecmascript) <export default as AlertTriangle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$list$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardList$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clipboard-list.js [app-client] (ecmascript) <export default as ClipboardList>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clipboard-check.js [app-client] (ecmascript) <export default as ClipboardCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/storage.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Reusblecomponet$2f$GraphSkeleton$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Reusblecomponet/GraphSkeleton.jsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
const Card = (t0)=>{
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(47);
    if ($[0] !== "1e739175821824296a19d4cfdf5341bc3ec0a7151c42ba6afd1f467c2a06b2fe") {
        for(let $i = 0; $i < 47; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "1e739175821824296a19d4cfdf5341bc3ec0a7151c42ba6afd1f467c2a06b2fe";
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
            "h-[180px]",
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
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "pointer-events-none absolute inset-0 rounded-[20px] opacity-0 transition-opacity duration-200 group-hover:opacity-100",
            style: {
                backgroundColor: cardBg
            }
        }, void 0, false, {
            fileName: "[project]/src/components/dashboard/StatCardsRow.jsx",
            lineNumber: 49,
            columnNumber: 10
        }, ("TURBOPACK compile-time value", void 0));
        $[4] = cardBg;
        $[5] = t8;
    } else {
        t8 = $[5];
    }
    let t9;
    if ($[6] !== showBorder) {
        t9 = showBorder && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "pointer-events-none absolute inset-0 rounded-[20px] opacity-0 transition-opacity duration-200 group-hover:opacity-100",
            style: {
                boxShadow: "inset 0 0 0 1px rgba(239,68,68,0.35)"
            }
        }, void 0, false, {
            fileName: "[project]/src/components/dashboard/StatCardsRow.jsx",
            lineNumber: 59,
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
    const t11 = Icon === __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"] ? "text-[#db7278ff]" : "text-[#3b82f6]";
    let t12;
    if ($[9] !== Icon || $[10] !== t11) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t10.join(" "),
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                size: 64,
                className: t11
            }, void 0, false, {
                fileName: "[project]/src/components/dashboard/StatCardsRow.jsx",
                lineNumber: 77,
                columnNumber: 42
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/src/components/dashboard/StatCardsRow.jsx",
            lineNumber: 77,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0));
        $[9] = Icon;
        $[10] = t11;
        $[11] = t12;
    } else {
        t12 = $[11];
    }
    let t13;
    if ($[12] === Symbol.for("react.memo_cache_sentinel")) {
        t13 = [
            "absolute inset-0",
            "opacity-0 translate-y-0.5",
            "transition-all duration-200",
            "group-hover:opacity-100 group-hover:translate-y-0"
        ];
        $[12] = t13;
    } else {
        t13 = $[12];
    }
    let t14;
    if ($[13] !== title) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "font-bold text-[18px] leading-[22px] text-black",
            children: title
        }, void 0, false, {
            fileName: "[project]/src/components/dashboard/StatCardsRow.jsx",
            lineNumber: 93,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0));
        $[13] = title;
        $[14] = t14;
    } else {
        t14 = $[14];
    }
    let t15;
    if ($[15] !== desc) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mt-[12px] text-[14px] leading-[24px] text-[#818181] line-clamp-2",
            children: desc
        }, void 0, false, {
            fileName: "[project]/src/components/dashboard/StatCardsRow.jsx",
            lineNumber: 101,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0));
        $[15] = desc;
        $[16] = t15;
    } else {
        t15 = $[16];
    }
    let t16;
    if ($[17] !== t14 || $[18] !== t15) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t13.join(" "),
            children: [
                t14,
                t15
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/dashboard/StatCardsRow.jsx",
            lineNumber: 109,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0));
        $[17] = t14;
        $[18] = t15;
        $[19] = t16;
    } else {
        t16 = $[19];
    }
    let t17;
    if ($[20] !== t12 || $[21] !== t16) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative mb-2 min-h-[64px] flex flex-col gap-[12px]",
            children: [
                t12,
                t16
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/dashboard/StatCardsRow.jsx",
            lineNumber: 118,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0));
        $[20] = t12;
        $[21] = t16;
        $[22] = t17;
    } else {
        t17 = $[22];
    }
    let t18;
    if ($[23] === Symbol.for("react.memo_cache_sentinel")) {
        t18 = [
            "font-bold text-[18px] leading-[22px] text-black",
            "transition-opacity duration-200",
            "group-hover:opacity-0"
        ];
        $[23] = t18;
    } else {
        t18 = $[23];
    }
    let t19;
    if ($[24] !== title) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t18.join(" "),
            children: title
        }, void 0, false, {
            fileName: "[project]/src/components/dashboard/StatCardsRow.jsx",
            lineNumber: 134,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0));
        $[24] = title;
        $[25] = t19;
    } else {
        t19 = $[25];
    }
    let t20;
    if ($[26] === Symbol.for("react.memo_cache_sentinel")) {
        t20 = [
            "text-[14px] leading-[24px] text-[#818181]",
            "line-clamp-2",
            "transition-opacity duration-200",
            "opacity-100",
            "group-hover:opacity-0"
        ];
        $[26] = t20;
    } else {
        t20 = $[26];
    }
    let t21;
    if ($[27] !== desc) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t20.join(" "),
            children: desc
        }, void 0, false, {
            fileName: "[project]/src/components/dashboard/StatCardsRow.jsx",
            lineNumber: 149,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0));
        $[27] = desc;
        $[28] = t21;
    } else {
        t21 = $[28];
    }
    let t22;
    if ($[29] === Symbol.for("react.memo_cache_sentinel")) {
        t22 = [
            "absolute left-0 -top-3",
            "flex items-center",
            "opacity-0 translate-y-1",
            "transition-all duration-200",
            "group-hover:opacity-100 group-hover:translate-y-0"
        ];
        $[29] = t22;
    } else {
        t22 = $[29];
    }
    let t23;
    if ($[30] !== arrowBg) {
        t23 = {
            backgroundColor: arrowBg
        };
        $[30] = arrowBg;
        $[31] = t23;
    } else {
        t23 = $[31];
    }
    let t24;
    if ($[32] === Symbol.for("react.memo_cache_sentinel")) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
            size: 16
        }, void 0, false, {
            fileName: "[project]/src/components/dashboard/StatCardsRow.jsx",
            lineNumber: 174,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0));
        $[32] = t24;
    } else {
        t24 = $[32];
    }
    let t25;
    if ($[33] !== t23) {
        t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t22.join(" "),
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "inline-flex items-center justify-center h-8 w-8 rounded-md text-white",
                style: t23,
                children: t24
            }, void 0, false, {
                fileName: "[project]/src/components/dashboard/StatCardsRow.jsx",
                lineNumber: 181,
                columnNumber: 42
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/src/components/dashboard/StatCardsRow.jsx",
            lineNumber: 181,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0));
        $[33] = t23;
        $[34] = t25;
    } else {
        t25 = $[34];
    }
    let t26;
    if ($[35] !== t21 || $[36] !== t25) {
        t26 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mt-[12px] relative",
            children: [
                t21,
                t25
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/dashboard/StatCardsRow.jsx",
            lineNumber: 189,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0));
        $[35] = t21;
        $[36] = t25;
        $[37] = t26;
    } else {
        t26 = $[37];
    }
    let t27;
    if ($[38] !== t17 || $[39] !== t19 || $[40] !== t26) {
        t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative h-full",
            children: [
                t17,
                t19,
                t26
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/dashboard/StatCardsRow.jsx",
            lineNumber: 198,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0));
        $[38] = t17;
        $[39] = t19;
        $[40] = t26;
        $[41] = t27;
    } else {
        t27 = $[41];
    }
    let t28;
    if ($[42] !== t27 || $[43] !== t6 || $[44] !== t8 || $[45] !== t9) {
        t28 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t6,
            style: t7,
            children: [
                t8,
                t9,
                t27
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/dashboard/StatCardsRow.jsx",
            lineNumber: 208,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0));
        $[42] = t27;
        $[43] = t6;
        $[44] = t8;
        $[45] = t9;
        $[46] = t28;
    } else {
        t28 = $[46];
    }
    return t28;
};
_c = Card;
function metaFromPriority(priority) {
    const p = String(priority || "").toLowerCase();
    // ✅ High = red (same as first card look)
    if (p === "high") {
        return {
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"],
            arrowBg: "#db7278ff",
            cardBg: "#fff1f2",
            showBorder: true
        };
    }
    // ✅ Medium/Low = blue (same as other cards look)
    if (p === "medium") {
        return {
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$list$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardList$3e$__["ClipboardList"],
            arrowBg: "#476FFF",
            cardBg: "#FFFFFF",
            showBorder: false
        };
    }
    return {
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardCheck$3e$__["ClipboardCheck"],
        arrowBg: "#476FFF",
        cardBg: "#FFFFFF",
        showBorder: false
    };
}
function StatCardsRow() {
    _s();
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [tasks, setTasks] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StatCardsRow.useEffect": ()=>{
            const run = {
                "StatCardsRow.useEffect.run": async ()=>{
                    try {
                        setLoading(true);
                        const user_id = "USER_000";
                        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["API"].topPriorities({
                            user_id
                        });
                        if (res?.success) setTasks(res?.tasks || []);
                        else setTasks([]);
                    } finally{
                        setLoading(false);
                    }
                }
            }["StatCardsRow.useEffect.run"];
            run();
        }
    }["StatCardsRow.useEffect"], []);
    const cards = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "StatCardsRow.useMemo[cards]": ()=>{
            return (tasks || []).slice(0, 3).map({
                "StatCardsRow.useMemo[cards]": (t)=>{
                    const meta = metaFromPriority(t?.employee_priority);
                    return {
                        ...meta,
                        key: t?.task_id || `${t?.project_id}-${t?.task_description}`,
                        title: t?.task_description || "—",
                        desc: t?.employee_priority || "—"
                    };
                }
            }["StatCardsRow.useMemo[cards]"]);
        }
    }["StatCardsRow.useMemo[cards]"], [
        tasks
    ]);
    if (loading) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Reusblecomponet$2f$GraphSkeleton$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
        fileName: "[project]/src/components/dashboard/StatCardsRow.jsx",
        lineNumber: 277,
        columnNumber: 23
    }, this);
    // अगर data ना आये तो UI break ना हो: empty में भी same layout
    if (!cards.length) {
        const fallback = [
            {
                ...metaFromPriority("high"),
                key: "fallback-1",
                title: "No priority tasks",
                desc: "—"
            },
            {
                ...metaFromPriority("medium"),
                key: "fallback-2",
                title: "No priority tasks",
                desc: "—"
            },
            {
                ...metaFromPriority("low"),
                key: "fallback-3",
                title: "No priority tasks",
                desc: "—"
            }
        ];
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[27px]",
            children: fallback.map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Card, {
                    ...c
                }, c.key, false, {
                    fileName: "[project]/src/components/dashboard/StatCardsRow.jsx",
                    lineNumber: 298,
                    columnNumber: 28
                }, this))
        }, void 0, false, {
            fileName: "[project]/src/components/dashboard/StatCardsRow.jsx",
            lineNumber: 297,
            columnNumber: 12
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[27px]",
        children: cards.map((c_0)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Card, {
                ...c_0
            }, c_0.key, false, {
                fileName: "[project]/src/components/dashboard/StatCardsRow.jsx",
                lineNumber: 302,
                columnNumber: 25
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/dashboard/StatCardsRow.jsx",
        lineNumber: 301,
        columnNumber: 10
    }, this);
}
_s(StatCardsRow, "JBDNfpC3ocyIrROp2TXWB3i4YH0=");
_c1 = StatCardsRow;
var _c, _c1;
__turbopack_context__.k.register(_c, "Card");
__turbopack_context__.k.register(_c1, "StatCardsRow");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/dashboard/DecisionsSection.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>DecisionCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/zap.js [app-client] (ecmascript) <export default as Zap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$md$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-icons/md/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$io$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-icons/io/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$dashboard$2f$SidebarContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/dashboard/SidebarContext.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$useI18n$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/useI18n.js [app-client] (ecmascript)");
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
;
;
function DecisionCard() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(25);
    if ($[0] !== "02b208a3d72f5fbf50cd9a6679f8bf3deff00c0a0c44c520a4511d2b7643cebf") {
        for(let $i = 0; $i < 25; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "02b208a3d72f5fbf50cd9a6679f8bf3deff00c0a0c44c520a4511d2b7643cebf";
    }
    const { collapsed } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$dashboard$2f$SidebarContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSidebar"])();
    const { t, get } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$useI18n$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"])();
    let t0;
    let t1;
    let t2;
    let t3;
    let t4;
    if ($[1] !== collapsed || $[2] !== get || $[3] !== t) {
        const items = get("dashboard.decisions.items", []);
        t4 = "bg-[#f6f7fb]";
        t2 = "flex flex-col items-start gap-[12px]";
        let t5;
        if ($[9] !== t) {
            t5 = t("dashboard.Decisionstoconsiderthisweek");
            $[9] = t;
            $[10] = t5;
        } else {
            t5 = $[10];
        }
        if ($[11] !== t5) {
            t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                className: "text-[24px] leading-[29px] font-bold uppercase text-black",
                children: t5
            }, void 0, false, {
                fileName: "[project]/src/components/dashboard/DecisionsSection.jsx",
                lineNumber: 216,
                columnNumber: 12
            }, this);
            $[11] = t5;
            $[12] = t3;
        } else {
            t3 = $[12];
        }
        t0 = "grid grid-cols-1 md:grid-cols-2 gap-[27px] w-full";
        let t6;
        if ($[13] !== collapsed) {
            t6 = ({
                "DecisionCard[items.map()]": (it)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                        className: [
                            "group relative overflow-hidden w-full",
                            "h-[200px]",
                            "bg-white md:bg-transparent",
                            "shadow-sm md:shadow-none",
                            "border border-black/5 md:border-transparent"
                        ].join(" "),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: "/images/Union.png",
                                alt: "",
                                className: [
                                    "absolute left-0 top-0 w-full",
                                    "h-[198px]",
                                    "rounded-[40px]",
                                    "transition-transform duration-300 group-hover:scale-[1.02]"
                                ].join(" ")
                            }, void 0, false, {
                                fileName: "[project]/src/components/dashboard/DecisionsSection.jsx",
                                lineNumber: 226,
                                columnNumber: 247
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative z-20 h-full flex flex-col justify-between py-[27px] px-[24px] pr-16",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-start gap-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "min-w-0 flex flex-col gap-[26px] w-full",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex flex-col gap-[8px]",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                            className: "text-[20px] leading-[24px] font-semibold text-[#131313]",
                                                            children: it.title
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/dashboard/DecisionsSection.jsx",
                                                            lineNumber: 226,
                                                            columnNumber: 665
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-[16px] leading-[19px] font-normal text-[#5A5A59] break-words",
                                                            children: it.desc
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/dashboard/DecisionsSection.jsx",
                                                            lineNumber: 226,
                                                            columnNumber: 752
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/dashboard/DecisionsSection.jsx",
                                                    lineNumber: 226,
                                                    columnNumber: 624
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-between h-[48px]",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "bg-[#3452FF] w-12 h-12 rounded-full flex items-center justify-center shrink-0",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__["Zap"], {
                                                                size: 24,
                                                                className: "text-white"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/dashboard/DecisionsSection.jsx",
                                                                lineNumber: 226,
                                                                columnNumber: 1007
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/dashboard/DecisionsSection.jsx",
                                                            lineNumber: 226,
                                                            columnNumber: 912
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-[32px] leading-[41px] text-[#5A5A59] font-medium shrink-0",
                                                            children: it.no
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/dashboard/DecisionsSection.jsx",
                                                            lineNumber: 226,
                                                            columnNumber: 1053
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/dashboard/DecisionsSection.jsx",
                                                    lineNumber: 226,
                                                    columnNumber: 852
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/dashboard/DecisionsSection.jsx",
                                            lineNumber: 226,
                                            columnNumber: 567
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: [
                                                "text-xl absolute z-20 top-0 right-0",
                                                "rounded-full py-[7px] flex items-center justify-center",
                                                "bg-white text-black",
                                                "transition-colors duration-200",
                                                "group-hover:bg-black group-hover:text-white",
                                                collapsed ? "px-7" : "px-[22px]"
                                            ].join(" "),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$md$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MdArrowOutward"], {
                                                    className: "block group-hover:hidden"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/dashboard/DecisionsSection.jsx",
                                                    lineNumber: 226,
                                                    columnNumber: 1423
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$io$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["IoMdArrowForward"], {
                                                    className: "hidden group-hover:block"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/dashboard/DecisionsSection.jsx",
                                                    lineNumber: 226,
                                                    columnNumber: 1478
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/dashboard/DecisionsSection.jsx",
                                            lineNumber: 226,
                                            columnNumber: 1160
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/dashboard/DecisionsSection.jsx",
                                    lineNumber: 226,
                                    columnNumber: 527
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/dashboard/DecisionsSection.jsx",
                                lineNumber: 226,
                                columnNumber: 433
                            }, this)
                        ]
                    }, it.no, true, {
                        fileName: "[project]/src/components/dashboard/DecisionsSection.jsx",
                        lineNumber: 226,
                        columnNumber: 44
                    }, this)
            })["DecisionCard[items.map()]"];
            $[13] = collapsed;
            $[14] = t6;
        } else {
            t6 = $[14];
        }
        t1 = items.map(t6);
        $[1] = collapsed;
        $[2] = get;
        $[3] = t;
        $[4] = t0;
        $[5] = t1;
        $[6] = t2;
        $[7] = t3;
        $[8] = t4;
    } else {
        t0 = $[4];
        t1 = $[5];
        t2 = $[6];
        t3 = $[7];
        t4 = $[8];
    }
    let t5;
    if ($[15] !== t0 || $[16] !== t1) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t0,
            children: t1
        }, void 0, false, {
            fileName: "[project]/src/components/dashboard/DecisionsSection.jsx",
            lineNumber: 251,
            columnNumber: 10
        }, this);
        $[15] = t0;
        $[16] = t1;
        $[17] = t5;
    } else {
        t5 = $[17];
    }
    let t6;
    if ($[18] !== t2 || $[19] !== t3 || $[20] !== t5) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t2,
            children: [
                t3,
                t5
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/dashboard/DecisionsSection.jsx",
            lineNumber: 260,
            columnNumber: 10
        }, this);
        $[18] = t2;
        $[19] = t3;
        $[20] = t5;
        $[21] = t6;
    } else {
        t6 = $[21];
    }
    let t7;
    if ($[22] !== t4 || $[23] !== t6) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: t4,
            children: t6
        }, void 0, false, {
            fileName: "[project]/src/components/dashboard/DecisionsSection.jsx",
            lineNumber: 270,
            columnNumber: 10
        }, this);
        $[22] = t4;
        $[23] = t6;
        $[24] = t7;
    } else {
        t7 = $[24];
    }
    return t7;
}
_s(DecisionCard, "Jx6e18pIBdyJP05uwQojiDJAr2c=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$dashboard$2f$SidebarContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSidebar"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$useI18n$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"]
    ];
});
_c = DecisionCard;
var _c;
__turbopack_context__.k.register(_c, "DecisionCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/dashboard/AskAISection.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AskAISection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/send.js [app-client] (ecmascript) <export default as Send>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$hi2$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-icons/hi2/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$useI18n$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/useI18n.js [app-client] (ecmascript)");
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
const Suggestion = (t0)=>{
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(5);
    if ($[0] !== "bd1ecc911d0c0cdfa6ab83d73bbd09f5a8d2cf5dc8a4d4f9b9016a8d0c4c334c") {
        for(let $i = 0; $i < 5; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "bd1ecc911d0c0cdfa6ab83d73bbd09f5a8d2cf5dc8a4d4f9b9016a8d0c4c334c";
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
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: onClick,
            className: t1.join(" "),
            children: text
        }, void 0, false, {
            fileName: "[project]/src/components/dashboard/AskAISection.jsx",
            lineNumber: 31,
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
function cx(...a) {
    return a.filter(Boolean).join(" ");
}
function AskAISection() {
    _s();
    const [value, setValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [typedByUser, setTypedByUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [messages, setMessages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const chatRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const endRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const params = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"])();
    const lang = typeof params?.lang === "string" ? params.lang : "en";
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$useI18n$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"])(lang);
    const suggestions = [
        t("dashboard.askAi.suggestion1"),
        t("dashboard.askAi.suggestion2"),
        t("dashboard.askAi.suggestion3")
    ];
    const hideSuggestions = typedByUser && value.trim().length > 0;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AskAISection.useEffect": ()=>{
            const el = chatRef.current;
            if (!el) return;
            requestAnimationFrame({
                "AskAISection.useEffect": ()=>{
                    el.scrollTo({
                        top: el.scrollHeight,
                        behavior: "smooth"
                    });
                }
            }["AskAISection.useEffect"]);
        }
    }["AskAISection.useEffect"], [
        messages,
        loading
    ]);
    const handleSend = async ()=>{
        const text = value.trim();
        if (!text || loading) return;
        const userMsg = {
            id: crypto.randomUUID(),
            role: "user",
            text
        };
        setMessages((prev)=>[
                ...prev,
                userMsg
            ]);
        setValue("");
        setTypedByUser(false);
        setLoading(true);
        try {
            const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["API"].chat({
                query: text
            });
            const aiText = res?.success && res?.answer?.answer ? res.answer.answer : t("dashboard.askAi.fallbackAnswer");
            const aiMsg_0 = {
                id: crypto.randomUUID(),
                role: "ai",
                text: aiText
            };
            setMessages((prev_1)=>[
                    ...prev_1,
                    aiMsg_0
                ]);
        } catch (error) {
            const aiMsg = {
                id: crypto.randomUUID(),
                role: "ai",
                text: error?.message || t("dashboard.askAi.error")
            };
            setMessages((prev_0)=>[
                    ...prev_0,
                    aiMsg
                ]);
        } finally{
            setLoading(false);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "mt-0",
        style: {
            overflowAnchor: "none"
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: cx("relative overflow-hidden border border-black/5 bg-white", "rounded-[28.425px]", "mx-auto w-full", "lg:h-[353px]", "py-0", "px-4 sm:px-6 lg:px-[89px]"),
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(251,231,239,0.95)_0%,rgba(237,240,255,0.80)_45%,rgba(247,247,255,0)_75%)]"
                }, void 0, false, {
                    fileName: "[project]/src/components/dashboard/AskAISection.jsx",
                    lineNumber: 105,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative h-full flex flex-col",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: cx("w-full", "flex flex-col items-center", "gap-[10px]", "pt-[34px]"),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$hi2$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HiSparkles"], {
                                    size: 33
                                }, void 0, false, {
                                    fileName: "[project]/src/components/dashboard/AskAISection.jsx",
                                    lineNumber: 110,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "font-normal text-[21.3187px] leading-[29px] text-center text-[#160211]",
                                    children: t("dashboard.AskNovaAnything")
                                }, void 0, false, {
                                    fileName: "[project]/src/components/dashboard/AskAISection.jsx",
                                    lineNumber: 111,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/dashboard/AskAISection.jsx",
                            lineNumber: 109,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-[18px] flex-1 min-h-0",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                ref: chatRef,
                                className: [
                                    "w-full",
                                    "max-h-[150px] lg:max-h-[170px]",
                                    "overflow-y-auto",
                                    "overflow-x-hidden",
                                    "no-scrollbar",
                                    "pr-1",
                                    "pb-5",
                                    "space-y-3"
                                ].join(" "),
                                children: messages.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: cx("w-full flex flex-col items-center gap-[34px]", "mt-[16px]"),
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: cx("w-full flex flex-col items-start gap-[14px]", "transition-opacity duration-200", hideSuggestions ? "opacity-0 pointer-events-none" : "opacity-100"),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-[12.4359px] leading-[17px] font-bold text-[#56637E]",
                                                children: t("dashboard.SuggestionsonwhattoaskNova")
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/dashboard/AskAISection.jsx",
                                                lineNumber: 121,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex flex-col gap-[12px] sm:flex-row sm:flex-wrap sm:gap-[12px]",
                                                children: suggestions.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Suggestion, {
                                                        text: s,
                                                        onClick: ()=>{
                                                            setValue(s);
                                                            setTypedByUser(false);
                                                        }
                                                    }, s, false, {
                                                        fileName: "[project]/src/components/dashboard/AskAISection.jsx",
                                                        lineNumber: 126,
                                                        columnNumber: 45
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/dashboard/AskAISection.jsx",
                                                lineNumber: 125,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/dashboard/AskAISection.jsx",
                                        lineNumber: 120,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/dashboard/AskAISection.jsx",
                                    lineNumber: 119,
                                    columnNumber: 40
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        messages.map((m)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: cx("w-full flex", m.role === "user" ? "justify-start" : "justify-end"),
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: [
                                                        "max-w-[88%] sm:max-w-[74%]",
                                                        "rounded-[12px]",
                                                        "px-3 py-2",
                                                        "text-[12.8px] leading-[18px]",
                                                        "whitespace-pre-wrap",
                                                        "break-all",
                                                        "[overflow-wrap:anywhere]",
                                                        "min-w-0",
                                                        m.role === "user" ? "bg-white/80 border border-black/10 text-[#160211]" : "bg-[#E9EDF5] text-[#0E1420] border border-black/5"
                                                    ].join(" "),
                                                    children: m.text
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/dashboard/AskAISection.jsx",
                                                    lineNumber: 134,
                                                    columnNumber: 23
                                                }, this)
                                            }, m.id, false, {
                                                fileName: "[project]/src/components/dashboard/AskAISection.jsx",
                                                lineNumber: 133,
                                                columnNumber: 38
                                            }, this)),
                                        loading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-full flex justify-end",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: [
                                                    "max-w-[88%] sm:max-w-[74%]",
                                                    "w-full",
                                                    "h-[36px]",
                                                    "rounded-[10px]",
                                                    "px-3",
                                                    "flex items-center gap-2",
                                                    "border border-black/5",
                                                    "text-[#0E1420]",
                                                    "bg-[linear-gradient(90deg,#EEF2FA_0%,#E6ECF7_35%,#EEF2FA_70%)]",
                                                    "bg-[length:200%_100%]"
                                                ].join(" "),
                                                style: {
                                                    animation: "shimmer 1.2s linear infinite"
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$hi2$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HiSparkles"], {
                                                        className: "shrink-0",
                                                        size: 16
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/dashboard/AskAISection.jsx",
                                                        lineNumber: 143,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-[12.5px] leading-[18px] opacity-80",
                                                        children: t("dashboard.askAi.thinking")
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/dashboard/AskAISection.jsx",
                                                        lineNumber: 144,
                                                        columnNumber: 25
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/dashboard/AskAISection.jsx",
                                                lineNumber: 140,
                                                columnNumber: 23
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/dashboard/AskAISection.jsx",
                                            lineNumber: 139,
                                            columnNumber: 31
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            ref: endRef
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/dashboard/AskAISection.jsx",
                                            lineNumber: 150,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true)
                            }, void 0, false, {
                                fileName: "[project]/src/components/dashboard/AskAISection.jsx",
                                lineNumber: 118,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/dashboard/AskAISection.jsx",
                            lineNumber: 117,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-[14px] pb-[22px]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: cx("relative", "h-[49.74px]", "rounded-[7.10625px]", "bg-white", "border border-[0.888281px] border-[rgba(22,2,17,0.3)]", "flex items-center"),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            value: value,
                                            onChange: (e)=>{
                                                setValue(e.target.value);
                                                setTypedByUser(true);
                                            },
                                            onKeyDown: (e_0)=>{
                                                if (e_0.key === "Enter") {
                                                    e_0.preventDefault();
                                                    handleSend();
                                                }
                                            },
                                            placeholder: t("dashboard.askAi.placeholder"),
                                            className: cx("w-full h-full", "rounded-[7.10625px]", "bg-transparent", "pl-[12px] pr-[52px]", "text-[12.4359px] leading-[17px] font-normal", "text-[#56637E]", "placeholder:text-[#56637E]", "outline-none", "focus:ring-2 focus:ring-black/10")
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/dashboard/AskAISection.jsx",
                                            lineNumber: 158,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: handleSend,
                                            className: cx("absolute right-[10px] top-1/2 -translate-y-1/2", "w-[31.98px] h-[31.98px]", "grid place-items-center", "rounded-[7.10625px]", "hover:bg-black/5 transition", loading ? "opacity-60 cursor-not-allowed" : ""),
                                            "aria-label": t("dashboard.askAi.send"),
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__["Send"], {
                                                size: 18,
                                                className: "text-[rgba(69,98,136,0.7)]"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/dashboard/AskAISection.jsx",
                                                lineNumber: 169,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/dashboard/AskAISection.jsx",
                                            lineNumber: 168,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/dashboard/AskAISection.jsx",
                                    lineNumber: 157,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "h-4 md:hidden"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/dashboard/AskAISection.jsx",
                                    lineNumber: 173,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/dashboard/AskAISection.jsx",
                            lineNumber: 156,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/dashboard/AskAISection.jsx",
                    lineNumber: 107,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/dashboard/AskAISection.jsx",
            lineNumber: 104,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/dashboard/AskAISection.jsx",
        lineNumber: 101,
        columnNumber: 10
    }, this);
}
_s(AskAISection, "S6aXRAEg7KBl5MVbjxOEGK7PxPw=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$useI18n$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"]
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

//# sourceMappingURL=src_c77a873a._.js.map