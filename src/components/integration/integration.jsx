
"use client";

import React, { useMemo, useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { MdSync } from "react-icons/md";
import { IoCheckmarkCircle } from "react-icons/io5";
import { getUserId } from "@/lib/storage"; // ✅ add
import { API } from "@/lib/api";
const safe = (p) => encodeURI(p);

export default function PickAppsHero() {
  const router = useRouter();
  const [hoveredTile, setHoveredTile] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [connectedApps, setConnectedApps] = useState(new Set());

  const [selectedTiles, setSelectedTiles] = useState(() => new Set());

  const APP_LINKS = useMemo(
    () => ({
      hubspot: "https://appconnect.ultimeet.io/hubspot_connect",
      slack: "https://appconnect.ultimeet.io/slack_connect",
      gmail: "https://appconnect.ultimeet.io/gmail_connect",
      outlook: "https://appconnect.ultimeet.io/outlook_connect",
      teams: "",
      zoom: "",
    }),
    []
  );

  const tiles = useMemo(
    () => [
      {
        id: "hubspot",
        src: "/logo/hubspot_icon.jpeg.png",
        alt: "Hubspot",
        posClass:
          "left-[8%] top-[16%] -rotate-12 md:left-[36%] md:top-[12%] md:-rotate-12",
        title: "HubSpot CRM",
        description: "Marketing, sales, and service software",
      },
      {
        id: "slack",
        src: "/logo/Group (1).png",
        alt: "Slack",
        posClass:
          "right-[8%] top-[16%] rotate-12 md:right-[29%] md:top-[14%] md:rotate-6",
        title: "Slack",
        description: "Team communication platform",
      },
      {
        id: "outlook",
        src: "/logo/Microsoft_Office_Outlook_Logo_512px.png",
        alt: "Salesforce",
        posClass:
          "left-[8%] top-[38%] -rotate-12 md:left-[18%] md:top-[40%] md:-rotate-10",
        title: "Salesforce",
        description: "Customer relationship management",
      },
      {
        id: "teams",
        src: "/logo/teams 1.png",
        alt: "Teams",
        posClass:
          "right-[8%] top-[38%] rotate-12 md:right-[19%] md:top-[44%] md:rotate-10",
        title: "Microsoft Teams",
        description: "Collaboration and meetings",
      },
      {
        id: "zoom",
        src: "/logo/zoom_symbol.png",
        alt: "Zoom",
        posClass:
          "left-[10%] bottom-[14%] -rotate-12 md:left-[35%] md:bottom-[8%] md:-rotate-12",
        title: "Zoom",
        description: "Video conferencing",
      },
      {
        id: "gmail",
        src: "/logo/Group.png",
        alt: "Gmail",
        posClass:
          "right-[10%] bottom-[14%] rotate-12 md:right-[34%] md:bottom-[8%] md:rotate-10",
        title: "Gmail",
        description: "Email by Google",
      },
    ],
    []
  );

  const handleMouseMove = (e) => {
    setMousePosition({ x: e.clientX, y: e.clientY });
  };

  const handleTileHover = (index) => setHoveredTile(index);
  const handleTileLeave = () => setHoveredTile(null);

  const toggleTile = (index) => {
    setSelectedTiles((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  const openApp = (appId) => {
    const base = (APP_LINKS?.[appId] || "").trim();
    if (!base) return;

    const user_id = getUserId();
    const u = new URL(base);

    if (user_id) u.searchParams.set("user_id", user_id);

    window.location.assign(u.toString());
  };

  const syncSelectedApps = () => {
    const selected = Array.from(selectedTiles);

    if (selected.length === 0) {
      router.push("/dashboard");
      return;
    }


    const first = tiles[selected[0]];
    openApp(first?.id);
  };



  useEffect(() => {
    const loadConnectedApps = async () => {
      const user_id = getUserId();

      console.log("[PickAppsHero] user_id from storage:", user_id);

      if (!user_id) {
        console.log("[PickAppsHero] user_id EMPTY");
        return;
      }

      const res = await API.connectedApps({ user_id });
      console.log("[PickAppsHero] connectedApps API response:", res);

      if (res?.success && Array.isArray(res?.connected_apps)) {
        setConnectedApps(new Set(res.connected_apps));
      }
    };

    loadConnectedApps();
  }, []);




  return (
    <main
      className="relative min-h-screen overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* BG */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative h-[100%] w-[100%]">
            <Image
              src={safe("/images/Ellipse 12.png")}
              alt="Gradient background"
              fill
              priority
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <div className="absolute right-6 top-6 z-40">
        <button
          className="text-sm text-black/60 hover:text-black/80 transition"
          onClick={() => router.push("/dashboard")}
        >
          Skip for now
        </button>
      </div>

      <div className="absolute inset-0 z-30 pointer-events-auto">
        {tiles.map((t, index) => (
          <div
            key={t.id}
            className={[
              "absolute",
              t.posClass,
              "cursor-pointer",
              "transition-all duration-300 ease-out",
              "hover:scale-110 hover:-translate-y-2 hover:z-[999]",
              "will-change-transform",
            ].join(" ")}
            onMouseEnter={() => handleTileHover(index)}
            onMouseLeave={handleTileLeave}
            onClick={() => openApp(t.id)} // ✅ direct open with user_id
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openApp(t.id);
              }
            }}
          >
            <AppTile
              src={t.src}
              alt={t.alt}
              selected={connectedApps.has(t.id)}
            />

          </div>
        ))}
      </div>

      <div className="relative z-40 flex min-h-screen items-center justify-center px-6 pointer-events-none">
        <div className="text-center pointer-events-auto">
          <h1 className="mx-auto max-w-[720px] text-[40px] leading-[1.05] sm:text-[46px] font-extrabold text-[#0D2AAE]">
            Pick your apps.
            <br />
            I&apos;ll sync them.
          </h1>

          <button
            onClick={syncSelectedApps}
            className={[
              "group relative inline-flex items-center",
              "rounded-full bg-white/90",
              "border border-black/10",
              "pl-9 pr-4 py-1.5",
              "text-sm font-semibold text-black/70",
              "hover:bg-white transition",
              "mt-8",
              "w-fit",
            ].join(" ")}
          >
            <span className="absolute left-1 top-1/2 -translate-y-1/2 grid h-7 w-7 place-items-center transition">
              <MdSync size={18} />
            </span>
            <span>Sync Apps</span>
          </button>
        </div>
      </div>
    </main>
  );
}

function AppTile({ src, alt, selected = false }) {
  return (
    <div
      className={[
        "relative grid place-items-center bg-white rounded-xl shadow-sm",
        "w-[88px] h-[88px]",
        "sm:w-[96px] sm:h-[96px]",
        "md:w-[72px] md:h-[72px]",
      ].join(" ")}
    >
      {selected && (
        <span className="absolute -right-1 -top-2 z-20">
          <IoCheckmarkCircle size={18} color="#156e15ff" />
        </span>
      )}

      <div className="relative w-full h-full">
        <Image
          src={safe(src)}
          alt={alt}
          fill
          priority
          className="object-contain p-4"
        />
      </div>
    </div>
  );
}
