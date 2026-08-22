const STORAGE_PREFIX = 'smartprep-best-';

export function getBestPercent(subjectId: string): number | null {
  const raw = localStorage.getItem(STORAGE_PREFIX + subjectId);
  return raw === null ? null : Number(raw);
}

/** Records a percent score if it beats the stored best. Returns true if it's a new best. */
export function recordBestPercent(subjectId: string, percent: number): boolean {
  const current = getBestPercent(subjectId);
  if (current === null || percent > current) {
    localStorage.setItem(STORAGE_PREFIX + subjectId, String(percent));
    return true;
  }
  return false;
}
