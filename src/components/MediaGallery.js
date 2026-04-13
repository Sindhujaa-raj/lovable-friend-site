import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css/navigation';
import { galleryCategories } from '../content';

const fallback =
  'https://images.unsplash.com/photo-1529333166437-7750a6dd9a70?auto=format&fit=crop&w=900&q=80';

export function MediaGallery() {
  const [cat, setCat] = useState(galleryCategories[0]?.id || '');

  const active = galleryCategories.find((c) => c.id === cat) || galleryCategories[0];
  const items = active?.items || [];

  return (
    <section id="gallery" className="glass-card section-block">
      <h2>Photo & video gallery</h2>
      <p className="section-lead">Moments from our camera roll—swipe and stay a little longer on the good ones.</p>
      <div className="gallery-tabs">
        {galleryCategories.map((c) => (
          <button key={c.id} type="button" className={`gallery-tab ${cat === c.id ? 'active' : ''}`} onClick={() => setCat(c.id)}>
            {c.label}
          </button>
        ))}
      </div>
      <Swiper modules={[Navigation, Pagination]} navigation pagination={{ clickable: true }} className="gallery-swiper" spaceBetween={14}>
        {items.map((item, i) => (
          <SwiperSlide key={`${active.id}-${i}`}>
            <figure className="gallery-slide">
              {item.type === 'video' ? (
                <video className="gallery-media" controls playsInline src={item.src}>
                  <track kind="captions" />
                </video>
              ) : (
                <img
                  className="gallery-media"
                  src={item.src}
                  alt={item.caption}
                  onError={(e) => {
                    e.currentTarget.src = fallback;
                  }}
                />
              )}
              <figcaption>{item.caption}</figcaption>
            </figure>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
