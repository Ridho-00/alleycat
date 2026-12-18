import React from "react";
import { getScoreboardData, INITIAL_CHECKPOINTS } from "@/lib/scoreboard-store";
import { LiveScoreboardClient } from "./LiveScoreboardClient";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function LiveScoreboardPage() {
  // Server-Side Rendering (SSR) data fetch
  const initialScoreboard = getScoreboardData();
  const initialCheckpoints = INITIAL_CHECKPOINTS;

  return (
    <LiveScoreboardClient
      initialScoreboard={initialScoreboard}
      initialCheckpoints={initialCheckpoints}
    />
  );
}
