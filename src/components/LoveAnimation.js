import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaHeart, FaHandHoldingHeart, FaKissWinkHeart } from 'react-icons/fa';

export function LoveAnimation() {
  const [clicks, setClicks] = useState(0);
  const [toast, setToast] = useState(null);

  const hug = () => {
    setToast('Virtual hug deployed. Warm. Slightly dramatic. 10/10.');
    setTimeout(() => setToast(null), 3200);
  };

  const kiss = () => {
    setToast('Virtual kiss sent. If your cheeks feel warm, that is science.');
    setTimeout(() => setToast(null), 3200);
  };

  const scale = 1 + Math.min(clicks, 12) * 0.06;

  return (
    <section id="animation" className="glass-card section-block">
      <h2>Little interactive gifts</h2>
      <p className="section-lead">Tap the heart until it is unreasonably large. Then claim your hug and kiss tokens.</p>
      <div className="love-anim-stage">
        <motion.button
          type="button"
          className="big-heart-btn"
          onClick={() => setClicks((c) => c + 1)}
          animate={{ scale }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
          aria-label="Grow the heart"
        >
          <FaHeart className="big-heart-icon" />
        </motion.button>
        <p className="heart-count">{clicks === 0 ? 'Tap me' : `Love level: ${clicks} (and counting)`}</p>
        <div className="love-anim-actions">
          <button type="button" className="btn-soft" onClick={hug}>
            <FaHandHoldingHeart /> Virtual hug
          </button>
          <button type="button" className="btn-soft" onClick={kiss}>
            <FaKissWinkHeart /> Virtual kiss
          </button>
        </div>
      </div>
      <AnimatePresence>
        {toast && (
          <motion.div className="love-toast" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }}>
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
