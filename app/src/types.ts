// The shape of the sauna data. Same fields as the course API's /items answer.
// Everything the API may leave out is typed "| null": the compiler makes us handle it.

export type Evening = {
  date: string | null;
  price: number | null;   // null: no price known, "Ask us"
  free: boolean | null;   // null: not reported
};

export type Sauna = {
  id: string;
  name: string | null;
  capacity: number | null;
  evenings: Evening[] | null;
};

/** The four states of the list. "empty" is "ready, but with no saunas". */
export type Status = 'loading' | 'error' | 'ready';

/** The group-size filter: everything, or saunas with at least this many places. */
export type SizeFilter = 'all' | 5 | 9;

export const SIZE_FILTERS: { value: SizeFilter; label: string }[] = [
  { value: 'all', label: 'All saunas' },
  { value: 5, label: '5 or more people' },
  { value: 9, label: '9 or more people' },
];
