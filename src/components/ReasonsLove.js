import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaHeart } from 'react-icons/fa';
import { reasonsLove } from '../content';

export function ReasonsLove() {
  const [active, setActive] = useState(null);

  return (
    <section id="reasons" className="glass-card section-block">
      <h2>Reasons I love you</h2>
      <p className="section-lead">Tap a tile. Each one unlocks a tiny memory-lane note.</p>
      <div className="reasons-grid">
        {reasonsLove.map((r) => {
          const isOn = active === r.id;
          return (
            <motion.button
              key={r.id}
              type="button"
              className={`reason-tile ${isOn ? 'is-on' : ''}`}
              onClick={() => setActive(isOn ? null : r.id)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              <FaHeart className="reason-heart" />
              <span>{r.label}</span>
            </motion.button>
          );
        })}
      </div>
      <AnimatePresence mode="wait">
        {active && (
          <motion.div
            key={active}
            className="reason-pop"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
          >
            <p>{reasonsLove.find((r) => r.id === active)?.surprise}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
