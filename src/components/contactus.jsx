import React, { useState } from 'react';
import '../App.css';

const css = `
.ct { background: radial-gradient(circle at 10% 15%, #bcd4ff 0 110px, transparent 280px),
  radial-gradient(circle at 90% 55%, #d9c8ff 0 120px, transparent 300px),
  radial-gradient(circle at 30% 90%, #ffe3b0 0 100px, transparent 260px), #f4f6fb; }
.ct-card { position: relative; overflow: hidden; isolation: isolate; border-radius: 32px;
  background: rgba(255,255,255,.4); border: 1px solid #fff;
  -webkit-backdrop-filter: blur(14px) saturate(1.6); backdrop-filter: blur(14px) saturate(1.6);
  box-shadow: inset 2px 2px 3px #fff, inset -10px -10px 22px rgba(255,255,255,.5), 0 14px 34px rgba(30,40,90,.15); }
.ct-card::after { content: ""; position: absolute; inset: -40%; z-index: -1; pointer-events: none;
  background: radial-gradient(circle, rgba(255,255,255,.9), transparent 28%);
  animation: ct-live 8s ease-in-out infinite alternate; }
@keyframes ct-live { from { transform: translate(-25%,-18%); } to { transform: translate(25%,18%); } }
.ct-row { background: rgba(255,255,255,.45); border: 1px solid #fff; border-radius: 24px; box-shadow: inset 1px 1px 2px #fff, 0 6px 16px rgba(30,40,90,.08); }
.ct-icon { width: 50px; height: 50px; flex: 0 0 50px; background: linear-gradient(135deg, #002060, #0040a0); box-shadow: inset 2px 2px 3px rgba(255,255,255,.6); }
.ct .form-control { background-color: rgba(255,255,255,.55); border: 1px solid #fff; border-radius: 18px; box-shadow: inset 1px 1px 3px rgba(30,40,90,.12); }
@media (prefers-reduced-motion: reduce) { .ct-card::after { animation: none; } }
`;

const details = [
  {
    title: 'Campus Location',
    lines: ['Mahamaya Polytechnic of Information Technology', 'Hariharpur, Gorakhpur', 'Uttar Pradesh, India'],
    icon: <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" />,
  },
  {
    title: 'Email Support',
    lines: ['info@mmitgkp.ac.in', 'admin@mmitgkp.ac.in'],
    icon: <path d="M.05 3.555A2 2 0 0 1 2 2h12a2 2 0 0 1 1.95 1.555L8 8.414.05 3.555ZM0 4.697v7.104l5.803-3.558L0 4.697ZM6.761 8.83l-6.57 4.027A2 2 0 0 0 2 14h12a2 2 0 0 0 1.808-1.144l-6.57-4.027L8 9.586l-1.239-.757Zm3.436-.586L16 11.801V4.697l-5.803 3.546Z" />,
  },
  {
    title: 'Phone',
    lines: ['+91 730 XXXX 544', 'Mon-Fri, 9:00 AM - 5:00 PM'],
    icon: <path fillRule="evenodd" d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.678.678 0 0 0 .178.643l2.457 2.457a.678.678 0 0 0 .644.178l2.189-.547a1.745 1.745 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.634 18.634 0 0 1-7.01-4.42 18.634 18.634 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877L1.885.511z" />,
  },
];

const empty = { name: '', email: '', subject: '', message: '' };

const ContactUs = () => {
  const [formData, setFormData] = useState(empty);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setFormData(empty);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const field = (name, label, placeholder, type = 'text') => (
    <>
      <label className="form-label text-muted fw-bold small">{label}</label>
      <input type={type} name={name} className="form-control p-3" placeholder={placeholder} value={formData[name]} onChange={handleChange} required />
    </>
  );

  return (
    <section className="ct py-5 min-vh-100 d-flex align-items-center">
      <style>{css}</style>
      <div className="container px-3 px-md-4">

        <div className="text-center mb-5">
          <div className="badge bg-danger mb-3 px-3 py-2 rounded-pill shadow-sm">Get In Touch</div>
          <h1 className="fw-bold text-dark custom-heading m-0">CONTACT <span className="text-warning">US</span></h1>
          <p className="text-muted mt-2">We are here to help and answer any questions you might have.</p>
        </div>

        <div className="row g-4">
          <div className="col-12 col-lg-5">
            <div className="ct-card h-100 p-3 p-md-5 d-flex flex-column justify-content-center gap-3">
              <h4 className="fw-bold text-dark border-bottom pb-3">Institute Details</h4>
              {details.map((d) => (
                <div key={d.title} className="ct-row d-flex align-items-start p-3">
                  <div className="ct-icon rounded-circle d-flex align-items-center justify-content-center me-3">
                    <svg width="24" height="24" fill="white" viewBox="0 0 16 16">{d.icon}</svg>
                  </div>
                  <div>
                    <h6 className="fw-bold text-dark mb-1">{d.title}</h6>
                    {d.lines.map((l) => <p key={l} className="text-muted small mb-0">{l}</p>)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="col-12 col-lg-7">
            <div className="ct-card h-100 p-4 p-md-5">
              <h4 className="fw-bold text-dark mb-4">Send us a Message</h4>
              {isSubmitted && (
                <div className="alert alert-success py-2 text-center small" role="alert">
                  Thank you! Your message has been sent successfully. We will get back to you soon.
                </div>
              )}
              <form onSubmit={handleSubmit}>
                <div className="row g-3 mb-3">
                  <div className="col-md-6">{field('name', 'Full Name', 'Your Name')}</div>
                  <div className="col-md-6">{field('email', 'Email Address', 'name@example.com', 'email')}</div>
                </div>
                <div className="mb-3">{field('subject', 'Subject', 'How can we help you?')}</div>
                <label className="form-label text-muted fw-bold small">Message</label>
                <textarea name="message" className="form-control p-3 mb-4" placeholder="Write your message here..." rows="5" value={formData.message} onChange={handleChange} required></textarea>
                <button type="submit" className="btn btn-warning w-100 fw-bold py-3 rounded-pill shadow-sm">SEND MESSAGE</button>
              </form>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ContactUs;