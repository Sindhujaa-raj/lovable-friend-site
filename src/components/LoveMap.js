import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaMapMarkerAlt } from 'react-icons/fa';
import { mapPins } from '../content';

export function LoveMap() {
  const [pinId, setPinId] = useState(null);
  const active = mapPins.find((p) => p.id === pinId);

  return (
    <section id="map" className="glass-card section-block">
      <h2>Map of our favorite places</h2>
      <p className="section-lead">Places that matter to us—not perfect maps, perfect memories.</p>
      <div className="love-map">
        <div className="love-map-sky" />
        <div className="love-map-ground" />
        {mapPins.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`love-map-pin ${pinId === p.id ? 'active' : ''}`}
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
            onClick={() => setPinId(p.id)}
            aria-label={p.place}
          >
            <FaMapMarkerAlt />
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        {active && (
          <motion.div key={active.id} className="love-map-card" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <h3>{active.place}</h3>
            <p>{active.memory}</p>
            <button type="button" className="btn-soft" onClick={() => setPinId(null)}>
              Close
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
