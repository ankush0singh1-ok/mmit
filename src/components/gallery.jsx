import React, { useState, useEffect } from 'react';
import '../App.css';

const categories = ['All', 'Campus', 'Events', 'Labs', 'Sports', 'Nature & Flora'];

const css = `
.gl { background: radial-gradient(circle at 10% 10%, #bcd4ff 0 110px, transparent 280px),
  radial-gradient(circle at 90% 45%, #d9c8ff 0 120px, transparent 300px),
  radial-gradient(circle at 25% 85%, #ffe3b0 0 100px, transparent 260px), #f4f6fb; }
.gl-glass { background: rgba(255,255,255,.45); border: 1px solid #fff;
  -webkit-backdrop-filter: blur(12px) saturate(1.6); backdrop-filter: blur(12px) saturate(1.6);
  box-shadow: inset 2px 2px 3px #fff, 0 10px 26px rgba(30,40,90,.15); }
.gl-tabs { border-radius: 32px; max-width: max-content; margin: 0 auto; }
.gl-tab { border: 1px solid transparent; border-radius: 99px; background: none; padding: 9px 18px; font-weight: 600; color: #111736; transition: all .3s; }
.gl-tab.on { background: rgba(255,255,255,.85); border-color: #fff; box-shadow: inset 1px 1px 2px #fff, 0 4px 12px rgba(30,40,90,.22); }
.gl-card { position: relative; overflow: hidden; height: 280px; padding: 8px; border-radius: 32px; transition: transform .35s; animation: gl-in .5s ease-out; }
.gl-card:hover { transform: translateY(-6px); }
.gl-card img { width: 100%; height: 100%; object-fit: cover; border-radius: 24px; }
.gl-card::after { content: ""; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(110deg, transparent 40%, rgba(255,255,255,.35) 50%, transparent 60%); transform: translateX(-100%); transition: transform .7s; }
.gl-card:hover::after { transform: translateX(100%); }
.gl-tag { position: absolute; top: 18px; right: 18px; padding: 6px 12px; border-radius: 99px; font-size: 12px; font-weight: 700; color: #111736; }
.gl-title { position: absolute; left: 18px; right: 18px; bottom: 18px; padding: 10px 16px; border-radius: 20px; color: #111736; }
@keyframes gl-in { from { opacity: 0; translate: 0 20px; } }
@media (prefers-reduced-motion: reduce) { .gl-card { animation: none; } .gl-card::after { display: none; } }
`;

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [filter, setFilter] = useState('All');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const response = await fetch('https://api-pl5i.onrender.com/api/gallery');
        if (response.ok) {
          const data = await response.json();
          setImages(data.reverse());
        }
      } catch (error) {
        console.error("Failed to fetch gallery:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchGallery();
  }, []);

  const filtered = filter === 'All' ? images : images.filter((img) => img.category === filter);

  return (
    <section className="gl py-5 min-vh-100">
      <style>{css}</style>
      <div className="container px-3 px-md-4">

        <div className="text-center mb-4">
          <h1 className="fw-bold text-dark custom-heading">PHOTO <span className="text-warning">GALLERY</span></h1>
          <p className="text-muted">Explore the latest moments, campus facilities, and vibrant student life at MMIT GKP.</p>
        </div>

        <div className="gl-glass gl-tabs d-flex flex-wrap justify-content-center gap-1 p-2 mb-5">
          {categories.map((cat) => (
            <button type="button" key={cat} onClick={() => setFilter(cat)} className={`gl-tab ${filter === cat ? 'on' : ''}`}>
              {cat}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-warning" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : filtered.length === 0 ? (
          <div className="gl-glass p-5 text-center rounded-5">
            <h5 className="text-dark fw-bold">No images found for this category.</h5>
            <p className="text-muted small mb-0">Check back soon for new photos.</p>
          </div>
        ) : (
          <div className="row g-4">
            {filtered.map((img) => (
              <div key={img._id} className="col-12 col-md-6 col-lg-4">
                <div className="gl-card gl-glass">
                  <img src={img.imageUrl} alt={img.title} loading="lazy" />
                  <span className="gl-tag gl-glass">{img.category}</span>
                  <div className="gl-title gl-glass">
                    <h6 className="fw-bold mb-0">{img.title}</h6>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Gallery;