"use client";

import React, { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useParams } from "next/navigation";

import {
  MdDashboard,
  MdFolderOpen,
  MdChatBubbleOutline,
  MdSettings,
  MdLogout,
  MdKeyboardDoubleArrowLeft,
  MdKeyboardDoubleArrowRight,
  MdArrowOutward,
} from "react-icons/md";
import { IoMdArrowForward } from "react-icons/io";
import { useI18n } from "@/i18n/useI18n";

const Tooltip = ({ text }) => (
  <span
    className={[
      "pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3",
      "opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0",
      "transition-all duration-150",
      "z-[999999] whitespace-nowrap rounded-md bg-black text-white text-[11px] px-2 py-1 shadow-xl",
    ].join(" ")}
  >
    {text}
    <span className="absolute left-[-6px] top-1/2 -translate-y-1/2 w-0 h-0 border-y-[6px] border-y-transparent border-r-[6px] border-r-black" />
  </span>
);

const NavItem = ({ href, active, icon: Icon, label, collapsed }) => {
  return (
    <Link
      href={href}
      className={[
        "group relative w-full flex items-center rounded-lg transition",
        collapsed ? "justify-center py-0.5" : "px-2 py-2 gap-2",
        collapsed
          ? "text-black/70"
          : active
          ? "bg-black text-white shadow-md"
          : "text-black/70 hover:bg-black/5",
      ].join(" ")}
      aria-label={label}
    >
      <span
        className={[
          "grid place-items-center rounded-[3] transition",
          collapsed ? "w-9 h-9" : "w-6 h-6",
          collapsed
            ? active
              ? "bg-black text-white"
              : "bg-black/5 text-black/70"
            : active
            ? "bg-white/5"
            : "bg-black/5",
        ].join(" ")}
      >
        <Icon size={16} />
      </span>

      {!collapsed && <span className="text-sm font-medium">{label}</span>}
      {collapsed && <Tooltip text={label} />}

      {!collapsed && (
        <span
          className={[
            "ml-auto grid place-items-center",
            "w-6 h-6 rounded-[5]",
            "transition-all duration-200",
            active ? "" : "bg-black/5 text-black/60 ",
          ].join(" ")}
        >
          {active ? (
            <IoMdArrowForward size={18} />
          ) : (
            <>
              <MdArrowOutward className="block group-hover:hidden" size={18} />
              <IoMdArrowForward className="hidden group-hover:block" size={18} />
            </>
          )}
        </span>
      )}
    </Link>
  );
};

export default function Sidebar({ collapsed, onToggle }) {
  const pathname = usePathname();
  const params = useParams();
  const lang = typeof params?.lang === "string" ? params.lang : "en";

  const { t } = useI18n();

  const withLang = (p) => `/${lang}${p.startsWith("/") ? p : `/${p}`}`;

  const isActive = (p) => {
    const full = withLang(p);
    return pathname === full || pathname.startsWith(`${full}/`);
  };

  const items = useMemo(
    () => [
      { key: "dashboard", label: t("sidebar.items.dashboard"), icon: MdDashboard, href: withLang("/dashboard") },
      { key: "Projects", label: t("sidebar.items.Projects"), icon: MdFolderOpen, href: withLang("/projects") },
      { key: "Messages", label: t("sidebar.items.Messages"), icon: MdChatBubbleOutline, href: withLang("/messages") },
    ],

    [lang, t]
  );

  return (
    <>
      {!collapsed && (
        <div
          className="fixed inset-0 bg-black/15 z-[9998] sm:hidden"
          onClick={() => onToggle?.()}
        />
      )}

      <aside
        className={[
          "fixed left-0 top-0 h-screen bg-white border-r border-black/5 z-[9999]",
          "overflow-visible isolate",
          "w-[64px] px-2 py-3",
          "sm:transition-all sm:duration-300",
          collapsed
            ? "sm:w-[64px] sm:px-2 sm:py-3"
            : "sm:w-[260px] sm:px-3 sm:py-3",
        ].join(" ")}
      >
        <div
          className={[
            "h-full flex flex-col",
            !collapsed
              ? "max-sm:absolute max-sm:left-0 max-sm:top-0 max-sm:h-screen max-sm:w-[260px] max-sm:bg-white max-sm:border-r max-sm:border-black/5 max-sm:shadow-2xl max-sm:px-3 max-sm:py-3"
              : "",
          ].join(" ")}
        >
          <div className="flex items-center gap-2 px-1">
            <div className="relative shrink-0">
              {collapsed && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onToggle?.();
                  }}
                  className={[
                    "absolute top-0 left-1/2 -translate-x-1/2 z-[99999]",
                    "w-9 h-9 rounded-md",
                    "grid place-items-center",
                    "bg-black/5 text-black/70 hover:bg-black/10 transition",
                  ].join(" ")}
                  aria-label="Expand sidebar"
                >
                  <MdKeyboardDoubleArrowRight size={20} />
                </button>
              )}

              <div
                className={[
                  "w-10 h-10 rounded-full overflow-hidden bg-black/5 relative",
                  collapsed ? "mt-[48px]" : "mt-0",
                ].join(" ")}
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src="/images/8e2d5bcb44df5cb0b3eb50296d53dd2bead6e45d.jpg"
                  alt="User"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {!collapsed && (
              <div
                className="min-w-0 leading-tight"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="font-semibold text-sm truncate">Moni Roy</div>
                <div className="text-xs text-black/50 truncate">
                  Product Designer
                </div>
              </div>
            )}

            {!collapsed && (
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onToggle?.();
                }}
                className="ml-auto grid place-items-center w-9 h-9 rounded-lg hover:bg-black/5 transition"
                aria-label="Collapse sidebar"
              >
                <MdKeyboardDoubleArrowLeft size={20} />
              </button>
            )}
          </div>

          <div
            className={[
              "mt-3 flex-1",
              "overflow-visible",
              "[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",
            ].join(" ")}
          >
            <div className="space-y-1">
              {items.map((it) => (
                <NavItem
                  key={it.href}
                  href={it.href}
                  icon={it.icon}
                  label={it.label}
                  collapsed={collapsed}
                  active={isActive(it.href.replace(`/${lang}`, ""))} // safe active
                />
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-black/5">
            <div className="space-y-1">
              <button
                type="button"
                onClick={(e) => e.stopPropagation()}
                className={[
                  "group relative w-full flex items-center rounded-lg transition",
                  collapsed ? "justify-center py-2" : "px-2 py-2 gap-2",
                  "text-black/70",
                  !collapsed ? "hover:bg-black/5" : "",
                ].join(" ")}
              >
                <span className="grid place-items-center">
                  <MdSettings size={16} />
                </span>
                {!collapsed && (
                  <span className="text-sm font-medium">
                    {t("sidebar.items.Settings")}
                  </span>
                )}
                {collapsed && <Tooltip text={t("sidebar.items.Settings")} />}
              </button>

              <button
                type="button"
                onClick={(e) => e.stopPropagation()}
                className={[
                  "group relative w-full flex items-center rounded-lg transition",
                  collapsed ? "justify-center py-2" : "px-2 py-2 gap-2",
                  "text-black/70",
                  !collapsed ? "hover:bg-black/5" : "",
                ].join(" ")}
              >
                <span className="grid place-items-center">
                  <MdLogout size={16} />
                </span>
                {!collapsed && (
                  <span className="text-sm font-medium">
                    {t("sidebar.items.Logout")}
                  </span>
                )}
                {collapsed && <Tooltip text={t("sidebar.items.Logout")} />}
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
