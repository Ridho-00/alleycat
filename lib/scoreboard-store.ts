import { supabase, isSupabaseConfigured, CheckpointRecord } from "./supabase";

export const DEFAULT_PIN = process.env.MARSHAL_DEFAULT_PIN || "1312";

export interface CheckpointInfo {
  id: number;
  name: string;
  locationHint: string;
  orderIndex: number;
}

export const INITIAL_CHECKPOINTS: CheckpointInfo[] = [
  { id: 0, name: "START / HQ - TUGU KHATULISTIWA", locationHint: "Monumen Khatulistiwa, Siantan", orderIndex: 0 },
  { id: 1, name: "CP 1 - JEMBATAN KAPUAS I", locationHint: "Pangkal jembatan Simpang Tanjung Raya", orderIndex: 1 },
  { id: 2, name: "CP 2 - WATERFRONT ALUN KAPUAS", locationHint: "Dermaga apung depan pelabuhan", orderIndex: 2 },
  { id: 3, name: "CP 3 - KERATON KADRIAH", locationHint: "Gerbang utama Kampung Beting", orderIndex: 3 },
  { id: 4, name: "CP 4 - PASAR TENGAH & FLAMBOYAN", locationHint: "Pertigaan ruko warung kopi legendaris", orderIndex: 4 },
  { id: 5, name: "FINISH / PODIUM - TUGU DIGULIS UNTAN", locationHint: "Bundaran Tugu Bambu Runcing Digulis", orderIndex: 5 },
];

export interface RiderScoreItem {
  spokeCard: number;
  name: string;
  category: "FIXED_OPEN" | "FIXED_BRAKELESS" | "TRACKLOCROSS" | "WOMEN_OPEN";
  bloodType: string;
  team: string;
  checkpointsCleared: number[]; // e.g. [0, 1, 2]
  lastCheckpointName: string;
  lastTimestamp: string;
  elapsedTimeString: string;
  status: "FINISHED" | "RACING" | "DNF";
  rank?: number;
}

// In-memory initial race simulation data
let liveRiderLogs: RiderScoreItem[] = [
  {
    spokeCard: 7,
    name: "Bayu 'Rocket' Nugroho",
    category: "FIXED_BRAKELESS",
    bloodType: "O+",
    team: "Pontianak Brakeless Squad",
    checkpointsCleared: [0, 1, 2, 3, 4, 5],
    lastCheckpointName: "FINISH / PODIUM - TUGU DIGULIS UNTAN",
    lastTimestamp: "02:34:12 AM",
    elapsedTimeString: "00:44:12",
    status: "FINISHED",
    rank: 1,
  },
  {
    spokeCard: 13,
    name: "Arya Saputra",
    category: "FIXED_OPEN",
    bloodType: "A+",
    team: "Kapuas Track Crew",
    checkpointsCleared: [0, 1, 2, 3, 4, 5],
    lastCheckpointName: "FINISH / PODIUM - TUGU DIGULIS UNTAN",
    lastTimestamp: "02:35:48 AM",
    elapsedTimeString: "00:45:48",
    status: "FINISHED",
    rank: 2,
  },
  {
    spokeCard: 22,
    name: "Dinda Maharani",
    category: "WOMEN_OPEN",
    bloodType: "B+",
    team: "Borneo Pedal Queens",
    checkpointsCleared: [0, 1, 2, 3, 4, 5],
    lastCheckpointName: "FINISH / PODIUM - TUGU DIGULIS UNTAN",
    lastTimestamp: "02:38:05 AM",
    elapsedTimeString: "00:48:05",
    status: "FINISHED",
    rank: 3,
  },
  {
    spokeCard: 42,
    name: "Bima Anandita",
    category: "FIXED_BRAKELESS",
    bloodType: "O+",
    team: "Equator Track Crew",
    checkpointsCleared: [0, 1, 2, 3, 4],
    lastCheckpointName: "CP 4 - PASAR TENGAH & FLAMBOYAN",
    lastTimestamp: "02:40:19 AM",
    elapsedTimeString: "00:50:19",
    status: "RACING",
    rank: 4,
  },
  {
    spokeCard: 19,
    name: "Reza 'Skid' Ramadhan",
    category: "TRACKLOCROSS",
    bloodType: "AB+",
    team: "Siantan Dirt Track",
    checkpointsCleared: [0, 1, 2, 3],
    lastCheckpointName: "CP 3 - KERATON KADRIAH",
    lastTimestamp: "02:41:50 AM",
    elapsedTimeString: "00:51:50",
    status: "RACING",
    rank: 5,
  },
  {
    spokeCard: 33,
    name: "Fahri Al-Habsyi",
    category: "FIXED_OPEN",
    bloodType: "O+",
    team: "Gajah Mada Speed",
    checkpointsCleared: [0, 1, 2],
    lastCheckpointName: "CP 2 - WATERFRONT ALUN KAPUAS",
    lastTimestamp: "02:43:10 AM",
    elapsedTimeString: "00:53:10",
    status: "RACING",
    rank: 6,
  },
  {
    spokeCard: 8,
    name: "Gilang Pratama",
    category: "FIXED_BRAKELESS",
    bloodType: "A-",
    team: "Independent",
    checkpointsCleared: [0, 1],
    lastCheckpointName: "CP 1 - JEMBATAN KAPUAS I",
    lastTimestamp: "02:45:00 AM",
    elapsedTimeString: "00:55:00",
    status: "RACING",
    rank: 7,
  },
];

