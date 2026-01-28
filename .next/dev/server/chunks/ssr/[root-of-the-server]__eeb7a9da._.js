module.exports = [
"[externals]/util [external] (util, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("util", () => require("util"));

module.exports = mod;
}),
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[externals]/http [external] (http, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("http", () => require("http"));

module.exports = mod;
}),
"[externals]/https [external] (https, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("https", () => require("https"));

module.exports = mod;
}),
"[externals]/url [external] (url, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("url", () => require("url"));

module.exports = mod;
}),
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/http2 [external] (http2, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("http2", () => require("http2"));

module.exports = mod;
}),
"[externals]/assert [external] (assert, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("assert", () => require("assert"));

module.exports = mod;
}),
"[externals]/tty [external] (tty, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("tty", () => require("tty"));

module.exports = mod;
}),
"[externals]/os [external] (os, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("os", () => require("os"));

module.exports = mod;
}),
"[externals]/zlib [external] (zlib, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
}),
"[externals]/events [external] (events, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),
"[project]/src/lib/axiosInstance.jsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/axios/lib/axios.js [app-ssr] (ecmascript)");
;
const axiosInstance = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].create({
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
}),
"[project]/src/lib/storage.jsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
    if ("TURBOPACK compile-time truthy", 1) return;
    //TURBOPACK unreachable
    ;
};
const getUserId = ()=>{
    if ("TURBOPACK compile-time truthy", 1) return "";
    //TURBOPACK unreachable
    ;
};
const clearUserId = ()=>{
    if ("TURBOPACK compile-time truthy", 1) return;
    //TURBOPACK unreachable
    ;
};
}),
"[project]/src/lib/api.jsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "API",
    ()=>API
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$axiosInstance$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/axiosInstance.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/storage.jsx [app-ssr] (ecmascript)");
;
;
const API = {
    login: async ({ email, password })=>{
        const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$axiosInstance$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post("/auth/login", {
            email,
            password
        });
        if (data?.success && data?.user_id) {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["saveUserId"])(data.user_id);
        }
        return data;
    },
    signup: async ({ email, password, access_key, user_name })=>{
        const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$axiosInstance$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post("/auth/signup", {
            email,
            password,
            access_key,
            user_name
        });
        if (data?.success && data?.user_id) {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["saveUserId"])(data.user_id);
        }
        return data;
    },
    chat: async ({ query })=>{
        const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$axiosInstance$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post("/chat", {
            query
        });
        return data;
    },
    mindMap: async ({ user_id })=>{
        try {
            const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$axiosInstance$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post("/mind_map", {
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
            const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$axiosInstance$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post("/top_priorities", {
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
            const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$axiosInstance$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].request({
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
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["clearUserId"])();
        return {
            success: true
        };
    }
};
}),
"[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>IntelligenceGraphHero
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/styled-jsx/style.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.js [app-ssr] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-ssr] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/storage.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$useI18n$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/useI18n.js [app-ssr] (ecmascript)");
"use client";
;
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
    const [projects, setProjects] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [fetching, setFetching] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$useI18n$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useI18n"])();
    const iTitle = t("mindMap.title", title);
    const iSubtitle = t("mindMap.subtitle", subtitle);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const run = async ()=>{
            setFetching(true);
            const finalUserId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getUserId"])();
            console.log("✅ FINAL USER_ID (sent to API):", finalUserId);
            const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["API"].mindMap({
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
            const cleaned = list.map((p)=>({
                    project_id: p?.project_id,
                    project_name: String(p?.project_name || "").trim(),
                    people_involved: Array.isArray(p?.people_involved) ? p.people_involved : [],
                    tasks: Array.isArray(p?.top_tasks) ? p.top_tasks : Array.isArray(p?.task_description) ? p.task_description : []
                })).filter((p)=>p.project_name.length > 0);
            setProjects(cleaned);
            setFetching(false);
        };
        run();
    }, []);
    const items = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>projects.map((p)=>p.project_name), [
        projects
    ]);
    const ALWAYS_BIG = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>new Set(items.slice(0, 4)), [
        items
    ]);
    const ALWAYS_SMALL = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>new Set(items.slice(4)), [
        items
    ]);
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [q, setQ] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [selected, setSelected] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [smallFocus, setSmallFocus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const wrapRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const inputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const innerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [innerBox, setInnerBox] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        w: 0,
        h: 0
    });
    const [graphH, setGraphH] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(560);
    const [hover, setHover] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const tooltipRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [toast, setToast] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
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
    const filtered = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const s = q.trim().toLowerCase();
        if (!s) return items;
        return items.filter((x)=>x.toLowerCase().includes(s));
    }, [
        q,
        items
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const onDown = (e)=>{
            if (!open) return;
            if (!wrapRef.current) return;
            if (!wrapRef.current.contains(e.target)) setOpen(false);
        };
        document.addEventListener("mousedown", onDown);
        return ()=>document.removeEventListener("mousedown", onDown);
    }, [
        open
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!open) return;
        requestAnimationFrame(()=>{
            const el = inputRef.current;
            if (!el) return;
            el.focus();
            const len = el.value.length;
            el.setSelectionRange(len, len);
        });
    }, [
        open
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const el = innerRef.current;
        if (!el) return;
        const ro = new ResizeObserver(()=>{
            const r = el.getBoundingClientRect();
            setInnerBox({
                w: Math.round(r.width),
                h: Math.round(r.height)
            });
        });
        ro.observe(el);
        const r = el.getBoundingClientRect();
        setInnerBox({
            w: Math.round(r.width),
            h: Math.round(r.height)
        });
        return ()=>ro.disconnect();
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const w = innerBox.w || 0;
        if (!w) return;
        const isMobile = w < 520;
        const baseByWidth = Math.round(w * (isMobile ? 0.58 : 0.46));
        const extraByCount = Math.min(isMobile ? 220 : 260, items.length * (isMobile ? 6 : 8));
        const minH = isMobile ? 480 : 520;
        const pad = isMobile ? 170 : 220;
        setGraphH(Math.max(minH, baseByWidth + pad + extraByCount));
    }, [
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
    const pickFromGraph = (name)=>{
        setSelected(name);
        setQ(name);
        setOpen(false);
        if (ALWAYS_SMALL.has(name)) setSmallFocus((v)=>v === name ? "" : name);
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
    const byName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const m = new Map();
        for (const p of projects)m.set(p.project_name, p);
        return m;
    }, [
        projects
    ]);
    /* ---------------------------
     ACTIVE / FADE LOGIC
  --------------------------- */ const activeProject = smallFocus || selected || "";
    const isNotActive = (name)=>!!activeProject && name !== activeProject;
    const chipIsNotActive = (projectName)=>!!activeProject && projectName !== activeProject;
    /* ---------------------------
     AUTO LAYOUT (balanced)
  --------------------------- */ const layout = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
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
        bigNames.forEach((name, i)=>{
            const a = (bigAngles[i] || -90) * (Math.PI / 180);
            all.push({
                name,
                angle: a,
                kind: "big"
            });
        });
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
        rest.forEach((name, i)=>{
            if (i % 2 === 0) topList.push(name);
            else bottomList.push(name);
        });
        const pushArc = (names, arc)=>{
            const n = names.length || 1;
            const step = (arc.end - arc.start) / n;
            names.forEach((name, i)=>{
                const deg = arc.start + step * (i + 0.5);
                const a = deg * (Math.PI / 180);
                all.push({
                    name,
                    angle: a,
                    kind: "small"
                });
            });
        };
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
        all.forEach((p, idx)=>{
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
                label: (()=>{
                    const proj = projects.find((x)=>x.project_name === p.name);
                    const people = Array.isArray(proj?.people_involved) ? proj.people_involved : [];
                    const letters = people.map((nm)=>String(nm || "").trim()).filter(Boolean).map((nm)=>nm[0]?.toUpperCase()).filter(Boolean);
                    const text = letters.slice(0, 3).join("");
                    return text || makeAcronym(p.name);
                })()
            });
            nodes.push({
                id: p.name,
                kind: p.kind,
                x: clamp(nx, 4, 96),
                y: clamp(ny, 6, 94),
                label: breakLabel(p.name)
            });
        });
        const sizeFor = (k)=>{
            if (k === "big") return 7.8;
            if (k === "small") return 6.8;
            if (k === "chip") return 3.0;
            return 0;
        };
        const mobilityFor = (k)=>{
            if (k === "big") return 0.35;
            if (k === "small") return 1.0;
            if (k === "chip") return 0.85;
            return 0;
        };
        const movable = nodes.filter((n)=>n.kind !== "center");
        for(let iter = 0; iter < 80; iter++){
            let moved = 0;
            for(let i = 0; i < movable.length; i++){
                for(let j = i + 1; j < movable.length; j++){
                    const a = movable[i];
                    const b = movable[j];
                    const isSameProjectPair = String(a.id).startsWith("chip:") && a.for === b.id || String(b.id).startsWith("chip:") && b.for === a.id;
                    const dx = b.x - a.x;
                    const dy = (b.y - a.y) * 1.12;
                    const d = Math.sqrt(dx * dx + dy * dy) || 0.0001;
                    const minDist = sizeFor(a.kind) + sizeFor(b.kind) + (isSameProjectPair ? 1.2 : 2.0);
                    if (d < minDist) {
                        const push = (minDist - d) * 0.12;
                        const nx = dx / d;
                        const ny = dy / d;
                        const ma = mobilityFor(a.kind);
                        const mb = mobilityFor(b.kind);
                        a.x = clamp(a.x - nx * push * ma, 3, 97);
                        a.y = clamp(a.y - ny / 1.12 * push * ma, 5, 95);
                        b.x = clamp(b.x + nx * push * mb, 3, 97);
                        b.y = clamp(b.y + ny / 1.12 * push * mb, 5, 95);
                        moved++;
                    }
                }
            }
            if (!moved) break;
        }
        const edges = [];
        all.forEach((p)=>{
            edges.push({
                from: "center",
                to: `chip:${p.name}`,
                type: "solid"
            });
            edges.push({
                from: `chip:${p.name}`,
                to: p.name,
                type: p.kind === "big" ? "solid" : "faint"
            });
        });
        return {
            nodes,
            edges
        };
    }, [
        items,
        projects
    ]);
    const nodes = layout.nodes;
    const edges = layout.edges;
    const nodePx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const map = new Map();
        for (const n of nodes){
            map.set(n.id, {
                ...n,
                px: n.x / 100 * innerBox.w,
                py: n.y / 100 * innerBox.h
            });
        }
        return map;
    }, [
        nodes,
        innerBox.w,
        innerBox.h
    ]);
    const smallState = (name)=>{
        if (!ALWAYS_SMALL.has(name)) return {
            scale: 1,
            opacity: 1
        };
        if (!smallFocus) return {
            scale: 1,
            opacity: 1
        };
        if (smallFocus === name) return {
            scale: 1.12,
            opacity: 1
        };
        return {
            scale: 0.95,
            opacity: 0.55
        };
    };
    const onMoveInInner = (e)=>{
        if (!innerRef.current) return;
        if (!hover) return;
        const r = innerRef.current.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        setHover((h)=>h ? {
                ...h,
                x,
                y
            } : h);
    };
    const showTooltip = hover && hover.name && byName.get(hover.name);
    const tooltipData = showTooltip ? byName.get(hover.name) : null;
    const getProjectForEdge = (e)=>{
        if (e.from === "center" && String(e.to || "").startsWith("chip:")) {
            return String(e.to).slice("chip:".length);
        }
        if (String(e.from || "").startsWith("chip:")) {
            return String(e.to || "").startsWith("chip:") ? String(e.to).slice("chip:".length) : String(e.to || "").replace(/^chip:/, "");
        }
        if (String(e.to || "").startsWith("chip:")) return String(e.to).slice("chip:".length);
        return String(e.to || "");
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "jsx-843b067f0129a497" + " " + "w-full",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "jsx-843b067f0129a497" + " " + "w-full overflow-hidden bg-white",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "jsx-843b067f0129a497" + " " + "relative px-4 sm:px-6 pt-5 sm:pt-6 pb-5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    background: "linear-gradient(116.63deg, #F3F6FF 0.28%, #F3EDF7 50.14%, #FDF3F9 100%)"
                                },
                                className: "jsx-843b067f0129a497" + " " + "pointer-events-none absolute inset-0"
                            }, void 0, false, {
                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                lineNumber: 527,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "jsx-843b067f0129a497" + " " + "relative flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 sm:gap-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-843b067f0129a497" + " " + "min-w-0",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "jsx-843b067f0129a497" + " " + "text-[24px] sm:text-[28px] leading-[1.15] font-semibold text-black",
                                                children: iTitle
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                lineNumber: 537,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "jsx-843b067f0129a497" + " " + "mt-1 text-[12px] sm:text-[13px] text-black/60",
                                                children: iSubtitle
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                lineNumber: 540,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                        lineNumber: 536,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        ref: wrapRef,
                                        className: "jsx-843b067f0129a497" + " " + "relative w-full sm:w-auto",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-843b067f0129a497" + " " + "flex items-center gap-2 min-w-0 flex-1",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                                                size: 16,
                                                                className: "text-black/35 shrink-0"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                lineNumber: 558,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                ref: inputRef,
                                                                value: q,
                                                                onChange: (e)=>{
                                                                    const val = e.target.value;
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
                                                                lineNumber: 559,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                        lineNumber: 557,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-843b067f0129a497" + " " + "flex items-center gap-1",
                                                        children: [
                                                            showClear && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                type: "button",
                                                                onClick: (e)=>{
                                                                    e.stopPropagation();
                                                                    clearSelection();
                                                                },
                                                                "aria-label": "Clear selection",
                                                                title: "Clear",
                                                                className: "jsx-843b067f0129a497" + " " + "w-7 h-7 rounded-md grid place-items-center text-black/35 hover:text-black/60 hover:bg-black/[0.04] transition",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                                    size: 16
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                    lineNumber: 591,
                                                                    columnNumber: 23
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                lineNumber: 581,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                type: "button",
                                                                onClick: (e)=>{
                                                                    e.stopPropagation();
                                                                    setOpen((v)=>!v);
                                                                },
                                                                "aria-label": "Toggle dropdown",
                                                                className: "jsx-843b067f0129a497" + " " + "w-7 h-7 rounded-md grid place-items-center text-black/35 hover:bg-black/[0.04]",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                                    size: 18,
                                                                    className: [
                                                                        "transition-transform",
                                                                        open ? "rotate-180" : "rotate-0"
                                                                    ].join(" ")
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                    lineNumber: 604,
                                                                    columnNumber: 21
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                lineNumber: 595,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                        lineNumber: 579,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                lineNumber: 546,
                                                columnNumber: 15
                                            }, this),
                                            open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "jsx-843b067f0129a497" + " " + ([
                                                    "absolute right-0 mt-0 z-[50]",
                                                    "w-full sm:w-[280px]",
                                                    "rounded-xl bg-white",
                                                    "border border-black/10",
                                                    "shadow-[0_18px_45px_rgba(0,0,0,0.14)]",
                                                    "overflow-hidden"
                                                ].join(" ") || ""),
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "jsx-843b067f0129a497" + " " + "max-h-[260px] overflow-auto no-scrollbar",
                                                    children: [
                                                        filtered.map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                type: "button",
                                                                onClick: ()=>pick(x),
                                                                className: "jsx-843b067f0129a497" + " " + ([
                                                                    "w-full text-left",
                                                                    "px-4 py-3",
                                                                    "text-[13px] text-black/70",
                                                                    "bg-white",
                                                                    "hover:bg-black/[0.03]",
                                                                    "border-b border-black/5 last:border-b-0",
                                                                    x === selected ? "font-semibold" : ""
                                                                ].join(" ") || ""),
                                                                children: x
                                                            }, x, false, {
                                                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                lineNumber: 628,
                                                                columnNumber: 23
                                                            }, this)),
                                                        !filtered.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "jsx-843b067f0129a497" + " " + "px-4 py-6 text-[13px] text-black/50",
                                                            children: "No results"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                            lineNumber: 647,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                    lineNumber: 626,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                lineNumber: 616,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                        lineNumber: 545,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                lineNumber: 535,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                        lineNumber: 526,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "jsx-843b067f0129a497" + " " + "h-px w-full bg-black/10"
                    }, void 0, false, {
                        fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                        lineNumber: 658,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            height: graphH
                        },
                        className: "jsx-843b067f0129a497" + " " + "relative w-full rounded-2xl bg-white overflow-hidden",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    background: "linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(246,247,255,1) 70%, rgba(245,238,255,1) 100%)"
                                },
                                className: "jsx-843b067f0129a497" + " " + "pointer-events-none absolute inset-0"
                            }, void 0, false, {
                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                lineNumber: 664,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                ref: innerRef,
                                onMouseMove: onMoveInInner,
                                onMouseLeave: ()=>setHover(null),
                                className: "jsx-843b067f0129a497" + " " + "absolute inset-4 sm:inset-10",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-843b067f0129a497" + " " + "pointer-events-none absolute inset-0",
                                        children: Array.from({
                                            length: 18
                                        }).map((_, i)=>{
                                            const left = i * 37 % 100;
                                            const top = i * 53 % 100 * 0.95;
                                            const s = 3 + i % 3;
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                style: {
                                                    left: `${left}%`,
                                                    top: `${top}%`,
                                                    width: s,
                                                    height: s,
                                                    opacity: 0.22,
                                                    background: "rgba(120,140,255,0.35)"
                                                },
                                                className: "jsx-843b067f0129a497" + " " + "absolute rounded-full"
                                            }, i, false, {
                                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                lineNumber: 684,
                                                columnNumber: 19
                                            }, this);
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                        lineNumber: 678,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-843b067f0129a497" + " " + "absolute inset-0 z-10 pointer-events-none",
                                        children: innerBox.w > 0 && innerBox.h > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                            width: innerBox.w,
                                            height: innerBox.h,
                                            viewBox: `0 0 ${innerBox.w} ${innerBox.h}`,
                                            style: {
                                                overflow: "visible"
                                            },
                                            className: "jsx-843b067f0129a497" + " " + "absolute inset-0",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                                                    className: "jsx-843b067f0129a497",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("filter", {
                                                            id: "pulseGlow",
                                                            x: "-80%",
                                                            y: "-80%",
                                                            width: "260%",
                                                            height: "260%",
                                                            className: "jsx-843b067f0129a497",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("feGaussianBlur", {
                                                                    stdDeviation: "6",
                                                                    result: "blur",
                                                                    className: "jsx-843b067f0129a497"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                    lineNumber: 717,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("feColorMatrix", {
                                                                    in: "blur",
                                                                    type: "matrix",
                                                                    values: " 1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 0.55 0",
                                                                    result: "glow",
                                                                    className: "jsx-843b067f0129a497"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                    lineNumber: 718,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("feMerge", {
                                                                    className: "jsx-843b067f0129a497",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("feMergeNode", {
                                                                            in: "glow",
                                                                            className: "jsx-843b067f0129a497"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                            lineNumber: 729,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("feMergeNode", {
                                                                            in: "SourceGraphic",
                                                                            className: "jsx-843b067f0129a497"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                            lineNumber: 730,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                    lineNumber: 728,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                            lineNumber: 710,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("filter", {
                                                            id: "softGlow",
                                                            x: "-50%",
                                                            y: "-50%",
                                                            width: "200%",
                                                            height: "200%",
                                                            className: "jsx-843b067f0129a497",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("feGaussianBlur", {
                                                                stdDeviation: "3.5",
                                                                className: "jsx-843b067f0129a497"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                lineNumber: 741,
                                                                columnNumber: 23
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                            lineNumber: 734,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                    lineNumber: 709,
                                                    columnNumber: 19
                                                }, this),
                                                edges.map((e, idx)=>{
                                                    const A = nodePx.get(e.from);
                                                    const B = nodePx.get(e.to);
                                                    if (!A || !B) return null;
                                                    const projectName = getProjectForEdge(e);
                                                    // ✅ only clicked project full visible, others dim (but visible)
                                                    const fadeEdge = activeProject && projectName !== activeProject;
                                                    const opacity = fadeEdge ? 0.22 : 1;
                                                    const x1 = A.px, y1 = A.py;
                                                    const x2 = B.px, y2 = B.py;
                                                    const dx = x2 - x1;
                                                    const dy = y2 - y1;
                                                    const len = Math.sqrt(dx * dx + dy * dy) || 1;
                                                    const ux = dx / len;
                                                    const uy = dy / len;
                                                    const basePadStart = e.type === "solid" ? 14 : 1;
                                                    const basePadEnd = e.type === "solid" ? 14 : 1;
                                                    const brainGap = Math.round(Math.min(innerBox.w, innerBox.h) * 0.14) - 19;
                                                    const padStart = e.from === "center" ? Math.max(basePadStart, brainGap) : basePadStart;
                                                    const padEnd = basePadEnd;
                                                    const sx = x1 + ux * padStart;
                                                    const sy = y1 + uy * padStart;
                                                    const ex = x2 - ux * padEnd;
                                                    const ey = y2 - uy * padEnd;
                                                    // ✅ STRAIGHT LINE (no wavy)
                                                    const dPath = `M ${sx} ${sy} L ${ex} ${ey}`;
                                                    const coreStroke = "rgba(85,110,255,0.95)";
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                                        style: {
                                                            opacity,
                                                            transition: "opacity 260ms ease"
                                                        },
                                                        className: "jsx-843b067f0129a497",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: dPath,
                                                                fill: "none",
                                                                strokeWidth: 10,
                                                                strokeLinecap: "round",
                                                                filter: "url(#softGlow)",
                                                                className: "jsx-843b067f0129a497"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                lineNumber: 798,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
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
                                                                lineNumber: 805,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: dPath,
                                                                fill: "none",
                                                                pathLength: "1000",
                                                                stroke: "rgba(240,245,255,0.95)",
                                                                strokeWidth: 1.2,
                                                                strokeLinecap: "round",
                                                                strokeDasharray: "30 930",
                                                                filter: "url(#pulseGlow)",
                                                                className: "jsx-843b067f0129a497",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("animate", {
                                                                    attributeName: "stroke-dashoffset",
                                                                    from: "0",
                                                                    to: "-1000",
                                                                    dur: "2.2s",
                                                                    repeatCount: "indefinite",
                                                                    className: "jsx-843b067f0129a497"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                    lineNumber: 826,
                                                                    columnNumber: 27
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                lineNumber: 816,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, idx, true, {
                                                        fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                        lineNumber: 791,
                                                        columnNumber: 23
                                                    }, this);
                                                })
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                            lineNumber: 702,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                        lineNumber: 700,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-843b067f0129a497" + " " + "absolute inset-0 z-20 flex items-center justify-center pointer-events-none",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "jsx-843b067f0129a497" + " " + "relative z-20 w-[140px] sm:w-[190px] lg:w-[240px] aspect-[1/1]",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                src: "/images/brain.png",
                                                alt: "Mind Graph",
                                                fill: true,
                                                className: "object-contain select-none",
                                                priority: true,
                                                draggable: false
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                lineNumber: 843,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                            lineNumber: 842,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                        lineNumber: 841,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-843b067f0129a497" + " " + "absolute inset-0 z-30",
                                        children: nodes.map((n)=>{
                                            if (n.kind === "center") return null;
                                            // CHIP
                                            if (n.kind === "chip") {
                                                const projectName = n.for;
                                                const p = byName.get(projectName);
                                                const isFaded = chipIsNotActive(projectName);
                                                const textOpacity = isFaded ? 0.75 : 1;
                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    style: {
                                                        left: `${n.x}%`,
                                                        top: `${n.y}%`,
                                                        transform: `translate(-50%, -50%) scale(${isFaded ? 0.92 : 1})`,
                                                        opacity: isFaded ? 0.55 : 1,
                                                        width: "clamp(22px, 2.6vw, 34px)",
                                                        height: "clamp(22px, 2.6vw, 34px)",
                                                        fontSize: "clamp(9px, 1.1vw, 12px)",
                                                        transition: "transform 220ms ease, opacity 220ms ease"
                                                    },
                                                    onClick: ()=>pickFromGraph(projectName),
                                                    onMouseEnter: (e)=>{
                                                        if (!p) return;
                                                        const r = innerRef.current?.getBoundingClientRect();
                                                        if (!r) return;
                                                        setHover({
                                                            type: "chip",
                                                            name: projectName,
                                                            x: e.clientX - r.left,
                                                            y: e.clientY - r.top
                                                        });
                                                    },
                                                    onMouseLeave: ()=>setHover(null),
                                                    title: projectName,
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
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            style: {
                                                                background: "#6a7cff"
                                                            },
                                                            className: "jsx-843b067f0129a497" + " " + "pointer-events-none absolute inset-0 rounded-full"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                            lineNumber: 906,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            style: {
                                                                opacity: textOpacity
                                                            },
                                                            className: "jsx-843b067f0129a497" + " " + "relative text-white",
                                                            children: n.label
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                            lineNumber: 910,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, n.id, true, {
                                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                    lineNumber: 867,
                                                    columnNumber: 21
                                                }, this);
                                            }
                                            // BIG
                                            if (n.kind === "big") {
                                                const p = byName.get(n.id);
                                                const faded = isNotActive(n.id);
                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: ()=>pickFromGraph(n.id),
                                                    onMouseEnter: (e)=>{
                                                        if (!p) return;
                                                        const r = innerRef.current?.getBoundingClientRect();
                                                        if (!r) return;
                                                        setHover({
                                                            type: "node",
                                                            name: n.id,
                                                            x: e.clientX - r.left,
                                                            y: e.clientY - r.top
                                                        });
                                                    },
                                                    onMouseLeave: ()=>setHover(null),
                                                    style: {
                                                        left: `${n.x}%`,
                                                        top: `${n.y}%`,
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
                                                        selected === n.id ? "ring-2 ring-[#6a7cff]/55" : ""
                                                    ].join(" ") || ""),
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            style: {
                                                                background: "radial-gradient(circle at 35% 30%, rgba(120,160,255,0.22) 0%, rgba(255,255,255,0) 60%)"
                                                            },
                                                            className: "jsx-843b067f0129a497" + " " + "pointer-events-none absolute inset-0 rounded-full"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                            lineNumber: 965,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "jsx-843b067f0129a497" + " " + "relative text-[12px] sm:text-[13px] font-semibold text-[#2a2a2a] leading-[1.05] whitespace-pre-line",
                                                            children: n.label
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                            lineNumber: 972,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, n.id, true, {
                                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                    lineNumber: 926,
                                                    columnNumber: 21
                                                }, this);
                                            }
                                            // SMALL
                                            if (n.kind === "small") {
                                                const st = smallState(n.id);
                                                const p = byName.get(n.id);
                                                const faded = isNotActive(n.id);
                                                const fadeOpacity = faded ? 0.9 : 1;
                                                const fadeScale = faded ? 0.5 : 1;
                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: ()=>pickFromGraph(n.id),
                                                    onMouseEnter: (e)=>{
                                                        if (!p) return;
                                                        const r = innerRef.current?.getBoundingClientRect();
                                                        if (!r) return;
                                                        setHover({
                                                            type: "node",
                                                            name: n.id,
                                                            x: e.clientX - r.left,
                                                            y: e.clientY - r.top
                                                        });
                                                    },
                                                    onMouseLeave: ()=>setHover(null),
                                                    style: {
                                                        left: `${n.x}%`,
                                                        top: `${n.y}%`,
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
                                                        selected === n.id ? "ring-2 ring-[#6a7cff]/45" : ""
                                                    ].join(" ") || ""),
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        style: {
                                                            opacity: st.opacity * (faded ? 0.85 : 1)
                                                        },
                                                        className: "jsx-843b067f0129a497" + " " + "relative text-[12px] font-semibold text-[#2a2a2a] leading-[1.05] text-center whitespace-pre-line",
                                                        children: n.label
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                        lineNumber: 1027,
                                                        columnNumber: 23
                                                    }, this)
                                                }, n.id, false, {
                                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                    lineNumber: 989,
                                                    columnNumber: 21
                                                }, this);
                                            }
                                            return null;
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                        lineNumber: 854,
                                        columnNumber: 13
                                    }, this),
                                    showTooltip && tooltipData && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        ref: tooltipRef,
                                        style: {
                                            left: clamp(hover.x + 14, 10, (innerBox.w || 0) - Math.min(340, Math.max(0, (innerBox.w || 0) - 20))),
                                            top: clamp(hover.y + 14, 10, (innerBox.h || 0) - 180)
                                        },
                                        className: "jsx-843b067f0129a497" + " " + "pointer-events-none absolute z-[80]",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "jsx-843b067f0129a497" + " " + "w-[320px] max-w-[86vw] sm:max-w-[78vw] rounded-2xl border border-black/10 bg-white/85 backdrop-blur-md shadow-[0_18px_45px_rgba(0,0,0,0.12)] p-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "jsx-843b067f0129a497" + " " + "text-[13px] font-semibold text-black",
                                                    children: tooltipData.project_name
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                    lineNumber: 1056,
                                                    columnNumber: 19
                                                }, this),
                                                hover?.type === "chip" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "jsx-843b067f0129a497" + " " + "mt-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "jsx-843b067f0129a497" + " " + "text-[11px] font-semibold text-black/55",
                                                            children: "People"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                            lineNumber: 1062,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "jsx-843b067f0129a497" + " " + "mt-1 flex flex-wrap gap-2",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                                    className: "jsx-843b067f0129a497" + " " + "mt-1 space-y-1",
                                                                    children: [
                                                                        (tooltipData.people_involved || []).map((person, idx)=>{
                                                                            // ✅ priority source (agar aapke API me hai)
                                                                            // 1) person object ho to direct
                                                                            const name = typeof person === "object" ? (person?.name || person?.employee_name || person?.employee || "").toString() : String(person || "");
                                                                            const pr = typeof person === "object" ? person?.employee_priority ?? person?.priority ?? null : null;
                                                                            if (!name.trim()) return null;
                                                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                className: "jsx-843b067f0129a497" + " " + "flex items-start justify-between gap-3",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                        className: "jsx-843b067f0129a497" + " " + "text-[12px] text-black/75",
                                                                                        children: [
                                                                                            "• ",
                                                                                            name
                                                                                        ]
                                                                                    }, void 0, true, {
                                                                                        fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                                        lineNumber: 1088,
                                                                                        columnNumber: 33
                                                                                    }, this),
                                                                                    pr !== null && pr !== undefined && pr !== "" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                        className: "jsx-843b067f0129a497" + " " + "shrink-0 text-[11px] px-2 py-0.5 rounded-full bg-black/[0.04] text-black/70 border border-black/5",
                                                                                        children: pr
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                                        lineNumber: 1093,
                                                                                        columnNumber: 35
                                                                                    }, this)
                                                                                ]
                                                                            }, `${name}-${idx}`, true, {
                                                                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                                lineNumber: 1084,
                                                                                columnNumber: 31
                                                                            }, this);
                                                                        }),
                                                                        (!tooltipData.people_involved || tooltipData.people_involved.length === 0) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                            className: "jsx-843b067f0129a497" + " " + "text-[12px] text-black/45",
                                                                            children: "No people"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                            lineNumber: 1102,
                                                                            columnNumber: 29
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                    lineNumber: 1067,
                                                                    columnNumber: 25
                                                                }, this),
                                                                (!tooltipData.people_involved || tooltipData.people_involved.length === 0) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "jsx-843b067f0129a497" + " " + "text-[12px] text-black/45",
                                                                    children: "No people"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                    lineNumber: 1108,
                                                                    columnNumber: 29
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                            lineNumber: 1066,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                    lineNumber: 1061,
                                                    columnNumber: 21
                                                }, this),
                                                hover?.type === "node" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "jsx-843b067f0129a497" + " " + "mt-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "jsx-843b067f0129a497" + " " + "flex items-center justify-between gap-3",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "jsx-843b067f0129a497" + " " + "text-[11px] font-semibold text-black/55",
                                                                    children: "Tasks"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                    lineNumber: 1119,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "jsx-843b067f0129a497" + " " + "flex items-center gap-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "jsx-843b067f0129a497" + " " + "text-[11px] font-semibold text-black/55",
                                                                            children: "Employee Priority"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                            lineNumber: 1122,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "jsx-843b067f0129a497" + " " + "text-[11px] px-2 py-0.5 rounded-full bg-black/[0.04] text-black/70 border border-black/5",
                                                                            children: tooltipData?.employee_priority ?? "—"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                            lineNumber: 1125,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                    lineNumber: 1121,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                            lineNumber: 1118,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                            className: "jsx-843b067f0129a497" + " " + "mt-2 space-y-1",
                                                            children: [
                                                                (tooltipData?.tasks || tooltipData?.task_description || []).map((t, idx)=>{
                                                                    const desc = typeof t === "string" ? t : String(t?.task_description || t?.description || "").trim();
                                                                    const pr = typeof t === "object" && t !== null ? t?.employee_priority ?? t?.priority : null;
                                                                    if (!desc) return null;
                                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                        className: "jsx-843b067f0129a497" + " " + "flex items-start justify-between gap-3",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "jsx-843b067f0129a497" + " " + "text-[12px] text-black/75",
                                                                                children: [
                                                                                    "• ",
                                                                                    desc
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                                lineNumber: 1147,
                                                                                columnNumber: 31
                                                                            }, this),
                                                                            pr !== null && pr !== undefined && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "jsx-843b067f0129a497" + " " + "shrink-0 text-[11px] px-2 py-0.5 rounded-full bg-black/[0.04] text-black/70 border border-black/5",
                                                                                children: pr
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                                lineNumber: 1152,
                                                                                columnNumber: 33
                                                                            }, this)
                                                                        ]
                                                                    }, `${desc}-${idx}`, true, {
                                                                        fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                        lineNumber: 1146,
                                                                        columnNumber: 29
                                                                    }, this);
                                                                }),
                                                                !tooltipData?.tasks?.length && !tooltipData?.task_description?.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                    className: "jsx-843b067f0129a497" + " " + "text-[12px] text-black/45",
                                                                    children: "No tasks"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                                    lineNumber: 1162,
                                                                    columnNumber: 29
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                            lineNumber: 1131,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                                    lineNumber: 1117,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                            lineNumber: 1055,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                        lineNumber: 1042,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                lineNumber: 672,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "jsx-843b067f0129a497" + " " + "pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.0)_0%,rgba(255,255,255,0.12)_70%,rgba(255,255,255,0.22)_100%)]"
                            }, void 0, false, {
                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                lineNumber: 1173,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                        lineNumber: 660,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                lineNumber: 525,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                id: "843b067f0129a497",
                children: ".no-scrollbar::-webkit-scrollbar{width:0;height:0}.no-scrollbar{-ms-overflow-style:none;scrollbar-width:none}"
            }, void 0, false, void 0, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "jsx-843b067f0129a497" + " " + ([
                    "fixed left-1/2 bottom-5 z-[9999] -translate-x-1/2",
                    "transition-all duration-300",
                    toast.show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"
                ].join(" ") || ""),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "jsx-843b067f0129a497" + " " + ([
                        "min-w-[280px] max-w-[92vw] sm:min-w-[360px]",
                        "rounded-2xl border border-black/10",
                        "px-4 py-3 shadow-[0_18px_45px_rgba(0,0,0,0.16)]",
                        "backdrop-blur-md",
                        toast.type === "error" ? "bg-red-50/90 text-red-900" : toast.type === "success" ? "bg-emerald-50/90 text-emerald-900" : "bg-white/85 text-black"
                    ].join(" ") || ""),
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "jsx-843b067f0129a497" + " " + "flex items-start justify-between gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "jsx-843b067f0129a497" + " " + "text-[13px] font-semibold leading-[1.25]",
                                children: toast.text
                            }, void 0, false, {
                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                lineNumber: 1209,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setToast((v)=>({
                                            ...v,
                                            show: false
                                        })),
                                "aria-label": "Close",
                                title: "Close",
                                className: "jsx-843b067f0129a497" + " " + "shrink-0 rounded-md p-1 text-black/45 hover:text-black/70 hover:bg-black/[0.04]",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                    size: 16
                                }, void 0, false, {
                                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                    lineNumber: 1219,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                                lineNumber: 1212,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                        lineNumber: 1208,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                    lineNumber: 1195,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
                lineNumber: 1188,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/MarketWaveGraph/MarketWaveGraph.jsx",
        lineNumber: 524,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__eeb7a9da._.js.map