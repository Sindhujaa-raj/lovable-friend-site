import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaVolumeUp, FaStop } from 'react-icons/fa';
import { loveLetters } from '../content';

export function LoveLetters({ audioRef }) {
  const [readingId, setReadingId] = useState(null);

  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  const stopRead = () => {
    window.speechSynthesis.cancel();
    setReadingId(null);
    if (audioRef?.current) {
      audioRef.current.volume = 1;
    }
  };

  const readAloud = (letter) => {
    if (!window.speechSynthesis) {
      return;
    }
    stopRead();
    setReadingId(letter.id);
    if (audioRef?.current) {
      audioRef.current.volume = 0.25;
    }
    const u = new window.SpeechSynthesisUtterance(letter.body);
    u.rate = 0.95;
    u.pitch = 1;
    u.onend = () => {
      setReadingId(null);
      if (audioRef?.current) {
        audioRef.current.volume = 1;
      }
    };
    window.speechSynthesis.speak(u);
  };

  return (
    <section id="letters" className="glass-card section-block">
      <h2>Love letters & little journal</h2>
      <p className="section-lead">
        Your private corner for notes, poems, and soft rambling. Tap Read aloud for cozy narrator energy (works best in Chrome or Edge).
      </p>
      <div className="letters-grid">
        {loveLetters.map((letter) => (
          <motion.article
            key={letter.id}
            className="letter-card"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <h3>{letter.title}</h3>
            <p className="letter-body">{letter.body}</p>
            <div className="letter-actions">
              {readingId === letter.id ? (
                <button type="button" className="btn-soft" onClick={stopRead}>
                  <FaStop /> Stop
                </button>
              ) : (
                <button type="button" className="btn-soft" onClick={() => readAloud(letter)}>
                  <FaVolumeUp /> Read aloud
                </button>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
