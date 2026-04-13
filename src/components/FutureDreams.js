import { useEffect, useState } from 'react';
import { dreamsLong, dreamsShort } from '../content';

const KEY = 'loveSiteDreamNote_v1';

export function FutureDreams() {
  const [note, setNote] = useState('');

  useEffect(() => {
    setNote(localStorage.getItem(KEY) || '');
  }, []);

  const save = () => {
    localStorage.setItem(KEY, note);
  };

  return (
    <section id="dreams" className="glass-card section-block">
      <h2>Future dreams board</h2>
      <p className="section-lead">Short-term chaos, long-term softness—the dreams we’re collecting on purpose.</p>
      <div className="dream-cols">
        <div className="dream-col">
          <h3>Soon-ish</h3>
          <ul>
            {dreamsShort.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
        <div className="dream-col">
          <h3>Big picture</h3>
          <ul>
            {dreamsLong.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
      </div>
      <label className="dream-label" htmlFor="dream-note">
        A note from tonight-you to future-us
      </label>
      <textarea id="dream-note" className="dream-text" rows={4} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Write something sappy…" />
      <button type="button" className="btn-primary" onClick={save}>
        Save on this device
      </button>
    </section>
  );
}
