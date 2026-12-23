const TIME_ZONE = 'UTC';

export function formatDate(date: Date, style: 'long' | 'short' | 'numeric' = 'long'): string {
  if (style === 'numeric') {
    const parts = new Intl.DateTimeFormat('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      timeZone: TIME_ZONE,
    }).formatToParts(date);
    const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value ?? '';
    return `${get('year')}.${get('month')}.${get('day')}`;
  }

  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: style === 'long' ? 'long' : 'short',
    day: 'numeric',
    timeZone: TIME_ZONE,
  }).format(date);
}

export function formatDateISO(date: Date): string {
  return date.toISOString();
}

export function formatMonthDay(date: Date): { month: string; day: string } {
  const month = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: TIME_ZONE })
    .format(date)
    .toUpperCase();
  const day = new Intl.DateTimeFormat('en-US', { day: '2-digit', timeZone: TIME_ZONE }).format(date);
  return { month, day };
}

export function getYear(date: Date): number {
  return Number(new Intl.DateTimeFormat('en-US', { year: 'numeric', timeZone: TIME_ZONE }).format(date));
}
