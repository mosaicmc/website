export type Report = { year: string; downloadId: string };

// Newest first: the decade cards and the reports within each decade both start with the latest.
export const DECADE_DATA = [
  { id: '2021-present', start: 2021, end: 3000, color: 'ocean', accent: 'bg-ocean' },
  { id: '2011-2020', start: 2011, end: 2020, color: 'sky', accent: 'bg-sky' },
  { id: '2001-2010', start: 2001, end: 2010, color: 'earth', accent: 'bg-earth' },
  { id: '1991-2000', start: 1991, end: 2000, color: 'leaf', accent: 'bg-leaf' },
];

function numericYear(label: string): number | null {
  const match = label.match(/\d{4}/);
  return match ? parseInt(match[0], 10) : null;
}

export function computeDecadeGroups(reports: Report[]) {
  return DECADE_DATA.map((d) => {
    const items = reports
      .filter((r) => {
        const y = numericYear(r.year);
        return y !== null && y >= d.start && y <= d.end;
      })
      .sort((a, b) => numericYear(b.year)! - numericYear(a.year)!);
    return { ...d, items };
  });
}

export const helper = computeDecadeGroups;

