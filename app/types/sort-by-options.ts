export const SORT_BY_OPTIONS = [
  "rating/asc",
  "rating/desc",
  "title/asc",
  "title/desc",
  "price/asc",
  "price/desc",
];

export type SortByOptionsTuple = typeof SORT_BY_OPTIONS;
export type SortByOptions = SortByOptionsTuple[number];
