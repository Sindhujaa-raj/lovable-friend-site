import './App.css';
import './sections.css';
import { useCallback, useEffect, useRef, useState } from 'react';
import { FaHeart, FaMusic, FaPause, FaPlay } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCards, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-cards';
import 'swiper/css/pagination';
import { playlistTracks } from './content';
import { SiteNav } from './components/SiteNav';
import { LoveTimeline } from './components/LoveTimeline';
import { LoveLetters } from './components/LoveLetters';
import { SharedCalendar } from './components/SharedCalendar';
import { ReasonsLove } from './components/ReasonsLove';
import { MediaGallery } from './components/MediaGallery';
import { PlaylistSection } from './components/PlaylistSection';
import { QuizzesSection } from './components/QuizzesSection';
import { CouponsSection } from './components/CouponsSection';
import { FutureDreams } from './components/FutureDreams';
import { LoveAnimation } from './components/LoveAnimation';
import { HiddenHeartNotes } from './components/HiddenHeartNotes';
import { LoveMap } from './components/LoveMap';
import { SecretVault } from './components/SecretVault';
import { MessageJar } from './components/MessageJar';

const poemSlides = [
  {
    title: 'Only successful build',
    text: `You are the JRE to my Java code—
without you, I just throw errors and crash.

You are my container,
because you hold all my messy dependencies together.

You're my default port,
because somehow… I always connect to you first.

You're my pipeline,
without you, nothing in my life gets deployed.

You're my Wi-Fi signal—
strong, stable… and I panic when you're gone.

My generative AI,
because you always have the answers (even when I don't ask the right way).

My personal encyclopedia,
but way cuter and way more fun to explore.

And honestly…
if love were a program,
you'd be my only successful build.`,
  },
  {
    title: 'The path I flow through',
    text: `You are the JRE to my Java code—
without you, my program won't run.

You are the container,
where my image comes alive.

You are the default port,
through which everything connects.

You are the pipeline,
the only path my application flows through.

My generative AI,
my endless encyclopedia—
the source of everything I seek.`,
  },
  {
    title: 'Stable release',
    text: `You are the quiet logic behind my chaos,
the unseen thread that keeps me from breaking.

While I chase deadlines and debug the world,
you stay constant—no crashes, no noise.

You don't just solve problems,
you make them disappear before they exist.

In a world of uncertainties and exceptions,
you are my only stable release.

No versioning needed, no rollback required—
because with you,
everything just… works.`,
  },
];

const reveal = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

const defaultBgTrack = playlistTracks[0]?.file || '/music/lover-ladies-and-gentlemen.mp3';

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSrc, setCurrentSrc] = useState(defaultBgTrack);
  const audioRef = useRef(null);

  const tryPlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }
    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }
    audio.loop = currentSrc === defaultBgTrack;
    audio.load();
    tryPlay();
  }, [currentSrc, tryPlay]);

  const toggleMusic = async () => {
    if (!audioRef.current) {
      return;
    }

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
      return;
    }

    await tryPlay();
  };

  const selectTrack = (file) => {
    setCurrentSrc(file);
  };

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'hero':
        return (
          <motion.section
            id="hero"
            className="hero"
            initial="hidden"
            animate="show"
            variants={reveal}
            transition={{ duration: 0.8 }}
          >
            <p className="badge">Made with way too much love</p>
            <h1>
              Hey Lover,
              <br />
              this little website is for you <FaHeart className="inline-heart" />
            </h1>
            <p className="subtext">
              Soft lights, dreamy vibes, little animations, and all my feelings packed into one cute corner of the internet.
            </p>
            <p className="subtext menu-hint">
              Pick a chapter from the menu at the top—only that page shows. No scrolling through everything at once.
            </p>
            <button type="button" className="cta" onClick={() => setActiveSection('timeline')}>
              Start our story
            </button>
          </motion.section>
        );
      case 'timeline':
        return <LoveTimeline />;
      case 'letters':
        return <LoveLetters audioRef={audioRef} />;
      case 'calendar':
        return <SharedCalendar />;
      case 'reasons':
        return <ReasonsLove />;
      case 'gallery':
        return <MediaGallery />;
      case 'playlist':
        return (
          <PlaylistSection currentSrc={currentSrc} onSelectTrack={selectTrack} isPlaying={isPlaying} onPlayPause={toggleMusic} />
        );
      case 'quiz':
        return <QuizzesSection />;
      case 'coupons':
        return <CouponsSection />;
      case 'dreams':
        return <FutureDreams />;
      case 'animation':
        return <LoveAnimation />;
      case 'map':
        return <LoveMap />;
      case 'jar':
        return <MessageJar />;
      case 'secret':
        return <SecretVault />;
      case 'photo':
        return (
          <motion.section
            id="photo"
            className="photo-section glass-card section-block"
            initial="hidden"
            animate="show"
            variants={reveal}
            transition={{ duration: 0.6 }}
          >
            <h2>Your photo</h2>
            <p>The face I think about when my day gets loud.</p>
            <div className="photo-frame">
              <img
                src="/images/friend.jpg"
                alt="Best friend"
                onError={(event) => {
                  event.currentTarget.src = 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=900&q=80';
                }}
              />
            </div>
          </motion.section>
        );
      case 'poems':
        return (
          <motion.section
            id="poems"
            className="poem-section glass-card section-block"
            initial="hidden"
            animate="show"
            variants={reveal}
            transition={{ duration: 0.6 }}
          >
            <h2>Poems for you</h2>
            <p>Swipe the cards—three poems for you.</p>

            <Swiper
              effect={'cards'}
              grabCursor={true}
              modules={[EffectCards, Pagination]}
              pagination={{ clickable: true }}
              className="poem-swiper"
            >
              {poemSlides.map((poem) => (
                <SwiperSlide key={poem.title}>
                  <article className="poem-card">
                    <h3>{poem.title}</h3>
                    <p className="poem-body">{poem.text}</p>
                  </article>
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.section>
        );
      default:
        return null;
    }
  };

  return (
    <main className="romantic-page">
      <audio ref={audioRef} autoPlay playsInline src={currentSrc} />

      <button className="music-fab" onClick={toggleMusic} type="button">
        <FaMusic />
        {isPlaying ? <FaPause /> : <FaPlay />}
        <span>{isPlaying ? 'Pause vibe' : 'Play vibe'}</span>
      </button>

      <SiteNav activeId={activeSection} onNavigate={setActiveSection} />
      {activeSection === 'hero' && <HiddenHeartNotes />}

      <div className="floating-heart heart-1">❤</div>
      <div className="floating-heart heart-2">❤</div>
      <div className="floating-heart heart-3">❤</div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeSection}
          className="section-panel"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          {renderActiveSection()}
        </motion.div>
      </AnimatePresence>
    </main>
  );
}

export default App;
