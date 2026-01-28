"use client";

import React, { useMemo } from "react";
import { usePathname, useRouter, useParams } from "next/navigation";
import Sidebar from "@/components/dashboard/Sidebar";
import Topbar from "@/components/dashboard/Topbar";
import { SidebarProvider, useSidebar } from "@/components/dashboard/SidebarContext";

function MainInner({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const params = useParams();

  const lang = typeof params?.lang === "string" ? params.lang : "en";

  const { collapsed, setCollapsed } = useSidebar();
  const sidebarW = useMemo(() => (collapsed ? 64 : 260), [collapsed]);

  // ✅ lang-aware path matcher
  const isLangPath = (p) =>
    pathname === `/${lang}${p}` || pathname.startsWith(`/${lang}${p}/`);

  const hideChrome =
    isLangPath("/getstarted") ||
    isLangPath("/integration") ||
    isLangPath("/signup") ||
    isLangPath("/login") ||
    isLangPath("/MarketWaveGraph");

  const showChrome = !hideChrome;

  return (
    <div className="bg-[#f6f7fb]">
      {showChrome && (
        <Sidebar
          collapsed={collapsed}
          onToggle={() => setCollapsed((s) => !s)}
        />
      )}

      <div
        className={[
          "min-h-screen transition-all duration-300",
          showChrome ? "ml-[60px]" : "ml-0",
          "sm:ml-[var(--sidebar-w)]",
        ].join(" ")}
        style={{
          "--sidebar-w": showChrome ? `${sidebarW}px` : "0px",
        }}
      >
        {showChrome && <Topbar sidebarW={sidebarW} />}

        <main className={showChrome ? "px-3 sm:px-6 py-6 pt-[72px]" : "w-full"}>
          {children}
        </main>
      </div>

      {showChrome && (
        <button
          type="button"
          onClick={() => router.push(`/${lang}/MarketWaveGraph`)} 
          aria-label="Open AI"
          className={[
            "fixed z-[99999]",
            "right-4 bottom-4 sm:right-6 sm:bottom-10",
            "w-14 h-14 rounded-full",
            "shadow-[0_10px_28px_rgba(0,0,0,0.18)]",
            "hover:scale-[1.05] active:scale-[0.98] transition-transform",
            "bg-white",
            "grid place-items-center",
          ].join(" ")}
        >
          <img
            src="/images/246de995d31d3c2b14e654c3afcc7762b6dbfae5.png"
            alt="AI"
            className="w-full h-full rounded-full object-cover"
            draggable={false}
          />
        </button>
      )}
    </div>
  );
}

export default function Main({ children }) {
  return (
    <SidebarProvider>
      <MainInner>{children}</MainInner>
    </SidebarProvider>
  );
}
