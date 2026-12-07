import { SIZE_FILTERS } from '../types';
import type { SizeFilter } from '../types';

type Props = {
  size: SizeFilter;
  onSize: (size: SizeFilter) => void;
  text: string;
  onText: (text: string) => void;
  /** "Showing 2 of 3 saunas", loading text, and so on. */
  statusText: string;
};

/** Group-size buttons and a search box. Both are controlled: React owns their value. */
export default function FilterBar({ size, onSize, text, onText, statusText }: Props) {
  return (
    <div className="filter-bar">
      <p id="filter-label">Group size</p>
      <div className="filter-buttons" role="group" aria-labelledby="filter-label">
        {SIZE_FILTERS.map((f) => (
          <button
            key={f.value}
            type="button"
            aria-pressed={size === f.value}
            onClick={() => onSize(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>
      <p><label htmlFor="sauna-search">Search saunas</label></p>
      <input
        id="sauna-search"
        type="search"
        className="search-input"
        value={text}
        onChange={(e) => onText(e.target.value)}
      />
      <p id="sauna-status" role="status">{statusText}</p>
    </div>
  );
}
