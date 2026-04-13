import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { secretMessage, secretPassword } from '../content';

export function SecretVault() {
  const [guess, setGuess] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [shake, setShake] = useState(false);

  const tryUnlock = (e) => {
    e.preventDefault();
    if (guess.trim().toLowerCase() === secretPassword) {
      setUnlocked(true);
      return;
    }
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  return (
    <section id="secret" className="glass-card section-block">
      <h2>Just for us — secret vault</h2>
      <p className="section-lead">A word or phrase only the two of us would guess—then the vault opens.</p>
      {!unlocked ? (
        <motion.form className={`vault-form ${shake ? 'shake' : ''}`} onSubmit={tryUnlock}>
          <input className="cal-input" type="password" placeholder="Whisper the password" value={guess} onChange={(e) => setGuess(e.target.value)} />
          <button type="submit" className="btn-primary">
            Unlock
          </button>
        </motion.form>
      ) : (
        <AnimatePresence>
          <motion.div className="vault-reveal" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
            <p>{secretMessage}</p>
          </motion.div>
        </AnimatePresence>
      )}
    </section>
  );
}
