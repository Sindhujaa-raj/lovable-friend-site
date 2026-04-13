import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { milestones } from '../content';

const fallbackImg =
  'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=800&q=80';

export function LoveTimeline() {
  const [openId, setOpenId] = useState(null);

  return (
    <section id="timeline" className="glass-card section-block">
      <h2>Our love story timeline</h2>
      <p className="section-lead">Tap a milestone for a little surprise—photos, notes, whatever you’ve tucked inside.</p>
      <div className="timeline">
        {milestones.map((m, index) => {
          const isOpen = openId === m.id;
          return (
            <div key={m.id} className="timeline-row">
              <div className="timeline-dot-wrap">
                <span className="timeline-dot" />
                {index < milestones.length - 1 && <span className="timeline-line" />}
              </div>
              <div className="timeline-main">
                <motion.button
                  type="button"
                  className={`timeline-card ${isOpen ? 'is-open' : ''}`}
                  onClick={() => setOpenId(isOpen ? null : m.id)}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <span className="timeline-date">{m.date}</span>
                  <h3>{m.title}</h3>
                  <p>{m.teaser}</p>
                  <span className="timeline-hint">{isOpen ? 'Tap to close' : 'Tap for surprise'}</span>
                </motion.button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      key={m.id}
                      className="timeline-surprise"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35 }}
                    >
                      <div className="timeline-surprise-inner">
                        <div className="timeline-surprise-photo">
                          <img
                            src={m.image}
                            alt=""
                            onError={(e) => {
                              e.currentTarget.src = fallbackImg;
                            }}
                          />
                        </div>
                        <div>
                          <h4>{m.surpriseTitle}</h4>
                          <p>{m.surprise}</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
