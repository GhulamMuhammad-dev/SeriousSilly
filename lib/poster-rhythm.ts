/**
 * Column spans for a run of posters on the 12-column grid: a wide one, then
 * 7/5, then 5/7, and round again. A poster left alone on its row takes the
 * whole row, so any number of results fills the grid.
 */
const WIDE = "lg:col-span-12";
const LARGE = "lg:col-span-7";
const SMALL = "lg:col-span-5";
const CYCLE = [WIDE, LARGE, SMALL, SMALL, LARGE];
const STARTS_A_ROW = [1, 3];

export function posterSpan(index: number, total: number): string {
  const position = index % CYCLE.length;
  const isLast = index === total - 1;
  if (isLast && STARTS_A_ROW.includes(position)) return WIDE;
  return CYCLE[position];
}
