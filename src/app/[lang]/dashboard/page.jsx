import React from "react";
import StatCardsRow from "@/components/dashboard/StatCardsRow";
import DecisionsSection from "@/components/dashboard/DecisionsSection";
import AskAISection from "@/components/dashboard/AskAISection";

export default function DashboardPage() {
  return (
    <div className="w-full grid auto-rows-min gap-4 sm:gap-5 lg:gap-6">
      <StatCardsRow />
      <DecisionsSection />
      <AskAISection />

    </div>
  );
}
