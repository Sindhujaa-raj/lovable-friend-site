export const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'timeline', label: 'Our story' },
  { id: 'letters', label: 'Letters' },
  { id: 'calendar', label: 'Dates' },
  { id: 'reasons', label: 'Reasons' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'playlist', label: 'Playlist' },
  { id: 'quiz', label: 'Quiz' },
  { id: 'coupons', label: 'Coupons' },
  { id: 'dreams', label: 'Dreams' },
  { id: 'animation', label: 'Little gifts' },
  { id: 'map', label: 'Map' },
  { id: 'jar', label: 'Jar' },
  { id: 'secret', label: 'Secret' },
  { id: 'photo', label: 'Photo' },
  { id: 'poems', label: 'Poems' },
];

export function SiteNav({ activeId, onNavigate }) {
  return (
    <nav className="site-nav" aria-label="Sections">
      <div className="site-nav-inner">
        {NAV_LINKS.map((link) => (
          <button
            key={link.id}
            type="button"
            className={`site-nav-link ${activeId === link.id ? 'active' : ''}`}
            onClick={() => onNavigate(link.id)}
            aria-current={activeId === link.id ? 'page' : undefined}
          >
            {link.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
