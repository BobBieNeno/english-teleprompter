// Pure three-way merge used by useCloudSync.
//
// base  = the last state this browser and the cloud agreed on (null when unknown)
// local = what this browser holds now
// cloud = what the server just returned
//
// A side that still equals `base` has not changed, so the other side wins (including deletions).
// When both sides changed the same entry, the resolver keeps the more advanced one.
// With no base, nothing is treated as deleted: the result is the union of both sides.

function isObject(v) {
  return Boolean(v) && typeof v === 'object' && !Array.isArray(v);
}

const asObject = (v) => (isObject(v) ? v : {});
const asArray = (v) => (Array.isArray(v) ? v : []);

/** JSON with sorted keys: PostgreSQL jsonb does not keep key order, so plain JSON.stringify can't compare. */
export function stableStringify(value) {
  return JSON.stringify(value, (_key, v) =>
    isObject(v)
      ? Object.fromEntries(
          Object.keys(v)
            .sort()
            .map((k) => [k, v[k]])
        )
      : v
  );
}

function same(a, b) {
  return a === b || stableStringify(a) === stableStringify(b);
}

export function normalizePlan(p) {
  return {
    startDate: p?.startDate || '',
    completedLessons: asObject(p?.completedLessons),
    taskChecks: asObject(p?.taskChecks),
    missedDates: asArray(p?.missedDates),
  };
}

export function normalizeProgress(p) {
  return {
    savedWords: asArray(p?.savedWords),
    srs: asObject(p?.srs),
    stats: asObject(p?.stats),
    bestScores: asObject(p?.bestScores),
    vocabMastered: asObject(p?.vocabMastered),
  };
}

function mergeValue(base, local, cloud, resolve) {
  if (same(local, cloud)) return local;
  if (same(local, base)) return cloud;
  if (same(cloud, base)) return local;
  // Both changed: an edit beats a deletion.
  if (local === undefined) return cloud;
  if (cloud === undefined) return local;
  return resolve(local, cloud, base);
}

function mergeMap(base, local, cloud, resolve) {
  const b = asObject(base);
  const out = {};
  for (const key of new Set([...Object.keys(cloud), ...Object.keys(local)])) {
    const v = mergeValue(b[key], local[key], cloud[key], resolve);
    if (v !== undefined) out[key] = v;
  }
  return out;
}

function mergeList(base, local, cloud, keyOf, resolve) {
  const toMap = (list) => Object.fromEntries(asArray(list).map((item) => [keyOf(item), item]));
  const merged = mergeMap(toMap(base), toMap(local), toMap(cloud), resolve);
  // Keep this browser's order, then append what only the cloud has.
  const order = new Set([...local, ...cloud].map((item) => String(keyOf(item))));
  return [...order].filter((k) => k in merged).map((k) => merged[k]);
}

const keepLocal = (local) => local;
const maxNumber = (local, cloud) => Math.max(Number(local) || 0, Number(cloud) || 0);
const firstCompleted = (local, cloud) =>
  String(cloud?.completedAt || '9999') < String(local?.completedAt || '9999') ? cloud : local;
const lastReviewed = (local, cloud) =>
  String(cloud?.lastReviewed || '') > String(local?.lastReviewed || '') ? cloud : local;

export function mergePlan(base, localPlan, cloudPlan) {
  const local = normalizePlan(localPlan);
  const cloud = normalizePlan(cloudPlan);
  const b = base ? normalizePlan(base) : null;
  return {
    // With no base the local date is usually just the "today" default, so the cloud's date wins.
    startDate: b
      ? mergeValue(b.startDate, local.startDate, cloud.startDate, keepLocal) || local.startDate
      : cloud.startDate || local.startDate,
    completedLessons: mergeMap(b?.completedLessons, local.completedLessons, cloud.completedLessons, firstCompleted),
    taskChecks: mergeMap(b?.taskChecks, local.taskChecks, cloud.taskChecks, (l, c, lessonBase) =>
      mergeMap(lessonBase, asObject(l), asObject(c), (x, y) => Boolean(x || y))
    ),
    missedDates: mergeList(b?.missedDates, local.missedDates, cloud.missedDates, (d) => d, keepLocal),
  };
}

export function mergeProgress(base, localProgress, cloudProgress) {
  const local = normalizeProgress(localProgress);
  const cloud = normalizeProgress(cloudProgress);
  const b = base ? normalizeProgress(base) : null;
  return {
    savedWords: mergeList(b?.savedWords, local.savedWords, cloud.savedWords, (w) => w?.word, keepLocal),
    srs: mergeMap(b?.srs, local.srs, cloud.srs, lastReviewed),
    // Counters take the larger value, not the sum: a save that reached the server but whose
    // response was lost would otherwise be counted twice.
    stats: mergeMap(b?.stats, local.stats, cloud.stats, (l, c, dayBase) =>
      mergeMap(dayBase, asObject(l), asObject(c), maxNumber)
    ),
    bestScores: mergeMap(b?.bestScores, local.bestScores, cloud.bestScores, maxNumber),
    vocabMastered: mergeMap(b?.vocabMastered, local.vocabMastered, cloud.vocabMastered, (l, c) => l || c),
  };
}
