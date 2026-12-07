import { Link, useParams } from 'react-router';
import SaunaCard from '../components/SaunaCard';
import NotFound from './NotFound';
import type { Sauna, Status } from '../types';

type Props = {
  saunas: Sauna[];
  status: Status;
  picks: Record<string, string[]>;
  onToggle: (saunaId: string, date: string) => void;
};

/** One sauna at #/sauna/:id. */
export default function SaunaPage({ saunas, status, picks, onToggle }: Props) {
  const { id } = useParams();
  const sauna = saunas.find((s) => s.id === id);

  if (status === 'loading') return <p role="status" className="noscript">Loading sauna…</p>;
  if (status === 'error') {
    return (
      <p className="noscript">
        The sauna could not be loaded. <Link to="/">Back to all saunas</Link>
      </p>
    );
  }
  if (!sauna || !sauna.name) return <NotFound />;

  return (
    <>
      <p><Link className="back-link" to="/">← All saunas</Link></p>
      <div className="card-grid">
        <SaunaCard sauna={sauna} name={sauna.name} picked={picks[sauna.id] ?? []} onToggle={onToggle} />
      </div>
    </>
  );
}
