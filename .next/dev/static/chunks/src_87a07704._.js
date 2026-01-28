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
"[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>IntelligenceGraphHero
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/styled-jsx/style.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.js [app-client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-client] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/storage.jsx [app-client] (ecmascript)");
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
function IntelligenceGraphHero({ title = "The Intelligence Graph", subtitle = "Turning fragmented communication into a coherent, actionable map." }) {
    _s();
    const [projects, setProjects] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [fetching, setFetching] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$useI18n$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"])();
    const iTitle = t("mindMap.title", title);
    const iSubtitle = t("mindMap.subtitle", subtitle);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "IntelligenceGraphHero.useEffect": ()=>{
            const run = {
                "IntelligenceGraphHero.useEffect.run": async ()=>{
                    setFetching(true);
                    const finalUserId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getUserId"])();
                    console.log("✅ FINAL USER_ID (sent to API):", finalUserId);
                    const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["API"].mindMap({
                        user_id: finalUserId
                    });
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
                    const cleaned = list.map({
                        "IntelligenceGraphHero.useEffect.run.cleaned": (p)=>({
                                project_id: p?.project_id,
                                project_name: String(p?.project_name || "").trim(),
                                people_involved: Array.isArray(p?.people_involved) ? p.people_involved : [],
                                tasks: Array.isArray(p?.top_tasks) ? p.top_tasks : Array.isArray(p?.task_description) ? p.task_description : []
                            })
                    }["IntelligenceGraphHero.useEffect.run.cleaned"]).filter({
                        "IntelligenceGraphHero.useEffect.run.cleaned": (p_0)=>p_0.project_name.length > 0
                    }["IntelligenceGraphHero.useEffect.run.cleaned"]);
                    setProjects(cleaned);
                    setFetching(false);
                }
            }["IntelligenceGraphHero.useEffect.run"];
            run();
        }
    }["IntelligenceGraphHero.useEffect"], []);
    const items = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "IntelligenceGraphHero.useMemo[items]": ()=>projects.map({
                "IntelligenceGraphHero.useMemo[items]": (p_1)=>p_1.project_name
            }["IntelligenceGraphHero.useMemo[items]"])
    }["IntelligenceGraphHero.useMemo[items]"], [
        projects
    ]);
    const ALWAYS_BIG = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "IntelligenceGraphHero.useMemo[ALWAYS_BIG]": ()=>new Set(items.slice(0, 4))
    }["IntelligenceGraphHero.useMemo[ALWAYS_BIG]"], [
        items
    ]);
    const ALWAYS_SMALL = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "IntelligenceGraphHero.useMemo[ALWAYS_SMALL]": ()=>new Set(items.slice(4))
    }["IntelligenceGraphHero.useMemo[ALWAYS_SMALL]"], [
        items
    ]);
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [q, setQ] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [selected, setSelected] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [smallFocus, setSmallFocus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const wrapRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const inputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const innerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [innerBox, setInnerBox] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        w: 0,
        h: 0
    });
    const [graphH, setGraphH] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(560);
    const [hover, setHover] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const tooltipRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [toast, setToast] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        show: false,
        text: "",
        type: "info"
    });
    const showToast = (text, type = "info", ms = 2500)=>{
        setToast({
            show: true,
            text,
            type
        });
        window.clearTimeout(showToast._t);
        showToast._t = window.setTimeout(()=>{
            setToast((v)=>({
                    ...v,
                    show: false
                }));
        }, ms);
    };
    const filtered = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "IntelligenceGraphHero.useMemo[filtered]": ()=>{
            const s = q.trim().toLowerCase();
            if (!s) return items;
            return items.filter({
                "IntelligenceGraphHero.useMemo[filtered]": (x)=>x.toLowerCase().includes(s)
            }["IntelligenceGraphHero.useMemo[filtered]"]);
        }
    }["IntelligenceGraphHero.useMemo[filtered]"], [
        q,
        items
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "IntelligenceGraphHero.useEffect": ()=>{
            const onDown = {
                "IntelligenceGraphHero.useEffect.onDown": (e)=>{
                    if (!open) return;
                    if (!wrapRef.current) return;
                    if (!wrapRef.current.contains(e.target)) setOpen(false);
                }
            }["IntelligenceGraphHero.useEffect.onDown"];
            document.addEventListener("mousedown", onDown);
            return ({
                "IntelligenceGraphHero.useEffect": ()=>document.removeEventListener("mousedown", onDown)
            })["IntelligenceGraphHero.useEffect"];
        }
    }["IntelligenceGraphHero.useEffect"], [
        open
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "IntelligenceGraphHero.useEffect": ()=>{
            if (!open) return;
            requestAnimationFrame({
                "IntelligenceGraphHero.useEffect": ()=>{
                    const el = inputRef.current;
                    if (!el) return;
                    el.focus();
                    const len = el.value.length;
                    el.setSelectionRange(len, len);
                }
            }["IntelligenceGraphHero.useEffect"]);
        }
    }["IntelligenceGraphHero.useEffect"], [
        open
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "IntelligenceGraphHero.useEffect": ()=>{
            const el_0 = innerRef.current;
            if (!el_0) return;
            const ro = new ResizeObserver({
                "IntelligenceGraphHero.useEffect": ()=>{
                    const r = el_0.getBoundingClientRect();
                    setInnerBox({
                        w: Math.round(r.width),
                        h: Math.round(r.height)
                    });
                }
            }["IntelligenceGraphHero.useEffect"]);
            ro.observe(el_0);
            const r_0 = el_0.getBoundingClientRect();
            setInnerBox({
                w: Math.round(r_0.width),
                h: Math.round(r_0.height)
            });
            return ({
                "IntelligenceGraphHero.useEffect": ()=>ro.disconnect()
            })["IntelligenceGraphHero.useEffect"];
        }
    }["IntelligenceGraphHero.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "IntelligenceGraphHero.useEffect": ()=>{
            const w = innerBox.w || 0;
            if (!w) return;
            const isMobile = w < 520;
            const baseByWidth = Math.round(w * (isMobile ? 0.58 : 0.46));
            const extraByCount = Math.min(isMobile ? 220 : 260, items.length * (isMobile ? 6 : 8));
            const minH = isMobile ? 480 : 520;
            const pad = isMobile ? 170 : 220;
            setGraphH(Math.max(minH, baseByWidth + pad + extraByCount));
        }
    }["IntelligenceGraphHero.useEffect"], [
        innerBox.w,
        items.length
    ]);
    const pick = (name)=>{
        setSelected(name);
        setQ(name);
        setOpen(false);
        if (ALWAYS_SMALL.has(name)) setSmallFocus(name);
        else setSmallFocus("");
    };
    const pickFromGraph = (name_0)=>{
        setSelected(name_0);
        setQ(name_0);
        setOpen(false);
        if (ALWAYS_SMALL.has(name_0)) setSmallFocus((v_0)=>v_0 === name_0 ? "" : name_0);
        else setSmallFocus("");
    };
    const clearSelection = ()=>{
        setSelected("");
        setQ("");
        setOpen(false);
        setSmallFocus("");
        requestAnimationFrame(()=>inputRef.current?.focus());
    };
    const showClear = Boolean(selected) || Boolean(smallFocus);
    const byName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "IntelligenceGraphHero.useMemo[byName]": ()=>{
            const m = new Map();
            for (const p_2 of projects)m.set(p_2.project_name, p_2);
            return m;
        }
    }["IntelligenceGraphHero.useMemo[byName]"], [
        projects
    ]);
    /* ---------------------------
     ACTIVE / FADE LOGIC
  --------------------------- */ const activeProject = smallFocus || selected || "";
    const isNotActive = (name_1)=>!!activeProject && name_1 !== activeProject;
    const chipIsNotActive = (projectName)=>!!activeProject && projectName !== activeProject;
    /* ---------------------------
     AUTO LAYOUT (balanced)
  --------------------------- */ const layout = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "IntelligenceGraphHero.useMemo[layout]": ()=>{
            const cx = 50;
            const cy = 48;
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
                "IntelligenceGraphHero.useMemo[layout]": (name_2, i)=>{
                    const a = (bigAngles[i] || -90) * (Math.PI / 180);
                    all.push({
                        name: name_2,
                        angle: a,
                        kind: "big"
                    });
                }
            }["IntelligenceGraphHero.useMemo[layout]"]);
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
                "IntelligenceGraphHero.useMemo[layout]": (name_3, i_0)=>{
                    if (i_0 % 2 === 0) topList.push(name_3);
                    else bottomList.push(name_3);
                }
            }["IntelligenceGraphHero.useMemo[layout]"]);
            const pushArc = {
                "IntelligenceGraphHero.useMemo[layout].pushArc": (names, arc)=>{
                    const n = names.length || 1;
                    const step = (arc.end - arc.start) / n;
                    names.forEach({
                        "IntelligenceGraphHero.useMemo[layout].pushArc": (name_4, i_1)=>{
                            const deg = arc.start + step * (i_1 + 0.5);
                            const a_0 = deg * (Math.PI / 180);
                            all.push({
                                name: name_4,
                                angle: a_0,
                                kind: "small"
                            });
                        }
                    }["IntelligenceGraphHero.useMemo[layout].pushArc"]);
                }
            }["IntelligenceGraphHero.useMemo[layout].pushArc"];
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
                    x: cx,
                    y: cy
                }
            ];
            all.forEach({
                "IntelligenceGraphHero.useMemo[layout]": (p_3, idx)=>{
                    const R = p_3.kind === "big" ? bigR : smallR;
                    const nx = cx + Math.cos(p_3.angle) * R.rx;
                    const ny = cy + Math.sin(p_3.angle) * R.ry;
                    const baseChx = cx + Math.cos(p_3.angle) * chipR.rx;
                    const baseChy = cy + Math.sin(p_3.angle) * chipR.ry;
                    const perp = p_3.angle + Math.PI / 2;
                    const wobble = (idx % 2 === 0 ? 1 : -1) * (p_3.kind === "big" ? 1.0 : 1.6);
                    const chx = baseChx + Math.cos(perp) * wobble;
                    const chy = baseChy + Math.sin(perp) * wobble;
                    nodes.push({
                        id: `chip:${p_3.name}`,
                        kind: "chip",
                        for: p_3.name,
                        x: clamp(chx, 4, 96),
                        y: clamp(chy, 6, 94),
                        label: ({
                            "IntelligenceGraphHero.useMemo[layout]": ()=>{
                                const proj = projects.find({
                                    "IntelligenceGraphHero.useMemo[layout].proj": (x_0)=>x_0.project_name === p_3.name
                                }["IntelligenceGraphHero.useMemo[layout].proj"]);
                                const people = Array.isArray(proj?.people_involved) ? proj.people_involved : [];
                                const letters = people.map({
                                    "IntelligenceGraphHero.useMemo[layout].letters": (nm)=>String(nm || "").trim()
                                }["IntelligenceGraphHero.useMemo[layout].letters"]).filter(Boolean).map({
                                    "IntelligenceGraphHero.useMemo[layout].letters": (nm_0)=>nm_0[0]?.toUpperCase()
                                }["IntelligenceGraphHero.useMemo[layout].letters"]).filter(Boolean);
                                const text_0 = letters.slice(0, 3).join("");
                                return text_0 || makeAcronym(p_3.name);
                            }
                        })["IntelligenceGraphHero.useMemo[layout]"]()
                    });
                    nodes.push({
                        id: p_3.name,
                        kind: p_3.kind,
                        x: clamp(nx, 4, 96),
                        y: clamp(ny, 6, 94),
                        label: breakLabel(p_3.name)
                    });
                }
            }["IntelligenceGraphHero.useMemo[layout]"]);
            const sizeFor = {
                "IntelligenceGraphHero.useMemo[layout].sizeFor": (k)=>{
                    if (k === "big") return 7.8;
                    if (k === "small") return 6.8;
                    if (k === "chip") return 3.0;
                    return 0;
                }
            }["IntelligenceGraphHero.useMemo[layout].sizeFor"];
            const mobilityFor = {
                "IntelligenceGraphHero.useMemo[layout].mobilityFor": (k_0)=>{
                    if (k_0 === "big") return 0.35;
                    if (k_0 === "small") return 1.0;
                    if (k_0 === "chip") return 0.85;
                    return 0;
                }
            }["IntelligenceGraphHero.useMemo[layout].mobilityFor"];
            const movable = nodes.filter({
                "IntelligenceGraphHero.useMemo[layout].movable": (n_0)=>n_0.kind !== "center"
            }["IntelligenceGraphHero.useMemo[layout].movable"]);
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
                        const minDist = sizeFor(a_1.kind) + sizeFor(b.kind) + (isSameProjectPair ? 1.2 : 2.0);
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
                if (!moved) break;
            }
            const edges = [];
            all.forEach({
                "IntelligenceGraphHero.useMemo[layout]": (p_4)=>{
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
            }["IntelligenceGraphHero.useMemo[layout]"]);
            return {
                nodes,
                edges
            };
        }
    }["IntelligenceGraphHero.useMemo[layout]"], [
        items,
        projects
    ]);
    const nodes_0 = layout.nodes;
    const edges_0 = layout.edges;
    const nodePx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "IntelligenceGraphHero.useMemo[nodePx]": ()=>{
            const map = new Map();
            for (const n_1 of nodes_0){
                map.set(n_1.id, {
                    ...n_1,
                    px: n_1.x / 100 * innerBox.w,
                    py: n_1.y / 100 * innerBox.h
                });
            }
            return map;
        }
    }["IntelligenceGraphHero.useMemo[nodePx]"], [
        nodes_0,
        innerBox.w,
        innerBox.h
    ]);
    const smallState = (name_5)=>{
        if (!ALWAYS_SMALL.has(name_5)) return {
            scale: 1,
            opacity: 1
        };
        if (!smallFocus) return {
            scale: 1,
            opacity: 1
        };
        if (smallFocus === name_5) return {
            scale: 1.12,
            opacity: 1
        };
        return {
            scale: 0.95,
            opacity: 0.55
        };
    };
    const onMoveInInner = (e_0)=>{
        if (!innerRef.current) return;
        if (!hover) return;
        const r_1 = innerRef.current.getBoundingClientRect();
        const x_1 = e_0.clientX - r_1.left;
        const y = e_0.clientY - r_1.top;
        setHover((h)=>h ? {
                ...h,
                x: x_1,
                y
            } : h);
    };
    const showTooltip = hover && hover.name && byName.get(hover.name);
    const tooltipData = showTooltip ? byName.get(hover.name) : null;
    const getProjectForEdge = (e_1)=>{
        if (e_1.from === "center" && String(e_1.to || "").startsWith("chip:")) {
            return String(e_1.to).slice("chip:".length);
        }
        if (String(e_1.from || "").startsWith("chip:")) {
            return String(e_1.to || "").startsWith("chip:") ? String(e_1.to).slice("chip:".length) : String(e_1.to || "").replace(/^chip:/, "");
        }
        if (String(e_1.to || "").startsWith("chip:")) return String(e_1.to).slice("chip:".length);
        return String(e_1.to || "");
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "jsx-843b067f0129a497" + " " + "w-full",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "jsx-843b067f0129a497" + " " + "w-full overflow-hidden bg-white",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "jsx-843b067f0129a497" + " " + "relative px-4 sm:px-6 pt-5 sm:pt-6 pb-5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    background: "linear-gradient(116.63deg, #F3F6FF 0.28%, #F3EDF7 50.14%, #FDF3F9 100%)"
                                },
                                className: "jsx-843b067f0129a497" + " " + "pointer-events-none absolute inset-0"
                            }, void 0, false, {
                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                lineNumber: 466,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "jsx-843b067f0129a497" + " " + "relative flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 sm:gap-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-843b067f0129a497" + " " + "min-w-0",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "jsx-843b067f0129a497" + " " + "text-[24px] sm:text-[28px] leading-[1.15] font-semibold text-black",
                                                children: iTitle
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                lineNumber: 472,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "jsx-843b067f0129a497" + " " + "mt-1 text-[12px] sm:text-[13px] text-black/60",
                                                children: iSubtitle
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                lineNumber: 475,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                        lineNumber: 471,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        ref: wrapRef,
                                        className: "jsx-843b067f0129a497" + " " + "relative w-full sm:w-auto",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                onClick: ()=>setOpen(true),
                                                className: "jsx-843b067f0129a497" + " " + ([
                                                    "w-full sm:w-[280px] h-11",
                                                    "rounded-xl bg-white",
                                                    "border border-black/10",
                                                    "px-3",
                                                    "flex items-center justify-between gap-2",
                                                    "shadow-[0_12px_30px_rgba(0,0,0,0.08)]"
                                                ].join(" ") || ""),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-843b067f0129a497" + " " + "flex items-center gap-2 min-w-0 flex-1",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                                                size: 16,
                                                                className: "text-black/35 shrink-0"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                lineNumber: 483,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                ref: inputRef,
                                                                value: q,
                                                                onChange: (e_2)=>{
                                                                    const val = e_2.target.value;
                                                                    setQ(val);
                                                                    if (!open) setOpen(true);
                                                                    if (selected && val !== selected) setSelected("");
                                                                    if (smallFocus && val !== smallFocus) setSmallFocus("");
                                                                },
                                                                placeholder: "Search project",
                                                                className: "jsx-843b067f0129a497" + " " + ([
                                                                    "w-full bg-transparent",
                                                                    "text-[13px] font-medium text-black/70",
                                                                    "outline-none",
                                                                    "placeholder:text-black/35"
                                                                ].join(" ") || "")
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                lineNumber: 484,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                        lineNumber: 482,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-843b067f0129a497" + " " + "flex items-center gap-1",
                                                        children: [
                                                            showClear && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                type: "button",
                                                                onClick: (e_3)=>{
                                                                    e_3.stopPropagation();
                                                                    clearSelection();
                                                                },
                                                                "aria-label": "Clear selection",
                                                                title: "Clear",
                                                                className: "jsx-843b067f0129a497" + " " + "w-7 h-7 rounded-md grid place-items-center text-black/35 hover:text-black/60 hover:bg-black/[0.04] transition",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                                    size: 16
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                    lineNumber: 498,
                                                                    columnNumber: 23
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                lineNumber: 494,
                                                                columnNumber: 33
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                type: "button",
                                                                onClick: (e_4)=>{
                                                                    e_4.stopPropagation();
                                                                    setOpen((v_1)=>!v_1);
                                                                },
                                                                "aria-label": "Toggle dropdown",
                                                                className: "jsx-843b067f0129a497" + " " + "w-7 h-7 rounded-md grid place-items-center text-black/35 hover:bg-black/[0.04]",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                                    size: 18,
                                                                    className: [
                                                                        "transition-transform",
                                                                        open ? "rotate-180" : "rotate-0"
                                                                    ].join(" ")
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                    lineNumber: 505,
                                                                    columnNumber: 21
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                lineNumber: 501,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                        lineNumber: 493,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                lineNumber: 481,
                                                columnNumber: 15
                                            }, this),
                                            open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "jsx-843b067f0129a497" + " " + ([
                                                    "absolute right-0 mt-0 z-[50]",
                                                    "w-full sm:w-[280px]",
                                                    "rounded-xl bg-white",
                                                    "border border-black/10",
                                                    "shadow-[0_18px_45px_rgba(0,0,0,0.14)]",
                                                    "overflow-hidden"
                                                ].join(" ") || ""),
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "jsx-843b067f0129a497" + " " + "max-h-[260px] overflow-auto no-scrollbar",
                                                    children: [
                                                        filtered.map((x_2)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                type: "button",
                                                                onClick: ()=>pick(x_2),
                                                                className: "jsx-843b067f0129a497" + " " + ([
                                                                    "w-full text-left",
                                                                    "px-4 py-3",
                                                                    "text-[13px] text-black/70",
                                                                    "bg-white",
                                                                    "hover:bg-black/[0.03]",
                                                                    "border-b border-black/5 last:border-b-0",
                                                                    x_2 === selected ? "font-semibold" : ""
                                                                ].join(" ") || ""),
                                                                children: x_2
                                                            }, x_2, false, {
                                                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                lineNumber: 512,
                                                                columnNumber: 42
                                                            }, this)),
                                                        !filtered.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "jsx-843b067f0129a497" + " " + "px-4 py-6 text-[13px] text-black/50",
                                                            children: "No results"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                            lineNumber: 516,
                                                            columnNumber: 42
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                    lineNumber: 511,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                lineNumber: 510,
                                                columnNumber: 24
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                        lineNumber: 480,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                lineNumber: 470,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                        lineNumber: 465,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "jsx-843b067f0129a497" + " " + "h-px w-full bg-black/10"
                    }, void 0, false, {
                        fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                        lineNumber: 525,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            height: graphH
                        },
                        className: "jsx-843b067f0129a497" + " " + "relative w-full rounded-2xl bg-white overflow-hidden",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    background: "linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(246,247,255,1) 70%, rgba(245,238,255,1) 100%)"
                                },
                                className: "jsx-843b067f0129a497" + " " + "pointer-events-none absolute inset-0"
                            }, void 0, false, {
                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                lineNumber: 530,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                ref: innerRef,
                                onMouseMove: onMoveInInner,
                                onMouseLeave: ()=>setHover(null),
                                className: "jsx-843b067f0129a497" + " " + "absolute inset-4 sm:inset-10",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-843b067f0129a497" + " " + "pointer-events-none absolute inset-0",
                                        children: Array.from({
                                            length: 18
                                        }).map((_, i_3)=>{
                                            const left = i_3 * 37 % 100;
                                            const top = i_3 * 53 % 100 * 0.95;
                                            const s_0 = 3 + i_3 % 3;
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                style: {
                                                    left: `${left}%`,
                                                    top: `${top}%`,
                                                    width: s_0,
                                                    height: s_0,
                                                    opacity: 0.22,
                                                    background: "rgba(120,140,255,0.35)"
                                                },
                                                className: "jsx-843b067f0129a497" + " " + "absolute rounded-full"
                                            }, i_3, false, {
                                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                lineNumber: 542,
                                                columnNumber: 22
                                            }, this);
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                        lineNumber: 535,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-843b067f0129a497" + " " + "absolute inset-0 z-10 pointer-events-none",
                                        children: innerBox.w > 0 && innerBox.h > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                            width: innerBox.w,
                                            height: innerBox.h,
                                            viewBox: `0 0 ${innerBox.w} ${innerBox.h}`,
                                            style: {
                                                overflow: "visible"
                                            },
                                            className: "jsx-843b067f0129a497" + " " + "absolute inset-0",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                                                    className: "jsx-843b067f0129a497",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("filter", {
                                                            id: "pulseGlow",
                                                            x: "-80%",
                                                            y: "-80%",
                                                            width: "260%",
                                                            height: "260%",
                                                            className: "jsx-843b067f0129a497",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("feGaussianBlur", {
                                                                    stdDeviation: "6",
                                                                    result: "blur",
                                                                    className: "jsx-843b067f0129a497"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                    lineNumber: 559,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("feColorMatrix", {
                                                                    in: "blur",
                                                                    type: "matrix",
                                                                    values: " 1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 0.55 0",
                                                                    result: "glow",
                                                                    className: "jsx-843b067f0129a497"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                    lineNumber: 560,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("feMerge", {
                                                                    className: "jsx-843b067f0129a497",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("feMergeNode", {
                                                                            in: "glow",
                                                                            className: "jsx-843b067f0129a497"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                            lineNumber: 566,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("feMergeNode", {
                                                                            in: "SourceGraphic",
                                                                            className: "jsx-843b067f0129a497"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                            lineNumber: 567,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                    lineNumber: 565,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                            lineNumber: 558,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("filter", {
                                                            id: "softGlow",
                                                            x: "-50%",
                                                            y: "-50%",
                                                            width: "200%",
                                                            height: "200%",
                                                            className: "jsx-843b067f0129a497",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("feGaussianBlur", {
                                                                stdDeviation: "3.5",
                                                                className: "jsx-843b067f0129a497"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                lineNumber: 572,
                                                                columnNumber: 23
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                            lineNumber: 571,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                    lineNumber: 557,
                                                    columnNumber: 19
                                                }, this),
                                                edges_0.map((e_5, idx_0)=>{
                                                    const A = nodePx.get(e_5.from);
                                                    const B = nodePx.get(e_5.to);
                                                    if (!A || !B) return null;
                                                    const projectName_0 = getProjectForEdge(e_5);
                                                    // ✅ only clicked project full visible, others dim (but visible)
                                                    const fadeEdge = activeProject && projectName_0 !== activeProject;
                                                    const opacity = fadeEdge ? 0.22 : 1;
                                                    const x1 = A.px, y1 = A.py;
                                                    const x2 = B.px, y2 = B.py;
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
                                                    // ✅ STRAIGHT LINE (no wavy)
                                                    const dPath = `M ${sx} ${sy} L ${ex} ${ey}`;
                                                    const coreStroke = "rgba(85,110,255,0.95)";
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                                        style: {
                                                            opacity,
                                                            transition: "opacity 260ms ease"
                                                        },
                                                        className: "jsx-843b067f0129a497",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: dPath,
                                                                fill: "none",
                                                                strokeWidth: 10,
                                                                strokeLinecap: "round",
                                                                filter: "url(#softGlow)",
                                                                className: "jsx-843b067f0129a497"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                lineNumber: 611,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: dPath,
                                                                fill: "none",
                                                                stroke: coreStroke,
                                                                strokeWidth: 1.8,
                                                                strokeLinecap: "round",
                                                                style: {
                                                                    filter: "drop-shadow(0 2px 10px rgba(120,110,255,0.18))"
                                                                },
                                                                className: "jsx-843b067f0129a497"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                lineNumber: 612,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: dPath,
                                                                fill: "none",
                                                                pathLength: "1000",
                                                                stroke: "rgba(240,245,255,0.95)",
                                                                strokeWidth: 1.2,
                                                                strokeLinecap: "round",
                                                                strokeDasharray: "30 930",
                                                                filter: "url(#pulseGlow)",
                                                                className: "jsx-843b067f0129a497",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("animate", {
                                                                    attributeName: "stroke-dashoffset",
                                                                    from: "0",
                                                                    to: "-1000",
                                                                    dur: "2.2s",
                                                                    repeatCount: "indefinite",
                                                                    className: "jsx-843b067f0129a497"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                    lineNumber: 616,
                                                                    columnNumber: 27
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                lineNumber: 615,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, idx_0, true, {
                                                        fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                        lineNumber: 607,
                                                        columnNumber: 24
                                                    }, this);
                                                })
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                            lineNumber: 554,
                                            columnNumber: 52
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                        lineNumber: 553,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-843b067f0129a497" + " " + "absolute inset-0 z-20 flex items-center justify-center pointer-events-none",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "jsx-843b067f0129a497" + " " + "relative z-20 w-[140px] sm:w-[190px] lg:w-[240px] aspect-[1/1]",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                src: "/images/brain.png",
                                                alt: "Mind Graph",
                                                fill: true,
                                                className: "object-contain select-none",
                                                priority: true,
                                                draggable: false
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                lineNumber: 625,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                            lineNumber: 624,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                        lineNumber: 623,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-843b067f0129a497" + " " + "absolute inset-0 z-30",
                                        children: nodes_0.map((n_2)=>{
                                            if (n_2.kind === "center") return null;
                                            // CHIP
                                            if (n_2.kind === "chip") {
                                                const projectName_1 = n_2.for;
                                                const p_5 = byName.get(projectName_1);
                                                const isFaded = chipIsNotActive(projectName_1);
                                                const textOpacity = isFaded ? 0.75 : 1;
                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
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
                                                    onClick: ()=>pickFromGraph(projectName_1),
                                                    onMouseEnter: (e_6)=>{
                                                        if (!p_5) return;
                                                        const r_2 = innerRef.current?.getBoundingClientRect();
                                                        if (!r_2) return;
                                                        setHover({
                                                            type: "chip",
                                                            name: projectName_1,
                                                            x: e_6.clientX - r_2.left,
                                                            y: e_6.clientY - r_2.top
                                                        });
                                                    },
                                                    onMouseLeave: ()=>setHover(null),
                                                    title: projectName_1,
                                                    className: "jsx-843b067f0129a497" + " " + ([
                                                        "absolute",
                                                        "rounded-full",
                                                        "shadow-[0_10px_22px_rgba(80,110,255,0.25)]",
                                                        "grid place-items-center",
                                                        "font-semibold",
                                                        "select-none",
                                                        "cursor-pointer",
                                                        "overflow-hidden",
                                                        "focus:outline-none"
                                                    ].join(" ") || ""),
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            style: {
                                                                background: "#6a7cff"
                                                            },
                                                            className: "jsx-843b067f0129a497" + " " + "pointer-events-none absolute inset-0 rounded-full"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                            lineNumber: 659,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            style: {
                                                                opacity: textOpacity
                                                            },
                                                            className: "jsx-843b067f0129a497" + " " + "relative text-white",
                                                            children: n_2.label
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                            lineNumber: 662,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, n_2.id, true, {
                                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                    lineNumber: 639,
                                                    columnNumber: 24
                                                }, this);
                                            }
                                            // BIG
                                            if (n_2.kind === "big") {
                                                const p_6 = byName.get(n_2.id);
                                                const faded = isNotActive(n_2.id);
                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: ()=>pickFromGraph(n_2.id),
                                                    onMouseEnter: (e_7)=>{
                                                        if (!p_6) return;
                                                        const r_3 = innerRef.current?.getBoundingClientRect();
                                                        if (!r_3) return;
                                                        setHover({
                                                            type: "node",
                                                            name: n_2.id,
                                                            x: e_7.clientX - r_3.left,
                                                            y: e_7.clientY - r_3.top
                                                        });
                                                    },
                                                    onMouseLeave: ()=>setHover(null),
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
                                                    className: "jsx-843b067f0129a497" + " " + ([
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
                                                    ].join(" ") || ""),
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            style: {
                                                                background: "radial-gradient(circle at 35% 30%, rgba(120,160,255,0.22) 0%, rgba(255,255,255,0) 60%)"
                                                            },
                                                            className: "jsx-843b067f0129a497" + " " + "pointer-events-none absolute inset-0 rounded-full"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                            lineNumber: 694,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "jsx-843b067f0129a497" + " " + "relative text-[12px] sm:text-[13px] font-semibold text-[#2a2a2a] leading-[1.05] whitespace-pre-line",
                                                            children: n_2.label
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                            lineNumber: 697,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, n_2.id, true, {
                                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                    lineNumber: 674,
                                                    columnNumber: 24
                                                }, this);
                                            }
                                            // SMALL
                                            if (n_2.kind === "small") {
                                                const st = smallState(n_2.id);
                                                const p_7 = byName.get(n_2.id);
                                                const faded_0 = isNotActive(n_2.id);
                                                const fadeOpacity = faded_0 ? 0.9 : 1;
                                                const fadeScale = faded_0 ? 0.5 : 1;
                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: ()=>pickFromGraph(n_2.id),
                                                    onMouseEnter: (e_8)=>{
                                                        if (!p_7) return;
                                                        const r_4 = innerRef.current?.getBoundingClientRect();
                                                        if (!r_4) return;
                                                        setHover({
                                                            type: "node",
                                                            name: n_2.id,
                                                            x: e_8.clientX - r_4.left,
                                                            y: e_8.clientY - r_4.top
                                                        });
                                                    },
                                                    onMouseLeave: ()=>setHover(null),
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
                                                    className: "jsx-843b067f0129a497" + " " + ([
                                                        "absolute",
                                                        "rounded-full",
                                                        "border border-[#7f93ff]/30",
                                                        "shadow-[0_14px_30px_rgba(80,110,255,0.14)]",
                                                        "grid place-items-center",
                                                        "px-4",
                                                        "focus:outline-none",
                                                        "overflow-hidden",
                                                        selected === n_2.id ? "ring-2 ring-[#6a7cff]/45" : ""
                                                    ].join(" ") || ""),
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        style: {
                                                            opacity: st.opacity * (faded_0 ? 0.85 : 1)
                                                        },
                                                        className: "jsx-843b067f0129a497" + " " + "relative text-[12px] font-semibold text-[#2a2a2a] leading-[1.05] text-center whitespace-pre-line",
                                                        children: n_2.label
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                        lineNumber: 730,
                                                        columnNumber: 23
                                                    }, this)
                                                }, n_2.id, false, {
                                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                    lineNumber: 710,
                                                    columnNumber: 24
                                                }, this);
                                            }
                                            return null;
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                        lineNumber: 629,
                                        columnNumber: 13
                                    }, this),
                                    showTooltip && tooltipData && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        ref: tooltipRef,
                                        style: {
                                            left: clamp(hover.x + 14, 10, (innerBox.w || 0) - Math.min(340, Math.max(0, (innerBox.w || 0) - 20))),
                                            top: clamp(hover.y + 14, 10, (innerBox.h || 0) - 180)
                                        },
                                        className: "jsx-843b067f0129a497" + " " + "pointer-events-none absolute z-[80]",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "jsx-843b067f0129a497" + " " + "w-[320px] max-w-[86vw] sm:max-w-[78vw] rounded-2xl border border-black/10 bg-white/85 backdrop-blur-md shadow-[0_18px_45px_rgba(0,0,0,0.12)] p-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "jsx-843b067f0129a497" + " " + "text-[13px] font-semibold text-black",
                                                    children: tooltipData.project_name
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                    lineNumber: 746,
                                                    columnNumber: 19
                                                }, this),
                                                hover?.type === "chip" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "jsx-843b067f0129a497" + " " + "mt-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "jsx-843b067f0129a497" + " " + "text-[11px] font-semibold text-black/55",
                                                            children: "People"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                            lineNumber: 751,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "jsx-843b067f0129a497" + " " + "mt-1 flex flex-wrap gap-2",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                                    className: "jsx-843b067f0129a497" + " " + "mt-1 space-y-1",
                                                                    children: [
                                                                        (tooltipData.people_involved || []).map((person, idx_1)=>{
                                                                            // ✅ priority source (agar aapke API me hai)
                                                                            // 1) person object ho to direct
                                                                            const name_6 = typeof person === "object" ? (person?.name || person?.employee_name || person?.employee || "").toString() : String(person || "");
                                                                            const pr = typeof person === "object" ? person?.employee_priority ?? person?.priority ?? null : null;
                                                                            if (!name_6.trim()) return null;
                                                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                className: "jsx-843b067f0129a497" + " " + "flex items-start justify-between gap-3",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                        className: "jsx-843b067f0129a497" + " " + "text-[12px] text-black/75",
                                                                                        children: [
                                                                                            "• ",
                                                                                            name_6
                                                                                        ]
                                                                                    }, void 0, true, {
                                                                                        fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                                        lineNumber: 764,
                                                                                        columnNumber: 33
                                                                                    }, this),
                                                                                    pr !== null && pr !== undefined && pr !== "" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                        className: "jsx-843b067f0129a497" + " " + "shrink-0 text-[11px] px-2 py-0.5 rounded-full bg-black/[0.04] text-black/70 border border-black/5",
                                                                                        children: pr
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                                        lineNumber: 768,
                                                                                        columnNumber: 82
                                                                                    }, this)
                                                                                ]
                                                                            }, `${name_6}-${idx_1}`, true, {
                                                                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                                lineNumber: 763,
                                                                                columnNumber: 30
                                                                            }, this);
                                                                        }),
                                                                        (!tooltipData.people_involved || tooltipData.people_involved.length === 0) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                            className: "jsx-843b067f0129a497" + " " + "text-[12px] text-black/45",
                                                                            children: "No people"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                            lineNumber: 774,
                                                                            columnNumber: 106
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                    lineNumber: 756,
                                                                    columnNumber: 25
                                                                }, this),
                                                                (!tooltipData.people_involved || tooltipData.people_involved.length === 0) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "jsx-843b067f0129a497" + " " + "text-[12px] text-black/45",
                                                                    children: "No people"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                    lineNumber: 777,
                                                                    columnNumber: 104
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                            lineNumber: 755,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                    lineNumber: 750,
                                                    columnNumber: 46
                                                }, this),
                                                hover?.type === "node" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "jsx-843b067f0129a497" + " " + "mt-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "jsx-843b067f0129a497" + " " + "flex items-center justify-between gap-3",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "jsx-843b067f0129a497" + " " + "text-[11px] font-semibold text-black/55",
                                                                    children: "Tasks"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                    lineNumber: 785,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "jsx-843b067f0129a497" + " " + "flex items-center gap-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "jsx-843b067f0129a497" + " " + "text-[11px] font-semibold text-black/55",
                                                                            children: "Employee Priority"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                            lineNumber: 788,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "jsx-843b067f0129a497" + " " + "text-[11px] px-2 py-0.5 rounded-full bg-black/[0.04] text-black/70 border border-black/5",
                                                                            children: tooltipData?.employee_priority ?? "—"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                            lineNumber: 791,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                    lineNumber: 787,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                            lineNumber: 784,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                            className: "jsx-843b067f0129a497" + " " + "mt-2 space-y-1",
                                                            children: [
                                                                (tooltipData?.tasks || tooltipData?.task_description || []).map((t_0, idx_2)=>{
                                                                    const desc = typeof t_0 === "string" ? t_0 : String(t_0?.task_description || t_0?.description || "").trim();
                                                                    const pr_0 = typeof t_0 === "object" && t_0 !== null ? t_0?.employee_priority ?? t_0?.priority : null;
                                                                    if (!desc) return null;
                                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                        className: "jsx-843b067f0129a497" + " " + "flex items-start justify-between gap-3",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "jsx-843b067f0129a497" + " " + "text-[12px] text-black/75",
                                                                                children: [
                                                                                    "• ",
                                                                                    desc
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                                lineNumber: 803,
                                                                                columnNumber: 31
                                                                            }, this),
                                                                            pr_0 !== null && pr_0 !== undefined && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "jsx-843b067f0129a497" + " " + "shrink-0 text-[11px] px-2 py-0.5 rounded-full bg-black/[0.04] text-black/70 border border-black/5",
                                                                                children: pr_0
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                                lineNumber: 807,
                                                                                columnNumber: 71
                                                                            }, this)
                                                                        ]
                                                                    }, `${desc}-${idx_2}`, true, {
                                                                        fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                        lineNumber: 802,
                                                                        columnNumber: 28
                                                                    }, this);
                                                                }),
                                                                !tooltipData?.tasks?.length && !tooltipData?.task_description?.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                    className: "jsx-843b067f0129a497" + " " + "text-[12px] text-black/45",
                                                                    children: "No tasks"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                    lineNumber: 813,
                                                                    columnNumber: 99
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                            lineNumber: 797,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                    lineNumber: 783,
                                                    columnNumber: 46
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                            lineNumber: 745,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                        lineNumber: 741,
                                        columnNumber: 44
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                lineNumber: 534,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "jsx-843b067f0129a497" + " " + "pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.0)_0%,rgba(255,255,255,0.12)_70%,rgba(255,255,255,0.22)_100%)]"
                            }, void 0, false, {
                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                lineNumber: 821,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                        lineNumber: 527,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                lineNumber: 464,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                id: "843b067f0129a497",
                children: ".no-scrollbar::-webkit-scrollbar{width:0;height:0}.no-scrollbar{-ms-overflow-style:none;scrollbar-width:none}"
            }, void 0, false, void 0, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "jsx-843b067f0129a497" + " " + ([
                    "fixed left-1/2 bottom-5 z-[9999] -translate-x-1/2",
                    "transition-all duration-300",
                    toast.show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"
                ].join(" ") || ""),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "jsx-843b067f0129a497" + " " + ([
                        "min-w-[280px] max-w-[92vw] sm:min-w-[360px]",
                        "rounded-2xl border border-black/10",
                        "px-4 py-3 shadow-[0_18px_45px_rgba(0,0,0,0.16)]",
                        "backdrop-blur-md",
                        toast.type === "error" ? "bg-red-50/90 text-red-900" : toast.type === "success" ? "bg-emerald-50/90 text-emerald-900" : "bg-white/85 text-black"
                    ].join(" ") || ""),
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "jsx-843b067f0129a497" + " " + "flex items-start justify-between gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "jsx-843b067f0129a497" + " " + "text-[13px] font-semibold leading-[1.25]",
                                children: toast.text
                            }, void 0, false, {
                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                lineNumber: 839,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setToast((v_2)=>({
                                            ...v_2,
                                            show: false
                                        })),
                                "aria-label": "Close",
                                title: "Close",
                                className: "jsx-843b067f0129a497" + " " + "shrink-0 rounded-md p-1 text-black/45 hover:text-black/70 hover:bg-black/[0.04]",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                    size: 16
                                }, void 0, false, {
                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                    lineNumber: 846,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                lineNumber: 842,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                        lineNumber: 838,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                    lineNumber: 837,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                lineNumber: 836,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
        lineNumber: 463,
        columnNumber: 10
    }, this);
}
_s(IntelligenceGraphHero, "0AUzIfrwOirk4yY+FdOkqQvG7qQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$useI18n$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useI18n"]
    ];
});
_c = IntelligenceGraphHero;
var _c;
__turbopack_context__.k.register(_c, "IntelligenceGraphHero");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_87a07704._.js.map