import React, { useState, useEffect } from 'react';
import '../App.css';

const carouselImages = [
  "./images/IMG20260501160921.jpg",
  "./images/IMG20260501160816.jpg",
  "./images/IMG20260501160832.jpg",
  "./images/IMG20260501160941.jpg",
  "./images/IMG20260501154503.jpg",
];

const dignitaries = [
  { name: "Shri Yogi Adityanath", title: "Hon'ble Chief Minister of U.P.", image: "./images/CM-G-rhalnghco08zgltygmidemqgd373jwy676vltuuxy0.png" },
  { name: "Shri Ashish Patel", title: "Hon'ble Minister for Technical Education, U.P.", image: "./images/ShriAshishPatel-rhalnghco08zgltygmidemqgd373jwy676vltuuxy0.png" },
  { name: "Dr. M.K. S Sundaram (IAS)", title: "Principal Secretary, Technical Education, U.P.", image: "./images/MKS-Sunda-rm6k7s52tjqjemq7s1eeqfv6jhr1u13vdsq0cv9mjc.png" },
  { name: "Shri Aziz Ahmad", title: "Director, Directorate of Technical Education, U.P.", image: "./images/Shri-Aziz-Ahm-rm6k84czae79lk8gsook4us69i2tm3gdrh7blgriag.png" },
];

const css = `
.hs { background: radial-gradient(circle at 10% 20%, #bcd4ff 0 90px, transparent 240px),
  radial-gradient(circle at 90% 80%, #d9c8ff 0 100px, transparent 260px), #f4f6fb; }
.hs-box { position: relative; overflow: hidden; border-radius: 32px; height: 100%; min-height: clamp(260px, 60vw, 500px); touch-action: pan-y; }
.hs-track { position: absolute; inset: 0; display: flex; transition: transform .7s cubic-bezier(.4,0,.2,1); }
.hs-track img { flex: 0 0 100%; width: 100%; height: 100%; object-fit: cover; }
.hs-glass { background: rgba(255,255,255,.35); border: 1px solid rgba(255,255,255,.85); -webkit-backdrop-filter: blur(12px) saturate(1.6); backdrop-filter: blur(12px) saturate(1.6); box-shadow: inset 2px 2px 3px rgba(255,255,255,.8), 0 10px 26px rgba(0,0,30,.22); }
.hs-arrow { position: absolute; top: 50%; translate: 0 -50%; width: 44px; height: 44px; border-radius: 50%; font-size: 28px; line-height: 1; color: #fff; text-shadow: 0 1px 4px #000; }
.hs-dots { position: absolute; bottom: 14px; left: 50%; translate: -50% 0; display: flex; gap: 8px; padding: 8px 12px; border-radius: 99px; }
.hs-dots button { width: 10px; height: 10px; padding: 0; border: 0; border-radius: 99px; background: rgba(255,255,255,.65); transition: width .3s; }
.hs-dots button.on { width: 28px; background: #fff; }
.hs-side { border-radius: 32px; }
.hs-person { background: rgba(255,255,255,.5); border: 1px solid #fff; border-radius: 99px; box-shadow: inset 1px 1px 2px #fff, 0 4px 12px rgba(30,40,90,.1); }
.hs-person img { width: 64px; height: 64px; flex: 0 0 64px; border-radius: 50%; object-fit: cover; border: 2px solid #fff; }
@media (prefers-reduced-motion: reduce) { .hs-track { transition: none; } }
`;

const HeroSection = () => {
  const [i, setI] = useState(0);
  const [startX, setStartX] = useState(null);
  const total = carouselImages.length;
  const go = (n) => setI((n + total) % total);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => go(i + 1), 4000);
    return () => clearTimeout(t);
  }, [i]);

  return (
    <section className="hs py-4 mb-4">
      <style>{css}</style>
      <div className="container-fluid px-3 px-md-4">
        <div className="row g-4">

          <div className="col-12 col-lg-8">
            <div
              className="hs-box shadow-sm"
              onTouchStart={(e) => setStartX(e.touches[0].clientX)}
              onTouchEnd={(e) => {
                const dx = e.changedTouches[0].clientX - startX;
                if (Math.abs(dx) > 50) go(dx < 0 ? i + 1 : i - 1);
              }}
            >
              <div className="hs-track" style={{ transform: `translateX(-${i * 100}%)` }}>
                {carouselImages.map((src, n) => (
                  <img key={src} src={src} alt={`Campus Slide ${n + 1}`} />
                ))}
              </div>

              <button type="button" className="hs-arrow hs-glass" style={{ left: 12 }} onClick={() => go(i - 1)} aria-label="Previous">‹</button>
              <button type="button" className="hs-arrow hs-glass" style={{ right: 12 }} onClick={() => go(i + 1)} aria-label="Next">›</button>

              <div className="hs-dots hs-glass">
                {carouselImages.map((src, n) => (
                  <button type="button" key={src} className={n === i ? 'on' : ''} onClick={() => go(n)} aria-label={`Slide ${n + 1}`} />
                ))}
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-4">
            <div className="hs-side hs-glass h-100 p-3 d-flex flex-column justify-content-center gap-3">
              {dignitaries.map((p) => (
                <div key={p.name} className="hs-person d-flex align-items-center p-2">
                  <img src={p.image} alt={p.name} />
                  <div className="ms-3 pe-2">
                    <h6 className="fw-bold m-0" style={{ color: '#1a237e' }}>{p.name}</h6>
                    <p className="m-0 mt-1 small text-danger">{p.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
