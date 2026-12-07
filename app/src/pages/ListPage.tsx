import SaunaCard from '../components/SaunaCard';
import FilterBar from '../components/FilterBar';
import type { Sauna, SizeFilter, Status } from '../types';
import { useState } from 'react';

type Props = {
  saunas: Sauna[];
  status: Status;
  message: string;
  onRetry: () => void;
  picks: Record<string, string[]>;
  onToggle: (saunaId: string, date: string) => void;
};

export default function ListPage({ saunas, status, message, onRetry, picks, onToggle }: Props) {
  // Filter state lives here: only this page needs it.
  const [size, setSize] = useState<SizeFilter>('all');
  const [text, setText] = useState('');

  const named = saunas.filter((s): s is Sauna & { name: string } => Boolean(s.name));
  const shown = named.filter(
    (s) =>
      (size === 'all' || (s.capacity !== null && s.capacity >= size)) &&
      s.name.toLowerCase().includes(text.trim().toLowerCase()),
  );

  let statusText = 'Loading saunas…';
  if (status === 'error') statusText = message;
  if (status === 'ready') {
    statusText =
      named.length === 0
        ? 'There are no saunas to show right now.'
        : `Showing ${shown.length} of ${named.length} saunas`;
  }

  return (
    <>
      <h1>Our Saunas</h1>
      <FilterBar size={size} onSize={setSize} text={text} onText={setText} statusText={statusText} />
      {status === 'error' && (
        <p className="list-buttons">
          <button type="button" onClick={onRetry}>Try again</button>
        </p>
      )}
      {status === 'ready' && named.length > 0 && shown.length === 0 && (
        <p className="noscript">No sauna matches this filter. Try another group size or clear the search.</p>
      )}
      <div className="card-grid">
        {shown.map((s) => (
          <SaunaCard key={s.id} sauna={s} name={s.name} picked={picks[s.id] ?? []} onToggle={onToggle} />
        ))}
      </div>
    </>
  );
}
