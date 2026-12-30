import React from 'react';
import '../App.css';

const css = `
.pm-stage { padding: 14px; border-radius: 40px;
  background: radial-gradient(circle at 20% 15%, #bcd4ff 0 50px, transparent 160px),
    radial-gradient(circle at 85% 85%, #d9c8ff 0 60px, transparent 170px); }
.pm-card { position: relative; overflow: hidden; isolation: isolate; max-width: 340px; margin: 0 auto; padding: 14px;
  border-radius: 32px; background: rgba(255,255,255,.35); border: 1px solid #fff;
  -webkit-backdrop-filter: blur(12px) saturate(1.6); backdrop-filter: blur(12px) saturate(1.6);
  box-shadow: inset 2px 2px 3px #fff, inset -8px -8px 18px rgba(255,255,255,.5), 0 14px 34px rgba(30,40,90,.18); }
.liquid-warp .pm-card { backdrop-filter: url(#liquid-flow) blur(4px) saturate(1.6); }
.pm-card::after { content: ""; position: absolute; inset: -40%; z-index: -1;
  background: radial-gradient(circle, rgba(255,255,255,.95), transparent 32%);
  animation: pm-live 7s ease-in-out infinite alternate; }
@keyframes pm-live { from { transform: translate(-25%,-20%); } to { transform: translate(25%,20%); } }
.pm-photo { display: block; width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 22px; }
.pm-name { margin-top: 12px; padding: 12px 8px; border-radius: 20px; background: rgba(255,255,255,.55);
  border: 1px solid #fff; box-shadow: inset 1px 1px 2px #fff; }
@media (prefers-reduced-motion: reduce) { .pm-card::after { animation: none; } }
`;

const PrincipalMessage = () => {
  return (
    <section className="py-5 flux-section-bg">
      <style>{css}</style>
      <div className="container-fluid px-4">
        <div className="flux-card p-4 p-md-5">
          <div className="row align-items-center g-5">

            {/* Photo + name glass card */}
            <div className="col-12 col-lg-4 text-center">
              <div className="pm-stage">
                <div className="pm-card">
                  <img
                    src="./images/principal.png"
                    alt="Shri B. N. Chaudhari - Principal"
                    className="pm-photo"
                  />
                  <div className="pm-name">
                    <h5 className="fw-bold text-dark mb-1">Shri B. N. Chaudhari</h5>
                    <p className="fw-semibold text-dark mb-1">Principal</p>
                    <p className="text-muted small mb-0">Mahamaya Polytechnic of Information Technology, Hariharpur, Gorakhpur, U.P.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Message */}
            <div className="col-12 col-lg-8">
              <div className="d-flex align-items-center mb-4 position-relative z-index-2">
                <div className="flux-icon-box rounded-circle d-flex align-items-center justify-content-center me-3">
                  <svg width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M12 12a1 1 0 0 0 1-1V8.558a1 1 0 0 0-1-1h-1.388c0-.351.021-.703.062-1.054.062-.372.166-.703.31-.992.145-.29.331-.517.559-.683.227-.186.516-.279.868-.279V3c-.579 0-1.085.124-1.52.372a3.322 3.322 0 0 0-1.085.992 4.92 4.92 0 0 0-.62 1.458A7.712 7.712 0 0 0 9 7.558V11a1 1 0 0 0 1 1h2Zm-6 0a1 1 0 0 0 1-1V8.558a1 1 0 0 0-1-1H4.612c0-.351.021-.703.062-1.054.062-.372.166-.703.31-.992.145-.29.331-.517.559-.683.227-.186.516-.279.868-.279V3c-.579 0-1.085.124-1.52.372a3.322 3.322 0 0 0-1.085.992 4.92 4.92 0 0 0-.62 1.458A7.712 7.712 0 0 0 3 7.558V11a1 1 0 0 0 1 1h2Z"/>
                  </svg>
                </div>
                <h2 className="m-0 fw-bold text-dark custom-heading">PRINCIPAL <span className="text-warning">MESSAGE</span></h2>
              </div>

              <div className="position-relative z-index-2">
                <p className="text-muted fs-6 lh-lg mb-4">
                  Welcome to Mahamaya Polytechnic of Information Technology. As a premier educational establishment in the Gorakhpur region, our core focus lies in nurturing human intelligence, creativity, patience, and innovation. We firmly believe that robust technical education is the fundamental building block of national progress.
                </p>
                <p className="text-muted fs-6 lh-lg mb-4">
                  Our primary objective is to empower students with unparalleled knowledge, discernment, and hands-on experience. Through our highly skilled teaching faculty and state-of-the-art facilities—including well-equipped laboratories, a modern computer center, and a comprehensive library—we ensure our students achieve the highest standards in professional skills to succeed in today&apos;s fiercely competitive global industrial and engineering markets.
                </p>
                <p className="text-muted fs-6 lh-lg mb-0">
                  It brings me immense pleasure to welcome you to our institution. I hope that our staff, parents, and students find this digital platform highly informative and useful.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PrincipalMessage;
