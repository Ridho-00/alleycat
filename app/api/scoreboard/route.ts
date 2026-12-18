import { NextResponse } from "next/server";
import { getScoreboardData, INITIAL_CHECKPOINTS } from "@/lib/scoreboard-store";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const scoreboard = getScoreboardData();
    const finishedCount = scoreboard.filter((r) => r.status === "FINISHED").length;
    const racingCount = scoreboard.filter((r) => r.status === "RACING").length;

    const cpStats: Record<number, number> = {};
    INITIAL_CHECKPOINTS.forEach((cp) => {
      cpStats[cp.id] = scoreboard.filter((r) => r.checkpointsCleared.includes(cp.id)).length;
    });

    return NextResponse.json({
      raceName: "KHATULISTIWA ALLEYCAT 2026 // PONTIANAK SPEEDWAY",
      raceStatus: "RACE IN PROGRESS",
      startTime: "02:00:00 AM WIB",
      elapsedTime: "00:54:32",
      elapsedSeconds: 3272,
      checkpoints: INITIAL_CHECKPOINTS,
      checkpointStats: cpStats,
      scoreboard,
      stats: {
        totalRiders: scoreboard.length,
        finishedCount,
        racingCount,
      },
      updatedAt: new Date().toISOString(),
    });
  } catch (error) {
    return NextResponse.json({ error: "Gagal memuat papan skor live" }, { status: 500 });
  }
}
