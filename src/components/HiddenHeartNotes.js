import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { hiddenHeartNotes } from '../content';

export function HiddenHeartNotes() {
  const [openId, setOpenId] = useState(null);

  return (
    <>
      <p className="hidden-hunt-hint">Treasure hunt: tiny sparkles are hiding on the page. Tap them.</p>
      {hiddenHeartNotes.map((h) => (
        <button
          key={h.id}
          type="button"
          className="hidden-sparkle"
          style={{ top: h.top, left: h.left }}
          onClick={() => setOpenId(h.id)}
          aria-label="Hidden note"
        >
          ✦
        </button>
      ))}
      <AnimatePresence>
        {openId && (
          <motion.div
            className="hidden-modal-overlay"
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenId(null)}
          >
            <motion.div
              className="hidden-modal"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <p>{hiddenHeartNotes.find((x) => x.id === openId)?.text}</p>
              <button type="button" className="btn-primary" onClick={() => setOpenId(null)}>
                Cute, close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
