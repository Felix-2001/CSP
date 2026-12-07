// The top of the app: loads the saunas, keeps the ticked evenings, picks the view.

import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router';
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';
import ListPage from './pages/ListPage';
import SaunaPage from './pages/SaunaPage';
import NotFound from './pages/NotFound';
import { BusyError, getSaunas } from './api';
import { CUSTOMER } from './config';
import type { Sauna, Status } from './types';

export default function App() {
  const [saunas, setSaunas] = useState<Sauna[]>([]);
  const [status, setStatus] = useState<Status>('loading');
  const [message, setMessage] = useState('');
  const [attempt, setAttempt] = useState(0); // "Try again" raises it, which runs the effect again
  // Ticked evenings per sauna: lives here so the list and the detail page agree.
  const [picks, setPicks] = useState<Record<string, string[]>>({});

  useEffect(() => {
    const ctrl = new AbortController();
    getSaunas(CUSTOMER, ctrl.signal)
      .then((data) => {
        setSaunas(data);
        setStatus('ready');
      })
      .catch((error: unknown) => {
        if (error instanceof Error && error.name === 'AbortError') return;
        console.error(error);
        setMessage(
          error instanceof BusyError
            ? 'The booking system is busy right now. Please try again in a minute.'
            : 'The saunas could not be loaded. Please try again.',
        );
        setStatus('error');
      });
    return () => ctrl.abort();
  }, [attempt]);

  function retry() {
    setStatus('loading');
    setAttempt(attempt + 1);
  }

  // Replace, don't change in place: a new object and a new array every time.
  function toggle(saunaId: string, date: string) {
    const now = picks[saunaId] ?? [];
    const next = now.includes(date) ? now.filter((d) => d !== date) : [...now, date];
    setPicks({ ...picks, [saunaId]: next });
  }

  return (
    <>
      <SiteHeader />
      <main>
        <div className="background-img">
          <Routes>
            <Route
              path="/"
              element={
                <ListPage
                  saunas={saunas}
                  status={status}
                  message={message}
                  onRetry={retry}
                  picks={picks}
                  onToggle={toggle}
                />
              }
            />
            <Route
              path="/sauna/:id"
              element={<SaunaPage saunas={saunas} status={status} picks={picks} onToggle={toggle} />}
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
