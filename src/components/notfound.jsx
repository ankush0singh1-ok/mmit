import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css';

const css = `
.nf { background: radial-gradient(circle at 18% 25%, #bcd4ff 0 100px, transparent 260px),
  radial-gradient(circle at 82% 72%, #d9c8ff 0 110px, transparent 280px),
  radial-gradient(circle at 70% 18%, #ffe3b0 0 70px, transparent 220px), #f4f6fb; }
.nf-card { position: relative; overflow: hidden; isolation: isolate; border-radius: 40px;
  background: rgba(255,255,255,.4); border: 1px solid #fff;
  -webkit-backdrop-filter: blur(14px) saturate(1.6); backdrop-filter: blur(14px) saturate(1.6);
  box-shadow: inset 2px 2px 3px #fff, inset -10px -10px 22px rgba(255,255,255,.5), 0 18px 40px rgba(30,40,90,.18); }
.liquid-warp .nf-card { backdrop-filter: url(#liquid-flow) blur(5px) saturate(1.6); }
.nf-card::after { content: ""; position: absolute; inset: -40%; z-index: -1;
  background: radial-gradient(circle, rgba(255,255,255,.95), transparent 30%);
  animation: nf-live 7s ease-in-out infinite alternate; }
@keyframes nf-live { from { transform: translate(-25%,-20%); } to { transform: translate(25%,20%); } }
.nf-code { font-size: clamp(5rem, 22vw, 8rem); font-weight: 800; line-height: 1; color: #1a237e;
  text-shadow: 2px 2px 0 #fff, 0 10px 24px rgba(30,40,90,.25); animation: nf-float 3s ease-in-out infinite alternate; }
@keyframes nf-float { to { transform: translateY(-10px); } }
@media (prefers-reduced-motion: reduce) { .nf-card::after, .nf-code { animation: none; } }
`;

const NotFound = () => {
  return (
    <section className="nf py-5 min-vh-100 d-flex align-items-center">
      <style>{css}</style>
      <div className="container px-4 text-center">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            <div className="nf-card p-4 p-md-5">
              <h1 className="nf-code mb-0">404</h1>
              <h2 className="fw-bold text-dark mt-2 mb-3">Page Not Found</h2>
              <p className="text-muted mb-4">
                Oops! The page you are looking for does not exist, has been removed, or is temporarily unavailable.
              </p>
              <Link to="/" className="btn btn-warning fw-bold px-5 py-3 rounded-pill shadow-sm">
                RETURN TO HOMEPAGE
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NotFound;