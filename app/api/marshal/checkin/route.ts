import { NextRequest, NextResponse } from "next/server";
import {
  DEFAULT_PIN,
  recordCheckpointCheckin,
  getRecentCheckins,
  INITIAL_CHECKPOINTS,
  getScoreboardData,
} from "@/lib/scoreboard-store";

export async function GET() {
  return NextResponse.json({
    checkpoints: INITIAL_CHECKPOINTS,
    recentCheckins: getRecentCheckins(),
    riders: getScoreboardData(),
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { pin, spokeCard, checkpointId, note } = body;

    // PIN Verification
    const expectedPin = process.env.MARSHAL_DEFAULT_PIN || DEFAULT_PIN;
    if (String(pin).trim() !== String(expectedPin).trim()) {
      return NextResponse.json(
        { error: "PIN MARSHAL SALAH! Akses ditolak." },
        { status: 401 }
      );
    }

    const cardNum = parseInt(String(spokeCard), 10);
    const cpId = parseInt(String(checkpointId), 10);

    if (isNaN(cardNum) || cardNum <= 0) {
      return NextResponse.json(
        { error: "Nomor Spoke Card tidak valid!" },
        { status: 400 }
      );
    }

    if (isNaN(cpId) || cpId < 0 || cpId > 5) {
      return NextResponse.json(
        { error: "Titik Checkpoint tidak valid!" },
        { status: 400 }
      );
    }

    const result = recordCheckpointCheckin(cardNum, cpId, note);

    return NextResponse.json({
      success: true,
      message: `Spoke Card #${String(cardNum).padStart(3, "0")} berhasil check-in di ${result.rider.lastCheckpointName}!`,
      rider: result.rider,
      log: result.log,
      recentCheckins: getRecentCheckins(),
    });
  } catch (error) {
    console.error("Marshal checkin error:", error);
    return NextResponse.json(
      { error: "Gagal memproses check-in marshal." },
      { status: 500 }
    );
  }
}
