import { formatDate, formatEuro, isPickable } from '../format';
import type { Evening } from '../types';

type Props = {
  evenings: Evening[];
  /** The dates the visitor has ticked. */
  picked: string[];
  onToggle: (date: string) => void;
};

/** Every evening of one sauna. Free ones can be ticked; the words and symbols do not rely on colour. */
export default function EveningList({ evenings, picked, onToggle }: Props) {
  const shown = evenings.filter((e) => e.date !== null);
  if (shown.length === 0) return <p>No evenings listed yet.</p>;

  return (
    <ul>
      {shown.map((evening) => {
        const date = formatDate(evening.date as string);

        if (isPickable(evening)) {
          return (
            <li key={evening.date}>
              <label>
                <input
                  type="checkbox"
                  checked={picked.includes(evening.date)}
                  onChange={() => onToggle(evening.date)}
                />
                <span>{date} · {formatEuro(evening.price)}</span>
                <span className="state"><span aria-hidden="true">✔ </span>Free</span>
              </label>
            </li>
          );
        }
        if (evening.free === true) {
          return <li key={evening.date}>{date} · Free, ask us for the price</li>;
        }
        if (evening.free === false) {
          return (
            <li key={evening.date} className="booked">
              {date} · <span aria-hidden="true">✖ </span>Booked
            </li>
          );
        }
        return <li key={evening.date} className="booked">{date} · Ask us</li>;
      })}
    </ul>
  );
}
