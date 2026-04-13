import { useState } from 'react';
import { motion } from 'framer-motion';
import { coupons } from '../content';

export function CouponsSection() {
  const [flipped, setFlipped] = useState({});

  const toggle = (i) => {
    setFlipped((f) => ({ ...f, [i]: !f[i] }));
  };

  return (
    <section id="coupons" className="glass-card section-block">
      <h2>Digital coupons</h2>
      <p className="section-lead">Screenshot, cut them out, and stick them in a wallet like we are in a ’90s rom-com.</p>
      <div className="coupon-grid">
        {coupons.map((c, i) => (
          <motion.button
            key={c.title}
            type="button"
            className={`coupon ${flipped[i] ? 'flipped' : ''}`}
            onClick={() => toggle(i)}
            whileHover={{ rotate: -0.5 }}
          >
            <div className="coupon-inner">
              <div className="coupon-face coupon-front">
                <span className="coupon-ribbon">VIP</span>
                <strong>{c.title}</strong>
                <small>Tap to read fine print</small>
              </div>
              <div className="coupon-face coupon-back">
                <p>{c.detail}</p>
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
