import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';

const STORAGE_KEY = 'loveSiteEvents_v2';

function loadEvents() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [
        { id: 'seed1', title: 'It begins', date: '2025-10-21' },
        { id: 'seed2', title: 'Hands together', date: '2025-11-15' },
        { id: 'seed3', title: 'First trip', date: '2026-01-09' },
      ];
    }
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function saveEvents(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function countdownLabel(isoDate) {
  const target = new Date(`${isoDate}T23:59:59`);
  const now = new Date();
  const diff = target - now;
  if (Number.isNaN(diff)) {
    return 'Pick a date';
  }
  if (diff < 0) {
    const daysPast = Math.floor(Math.abs(diff) / (1000 * 60 * 60 * 24));
    return daysPast === 0 ? 'That was today' : `${daysPast} day${daysPast === 1 ? '' : 's'} ago`;
  }
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
  if (days === 0) {
    return 'Today';
  }
  if (days === 1) {
    return 'Tomorrow';
  }
  return `${days} days to go`;
}

export function SharedCalendar() {
  const [events, setEvents] = useState(loadEvents);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');

  useEffect(() => {
    saveEvents(events);
  }, [events]);

  const sorted = useMemo(
    () => [...events].sort((a, b) => new Date(a.date) - new Date(b.date)),
    [events],
  );

  const addEvent = (e) => {
    e.preventDefault();
    if (!title.trim() || !date) {
      return;
    }
    setEvents((prev) => [...prev, { id: `e_${Date.now()}`, title: title.trim(), date }]);
    setTitle('');
    setDate('');
  };

  const remove = (id) => {
    setEvents((prev) => prev.filter((x) => x.id !== id));
  };

  return (
    <section id="calendar" className="glass-card section-block">
      <h2>Our dates & countdowns</h2>
      <p className="section-lead">
        Anniversaries, trips, silly plans—add what matters. Everything saves on this device so you can count down together.
      </p>
      <form className="cal-form" onSubmit={addEvent}>
        <input
          className="cal-input"
          placeholder="Event name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input className="cal-input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <button type="submit" className="btn-primary">
          Add
        </button>
      </form>
      <ul className="cal-list">
        {sorted.map((ev) => (
          <motion.li key={ev.id} className="cal-item" layout initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div>
              <strong>{ev.title}</strong>
              <span className="cal-date">{ev.date}</span>
            </div>
            <span className="cal-count">{countdownLabel(ev.date)}</span>
            <button type="button" className="cal-remove" onClick={() => remove(ev.id)} aria-label="Remove event">
              ×
            </button>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
