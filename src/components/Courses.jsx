import React from 'react';
import '../App.css';

const courses = [
  { name: 'Computer Science and Engineering (CS)', first: 355, lateral: 389 },
  { name: 'Information Technology (IT)', first: 356, lateral: 390 },
  { name: 'Electronics Engineering', first: 330, lateral: 380 },
];

const css = `
.cr { background: radial-gradient(circle at 12% 15%, #bcd4ff 0 100px, transparent 260px),
  radial-gradient(circle at 88% 55%, #d9c8ff 0 110px, transparent 270px),
  radial-gradient(circle at 25% 92%, #ffe3b0 0 90px, transparent 250px), #f4f6fb; }
.cr-card { position: relative; overflow: hidden; isolation: isolate; border-radius: 32px;
  background: rgba(255,255,255,.35); border: 1px solid #fff;
  -webkit-backdrop-filter: blur(14px) saturate(1.6); backdrop-filter: blur(14px) saturate(1.6);
  box-shadow: inset 2px 2px 3px #fff, inset -10px -10px 22px rgba(255,255,255,.5), 0 14px 34px rgba(30,40,90,.15); }
.cr-card::after { content: ""; position: absolute; inset: -40%; z-index: -1;
  background: radial-gradient(circle, rgba(255,255,255,.9), transparent 28%);
  animation: cr-live 8s ease-in-out infinite alternate; }
@keyframes cr-live { from { transform: translate(-25%,-18%); } to { transform: translate(25%,18%); } }
@media (min-width: 992px) {
  .liquid-warp .cr-card { backdrop-filter: url(#liquid-flow) blur(4px) saturate(1.6); }
}
.cr-item { background: rgba(255,255,255,.45); border: 1px solid #fff; border-radius: 22px;
  box-shadow: inset 1px 1px 2px #fff, 0 6px 16px rgba(30,40,90,.1); transition: transform .3s; }
.cr-item:hover { transform: translateY(-3px); }
@media (prefers-reduced-motion: reduce) { .cr-card::after { animation: none; } }
`;

const Courses = () => {
  return (
    <section className="py-5 cr">
      <style>{css}</style>
      <div className="container-fluid px-3 px-md-4">
        <div className="cr-card p-3 p-md-5">

          <div className="d-flex align-items-center mb-4">
            <div className="flux-icon-box rounded-circle d-flex align-items-center justify-content-center me-3">
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                <path d="M8 2.153l5.854 2.89a.5.5 0 0 1 0 .898L8 8.83l-5.854-2.89a.5.5 0 0 1 0-.898L8 2.153z"/>
                <path d="M7.657 9.77a.5.5 0 0 0 .686 0l5.157-2.545v4.296c0 .248-.124.478-.332.617l-4.5 3a.5.5 0 0 1-.555 0l-4.5-3A.75.75 0 0 1 3 11.52V7.225l5.157 2.545z"/>
              </svg>
            </div>
            <h2 className="m-0 fw-bold text-dark custom-heading">ACADEMIC <span className="text-warning">COURSES</span></h2>
          </div>

          <p className="text-muted fs-6 lh-lg mb-4">
            At Mahamaya Polytechnic of Information Technology, we offer industry-aligned diploma programs designed to transform aspiring students into skilled technocrats. Admissions are available for regular 3-year programs as well as lateral entry.
          </p>

          <div className="row g-3 mb-4">
            {courses.map((c) => (
              <div key={c.name} className="col-12 col-lg-4">
                <div className="cr-item p-3 h-100">
                  <h5 className="fw-bold text-dark mb-3">{c.name}</h5>
                  <div className="ps-3 border-start border-warning border-3">
                    <p className="mb-1 text-muted small"><strong>First Year (Regular):</strong> BTEUP Branch Code {c.first}</p>
                    <p className="mb-0 text-muted small"><strong>Second Year (Lateral Entry):</strong> BTEUP Branch Code {c.lateral}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-muted small border-top pt-4 mb-0">
            * All courses are approved by AICTE and affiliated with BTEUP, Lucknow. Practical labs and modern computer centers are available for all branches.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Courses;
