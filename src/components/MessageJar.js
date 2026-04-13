import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const KEY = 'loveSiteJar_v1';

export function MessageJar() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [from, setFrom] = useState('you');

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      setMessages(raw ? JSON.parse(raw) : []);
    } catch {
      setMessages([]);
    }
  }, []);

  const persist = (next) => {
    setMessages(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  };

  const send = (e) => {
    e.preventDefault();
    if (!text.trim()) {
      return;
    }
    persist([
      ...messages,
      { id: `m_${Date.now()}`, from, text: text.trim(), at: new Date().toISOString() },
    ]);
    setText('');
  };

  return (
    <section id="jar" className="glass-card section-block">
      <h2>Sweet message jar</h2>
      <p className="section-lead">
        This is not a live chat server—messages stay in this browser only. Perfect for leaving notes on one device, or you could add Firebase later if you want real-time sync.
      </p>
      <ul className="jar-list">
        {messages.map((m) => (
          <motion.li key={m.id} className={`jar-bubble jar-${m.from}`} layout initial={{ opacity: 0, x: m.from === 'you' ? 12 : -12 }} animate={{ opacity: 1, x: 0 }}>
            <span className="jar-meta">{m.from === 'you' ? 'You' : 'Him'} · {new Date(m.at).toLocaleString()}</span>
            <p>{m.text}</p>
          </motion.li>
        ))}
      </ul>
      <form className="jar-form" onSubmit={send}>
        <select className="cal-input jar-select" value={from} onChange={(e) => setFrom(e.target.value)}>
          <option value="you">From you</option>
          <option value="him">From him</option>
        </select>
        <input className="cal-input" placeholder="Leave something soft…" value={text} onChange={(e) => setText(e.target.value)} />
        <button type="submit" className="btn-primary">
          Drop in jar
        </button>
      </form>
    </section>
  );
}
