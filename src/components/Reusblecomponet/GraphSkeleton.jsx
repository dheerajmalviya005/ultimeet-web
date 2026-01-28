"use client";

import React from "react";

function SkCard({ variant = "red" }) {
  const isRed = variant === "red";

  return (
    <div className="group relative w-full h-[180px] rounded-[20px] p-3 sm:p-4 lg:p-5 shadow-[0px_2px_10px_rgba(0,0,0,0.07)] border border-black/5 overflow-hidden bg-white">
      <div
        className="pointer-events-none absolute inset-0 rounded-[20px] opacity-0"
        style={{ backgroundColor: isRed ? "#fff1f2" : "#FFFFFF" }}
      />
      {isRed && (
        <div
          className="pointer-events-none absolute inset-0 rounded-[20px]"
          style={{ boxShadow: "inset 0 0 0 1px rgba(239,68,68,0.20)" }}
        />
      )}

      <div className="relative h-full">
        {/* icon skeleton */}
        <div className="h-16 w-16 rounded-2xl bg-black/10 animate-pulse" />

        {/* title skeleton */}
        <div className="mt-4 h-[22px] w-[70%] rounded-md bg-black/10 animate-pulse" />

        {/* desc skeleton */}
        <div className="mt-3 h-[18px] w-[85%] rounded-md bg-black/5 animate-pulse" />
        <div className="mt-2 h-[18px] w-[65%] rounded-md bg-black/5 animate-pulse" />
      </div>
    </div>
  );
}

export default function StatCardsRowSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[27px]">
      <SkCard variant="red" />
      <SkCard variant="blue" />
      <SkCard variant="blue" />
    </div>
  );
}