// Checkpoint recent log history
export interface CheckinAuditLog {
  id: string;
  spokeCard: number;
  riderName: string;
  checkpointId: number;
  checkpointName: string;
  timestamp: string;
}

let recentCheckins: CheckinAuditLog[] = [
  {
    id: "log-1",
    spokeCard: 7,
    riderName: "Bayu 'Rocket' Nugroho",
    checkpointId: 5,
    checkpointName: "FINISH / PODIUM - TUGU DIGULIS UNTAN",
    timestamp: "02:34:12 AM",
  },
  {
    id: "log-2",
    spokeCard: 13,
    riderName: "Arya Saputra",
    checkpointId: 5,
    checkpointName: "FINISH / PODIUM - TUGU DIGULIS UNTAN",
    timestamp: "02:35:48 AM",
  },
  {
    id: "log-3",
    spokeCard: 22,
    riderName: "Dinda Maharani",
    checkpointId: 5,
    checkpointName: "FINISH / PODIUM - TUGU DIGULIS UNTAN",
    timestamp: "02:38:05 AM",
  },
  {
    id: "log-4",
    spokeCard: 42,
    riderName: "Bima Anandita",
    checkpointId: 4,
    checkpointName: "CP 4 - PASAR TENGAH & FLAMBOYAN",
    timestamp: "02:40:19 AM",
  },
];

export function getScoreboardData() {
  // Sort: FINISHED riders first sorted by elapsed time, then RACING riders by number of checkpoints cleared desc
  const sorted = [...liveRiderLogs].sort((a, b) => {
    if (a.status === "FINISHED" && b.status === "FINISHED") {
      return a.elapsedTimeString.localeCompare(b.elapsedTimeString);
    }
    if (a.status === "FINISHED") return -1;
    if (b.status === "FINISHED") return 1;
    return b.checkpointsCleared.length - a.checkpointsCleared.length;
  });

  // Assign ranks
  sorted.forEach((item, index) => {
    item.rank = index + 1;
  });

  return sorted;
}

export function recordCheckpointCheckin(spokeCard: number, checkpointId: number, note?: string) {
  const cp = INITIAL_CHECKPOINTS.find((c) => c.id === checkpointId) || INITIAL_CHECKPOINTS[0];
  const now = new Date();
  const timeString = now.toLocaleTimeString("id-ID", { hour12: true, hour: "2-digit", minute: "2-digit", second: "2-digit" });

  // Find or create rider
  let rider = liveRiderLogs.find((r) => r.spokeCard === spokeCard);

  if (!rider) {
    rider = {
      spokeCard,
      name: `Rider #${String(spokeCard).padStart(3, "0")}`,
      category: "FIXED_OPEN",
      bloodType: "O+",
      team: "Pontianak Track Rider",
      checkpointsCleared: [0],
      lastCheckpointName: cp.name,
      lastTimestamp: timeString,
      elapsedTimeString: "00:58:00",
      status: "RACING",
    };
    liveRiderLogs.push(rider);
  }

  // Add checkpoint if not already cleared
  if (!rider.checkpointsCleared.includes(checkpointId)) {
    rider.checkpointsCleared.push(checkpointId);
    rider.checkpointsCleared.sort((a, b) => a - b);
  }

  rider.lastCheckpointName = cp.name;
  rider.lastTimestamp = timeString;

  // If finish checkpoint reached (CP 5)
  if (checkpointId === 5) {
    rider.status = "FINISHED";
  }

  const logEntry: CheckinAuditLog = {
    id: `log-${Date.now()}`,
    spokeCard,
    riderName: rider.name,
    checkpointId,
    checkpointName: cp.name,
    timestamp: timeString,
  };

  recentCheckins.unshift(logEntry);
  if (recentCheckins.length > 20) recentCheckins.pop();

  return { success: true, rider, log: logEntry };
}

export function getRecentCheckins() {
  return recentCheckins;
}
