import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { quizQuestions } from '../content';

export function QuizzesSection() {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [done, setDone] = useState(false);

  const q = quizQuestions[idx];
  const correct = picked !== null && picked === q.answer;

  const next = () => {
    if (idx >= quizQuestions.length - 1) {
      setDone(true);
      return;
    }
    setIdx((i) => i + 1);
    setPicked(null);
  };

  const restart = () => {
    setIdx(0);
    setPicked(null);
    setDone(false);
  };

  if (done) {
    return (
      <section id="quiz" className="glass-card section-block">
        <h2>Couple quiz</h2>
        <motion.div className="quiz-done" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <p className="quiz-big">You survived our quiz.</p>
          <p>Hidden prize: one real-life forehead kiss IOU. Redeem whenever.</p>
          <button type="button" className="btn-primary" onClick={restart}>
            Play again
          </button>
        </motion.div>
      </section>
    );
  }

  return (
    <section id="quiz" className="glass-card section-block">
      <h2>How well do we know each other?</h2>
      <p className="section-lead">No pressure. This is mostly nonsense with feelings.</p>
      <div className="quiz-card">
        <span className="quiz-step">
          Question {idx + 1} / {quizQuestions.length}
        </span>
        <h3>{q.question}</h3>
        <div className="quiz-options">
          {q.options.map((opt, i) => (
            <button
              key={opt}
              type="button"
              className={`quiz-opt ${picked === i ? (i === q.answer ? 'good' : 'bad') : ''}`}
              onClick={() => setPicked(i)}
              disabled={picked !== null}
            >
              {opt}
            </button>
          ))}
        </div>
        <AnimatePresence>
          {picked !== null && (
            <motion.div className="quiz-reveal" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <p>{correct ? 'Yesss.' : 'Wrong flavor, still cute.'}</p>
              <p>{q.reveal}</p>
              <button type="button" className="btn-primary" onClick={next}>
                {idx >= quizQuestions.length - 1 ? 'Finish' : 'Next'}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
