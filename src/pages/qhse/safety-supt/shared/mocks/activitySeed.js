import { buildDemoRecords } from "../../../safety-asst/shared/mocks/seed";

const references = [
  "DRL-2026-120", "DRL-2026-119", "DRL-2026-118", "DRL-2026-115", "DRL-2026-116", "DRL-2026-117", "DRL-2026-113",
  "TBT-2026-065", "TBT-2026-064", "TBT-2026-063", "MTG-2026-020", "MTG-2026-019",
];
const imported = new Map(buildDemoRecords().map((record) => [record.id, record]));
const seed = references.map((id) => imported.get(id)).filter(Boolean);

export function withActivitySeed(native) {
  if (native.seq?.DRL != null && native.seq?.TBT != null && native.seq?.MTG != null) return native;
  const existing = new Map(native.recs.map((record) => [record.id, record]));
  const activities = seed.map((record) => {
    const saved = existing.get(record.id);
    existing.delete(record.id);
    return saved ? { ...saved, data: { ...record.data, ...saved.data } } : record;
  });
  return { ...native, seq: { DRL: 120, TBT: 65, MTG: 20, ...native.seq }, recs: [...existing.values(), ...activities] };
}
