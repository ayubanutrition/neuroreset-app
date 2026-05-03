export function getLocalDateKey(date = new Date()): string {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function getDateKeyOffset(daysFromToday: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysFromToday);
  return getLocalDateKey(date);
}

export function getDayNumber(resetStartedAt: string | null, now = new Date()): number {
  if (!resetStartedAt) {
    return 1;
  }

  const start = new Date(resetStartedAt);
  const startLocal = new Date(start.getFullYear(), start.getMonth(), start.getDate());
  const nowLocal = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diff = nowLocal.getTime() - startLocal.getTime();
  return Math.max(1, Math.floor(diff / 86_400_000) + 1);
}

export function getRecentDateKeys(days = 7, endDate = new Date()): string[] {
  return Array.from({ length: days }, (_, index) => {
    const date = new Date(endDate);
    date.setDate(endDate.getDate() - (days - 1 - index));
    return getLocalDateKey(date);
  });
}

export function formatShortDate(dateLike: string, locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    month: "short",
    day: "numeric"
  }).format(new Date(dateLike));
}

export function formatTime(dateLike: string, locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(dateLike));
}

