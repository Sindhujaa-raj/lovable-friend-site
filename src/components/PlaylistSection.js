import { playlistTracks } from '../content';

export function PlaylistSection({ currentSrc, onSelectTrack, isPlaying, onPlayPause }) {
  return (
    <section id="playlist" className="glass-card section-block">
      <h2>Our playlist</h2>
      <p className="section-lead">Songs that smell like us. Tap to play—this is our background soundtrack.</p>
      <ul className="playlist-list">
        {playlistTracks.map((t) => (
          <li key={t.id}>
            <button type="button" className={`playlist-row ${currentSrc === t.file ? 'active' : ''}`} onClick={() => onSelectTrack(t.file)}>
              <span className="playlist-title">{t.title}</span>
              <span className="playlist-meta">{currentSrc === t.file && isPlaying ? 'Playing' : 'Play'}</span>
            </button>
          </li>
        ))}
      </ul>
      <button type="button" className="btn-soft playlist-ctrl" onClick={onPlayPause}>
        {isPlaying ? 'Pause' : 'Resume'} current track
      </button>
    </section>
  );
}
