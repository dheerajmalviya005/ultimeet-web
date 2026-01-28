"use client";

import React, { useMemo, useState } from "react";
import { useI18n } from "@/i18n/useI18n";
import { useLang } from "@/i18n/useLang";

export default function Topbar({
  sidebarW = 260,
  isSidebarOpen = true,
  collapsedW = 84,
}) {
  const { t } = useI18n();
  const { lang, switchLang } = useLang();

  const desktopLeft = isSidebarOpen ? sidebarW : collapsedW;

  const [lastUpdated] = useState(() => {
    const now = new Date();
    const hh = now.toLocaleString("en-US", { hour: "numeric", minute: "2-digit" });
    return `${t("topbar.today")}, ${hh}`;
  });

  const activeIsEN = lang === "en";

  const RightChips = () => (
    <div className="flex items-center justify-end gap-3 flex-wrap">
      <div className="flex items-center rounded-full bg-white shadow-[0_10px_30px_rgba(0,0,0,0.08)] border border-black/5 p-1">
        <button
          type="button"
          onClick={() => switchLang("hi")}
          className={[
            "h-7 px-2 rounded-full text-sm font-semibold transition",
            !activeIsEN ? "bg-[#2F63FF] text-white shadow" : "text-black/70 hover:bg-black/5",
          ].join(" ")}
        >
          {t("topbar.ar")}
        </button>

        <button
          type="button"
          onClick={() => switchLang("en")}
          className={[
            "h-7 px-2 rounded-full text-sm font-semibold transition",
            activeIsEN ? "bg-[#2F63FF] text-white shadow" : "text-black/70 hover:bg-black/5",
          ].join(" ")}
        >
          {t("topbar.en")}
        </button>
      </div>

      <button
        type="button"
        onClick={() => window.location.reload()}
        className="h-9 px-4 rounded-full bg-white shadow-[0_10px_30px_rgba(0,0,0,0.08)] border border-black/5 text-[#2F63FF] font-semibold flex items-center gap-2 hover:bg-black/[0.02] active:scale-[0.99] transition"
      >
        <span className="text-lg leading-none">↻</span>
        <span>{t("topbar.refresh")}</span>
      </button>

      <div className="h-8 px-4 rounded-full bg-black text-white shadow-[0_12px_28px_rgba(0,0,0,0.18)] flex items-center whitespace-nowrap font-semibold">
        {t("topbar.updated")}: {lastUpdated}
      </div>
    </div>
  );

  return (
    <>
      <div className="md:hidden fixed top-0 left-0 right-0 z-40 bg-white/90 backdrop-blur border-b border-black/5 px-1 py-1.5">
        <div className="w-full flex items-center justify-end">
          <RightChips />
        </div>
      </div>

      <div
        className="hidden md:block fixed top-0 right-0 z-40 bg-white/90 backdrop-blur border-b border-black/5 px-4 py-3 transition-all duration-300"
        style={{ left: desktopLeft }}
      >
        <div className="w-full flex items-center justify-end">
          <RightChips />
        </div>
      </div>
    </>
  );
}
