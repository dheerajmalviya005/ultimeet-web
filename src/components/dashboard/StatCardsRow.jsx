"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ClipboardList,
  ClipboardCheck,
  ArrowRight,
} from "lucide-react";
import { API } from "@/lib/api";
import { getUserId } from "@/lib/storage";
import StatCardsRowSkeleton from "@/components/Reusblecomponet/GraphSkeleton";

const Card = ({
  icon: Icon,
  title,
  desc,
  arrowBg = "#ffe4e6",
  cardBg = "#fff1f2",
  showBorder = true,
}) => {
  return (
    <div
      className={[
        "group relative",
        "w-full",
        "h-[180px]",
        "rounded-[20px]",
        "p-3 sm:p-4 lg:p-5",
        "shadow-[0px_2px_10px_rgba(0,0,0,0.07)]",
        "transition-all duration-200",
        showBorder ? "border border-black/5" : "border border-transparent",
        "overflow-hidden",
      ].join(" ")}
      style={{ backgroundColor: "#FFFFFF" }}
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-[20px] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        style={{ backgroundColor: cardBg }}
      />

      {showBorder && (
        <div
          className="pointer-events-none absolute inset-0 rounded-[20px] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          style={{ boxShadow: "inset 0 0 0 1px rgba(239,68,68,0.35)" }}
        />
      )}

      <div className="relative h-full">
        <div className="relative mb-2 min-h-[64px] flex flex-col gap-[12px]">
          <div
            className={[
              "absolute left-0 top-0",
              "transition-all duration-200",
              "opacity-100 scale-100",
              "group-hover:opacity-0 group-hover:scale-95",
            ].join(" ")}
          >
            <Icon
              size={64}
              className={
                Icon === AlertTriangle ? "text-[#db7278ff]" : "text-[#3b82f6]"
              }
            />
          </div>

          <div
            className={[
              "absolute inset-0",
              "opacity-0 translate-y-0.5",
              "transition-all duration-200",
              "group-hover:opacity-100 group-hover:translate-y-0",
            ].join(" ")}
          >
            <div className="font-bold text-[18px] leading-[22px] text-black">
              {title}
            </div>
            <div className="mt-[12px] text-[14px] leading-[24px] text-[#818181] line-clamp-2">
              {desc}
            </div>
          </div>
        </div>

        <div
          className={[
            "font-bold text-[18px] leading-[22px] text-black",
            "transition-opacity duration-200",
            "group-hover:opacity-0",
          ].join(" ")}
        >
          {title}
        </div>

        <div className="mt-[12px] relative">
          <div
            className={[
              "text-[14px] leading-[24px] text-[#818181]",
              "line-clamp-2",
              "transition-opacity duration-200",
              "opacity-100",
              "group-hover:opacity-0",
            ].join(" ")}
          >
            {desc}
          </div>

          <div
            className={[
              "absolute left-0 -top-3",
              "flex items-center",
              "opacity-0 translate-y-1",
              "transition-all duration-200",
              "group-hover:opacity-100 group-hover:translate-y-0",
            ].join(" ")}
          >
            <div
              className="inline-flex items-center justify-center h-8 w-8 rounded-md text-white"
              style={{ backgroundColor: arrowBg }}
            >
              <ArrowRight size={16} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

function metaFromPriority(priority) {
  const p = String(priority || "").toLowerCase();

  // ✅ High = red (same as first card look)
  if (p === "high") {
    return {
      icon: AlertTriangle,
      arrowBg: "#db7278ff",
      cardBg: "#fff1f2",
      showBorder: true,
    };
  }

  // ✅ Medium/Low = blue (same as other cards look)
  if (p === "medium") {
    return {
      icon: ClipboardList,
      arrowBg: "#476FFF",
      cardBg: "#FFFFFF",
      showBorder: false,
    };
  }

  return {
    icon: ClipboardCheck,
    arrowBg: "#476FFF",
    cardBg: "#FFFFFF",
    showBorder: false,
  };
}

export default function StatCardsRow() {
  const [loading, setLoading] = useState(true);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const run = async () => {
      try {
        setLoading(true);
        const user_id = "USER_000";
        const res = await API.topPriorities({ user_id });

        if (res?.success) setTasks(res?.tasks || []);
        else setTasks([]);
      } finally {
        setLoading(false);
      }
    };

    run();
  }, []);

  const cards = useMemo(() => {
    return (tasks || []).slice(0, 3).map((t) => {
      const meta = metaFromPriority(t?.employee_priority);

      return {
        ...meta,
        key: t?.task_id || `${t?.project_id}-${t?.task_description}`,
        title: t?.task_description || "—",
        desc: t?.employee_priority || "—",
      };
    });
  }, [tasks]);

  if (loading) return <StatCardsRowSkeleton />;

  // अगर data ना आये तो UI break ना हो: empty में भी same layout
  if (!cards.length) {
    const fallback = [
      {
        ...metaFromPriority("high"),
        key: "fallback-1",
        title: "No priority tasks",
        desc: "—",
      },
      {
        ...metaFromPriority("medium"),
        key: "fallback-2",
        title: "No priority tasks",
        desc: "—",
      },
      {
        ...metaFromPriority("low"),
        key: "fallback-3",
        title: "No priority tasks",
        desc: "—",
      },
    ];

    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[27px]">
        {fallback.map((c) => (
          <Card key={c.key} {...c} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[27px]">
      {cards.map((c) => (
        <Card key={c.key} {...c} />
      ))}
    </div>
  );
}
