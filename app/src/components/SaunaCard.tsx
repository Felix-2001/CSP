import { Link } from 'react-router';
import EveningList from './EveningList';
import { PICTURES } from '../images';
import { isPickable, totalText } from '../format';
import type { Sauna } from '../types';

type Props = {
  sauna: Sauna;
  name: string;
  picked: string[];
  onToggle: (saunaId: string, date: string) => void;
};

export default function SaunaCard({ sauna, name, picked, onToggle }: Props) {
  const picture = PICTURES[sauna.id];
  const evenings = sauna.evenings ?? [];
  // The total is calculated while rendering: no extra state to keep in sync.
  const chosen = evenings.filter((e) => isPickable(e) && picked.includes(e.date));
  const sum = chosen.reduce((acc, e) => acc + (e.price ?? 0), 0);

  return (
    <article className="card">
      {picture && (
        <img className="card-img" src={picture.src} alt={picture.alt} width={600} height={400} />
      )}
      <div className="card-body">
        <h2><Link to={`/sauna/${sauna.id}`}>{name}</Link></h2>
        {sauna.capacity !== null && <p>Up to {sauna.capacity} people</p>}
        <fieldset className="evenings">
          <legend>Evenings: tick the free ones you want</legend>
          <EveningList
            evenings={evenings}
            picked={picked}
            onToggle={(date) => onToggle(sauna.id, date)}
          />
        </fieldset>
        <p className="total" aria-live="polite">{totalText(chosen.length, sum)}</p>
        <a className="card-link" href="../contact.html">Request the {name.toLowerCase()}</a>
      </div>
    </article>
  );
}

