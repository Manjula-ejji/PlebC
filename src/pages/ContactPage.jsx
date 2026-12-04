import { useState } from 'react';
import { usePageAnimations } from '../hooks/usePageAnimations';

export default function ContactPage() {
  usePageAnimations([]);
  const [subEmail, setSubEmail] = useState('');
  const [subStatus, setSubStatus] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    const trimmed = subEmail.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setSubStatus('error');
      return;
    }
    try {
      const saved = JSON.parse(localStorage.getItem('plebc_subscribers') || '[]');
      if (!saved.includes(trimmed)) {
        saved.push(trimmed);
        localStorage.setItem('plebc_subscribers', JSON.stringify(saved));
      }
    } catch {
      // ignore storage errors
    }
    setSubStatus('success');
    setSubEmail('');
  };

  return (
    <main>
      <section className="home-contact contact-page" aria-labelledby="contact-page-heading">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">Get in touch</p>
            <h1 id="contact-page-heading" className="contact-page-title">
              Contact <em>Us.</em>
            </h1>
          </div>

          <div className="home-contact-grid">
            <div className="card home-contact-card">
              <h3>PlebC Innovations Pvt Ltd</h3>
              <p className="home-contact-line">
                Tel: <a href="tel:+919502448850">+91-9502448850</a>
              </p>
              <p className="home-contact-line">
                Email: <a href="mailto:admin@plebc.com">admin@plebc.com</a>
              </p>
              <div className="home-contact-address">
                <p>Address:</p>
                <p>Plot no. 1234, Venkata Ramana Colony,</p>
                <p>Kukatpally, Hyderabad, Telangana</p>
                <p>500085</p>
              </div>
              <div className="home-contact-map">
                <iframe
                  title="PlebC Innovations Pvt Ltd Location"
                  src="https://maps.google.com/maps?q=PlebC%20Innovations%20Pvt.%20Ltd.,%20Plot%20no.%201234,%20Venkata%20Ramana%20Colony,%20Kukatpally,%20Hyderabad,%20Telangana%20500085&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>

            <div className="card home-contact-card">
              <p className="eyebrow">Subscribe</p>
              <h3>Stay updated</h3>
              <p className="home-contact-sub-text">
                Sign up to receive PlebC news and updates.
              </p>
              <form className="home-contact-form" onSubmit={handleSubscribe} noValidate>
                <label htmlFor="contact-subscribe-email" className="home-contact-label">
                  Email *
                </label>
                <div className="home-contact-input-row">
                  <input
                    id="contact-subscribe-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={subEmail}
                    onChange={(e) => {
                      setSubEmail(e.target.value);
                      if (subStatus) setSubStatus('');
                    }}
                    aria-label="Email"
                  />
                  <button type="submit">Subscribe</button>
                </div>
                {subStatus === 'success' && (
                  <p className="home-contact-feedback is-success" role="status">
                    Thanks for subscribing!
                  </p>
                )}
                {subStatus === 'error' && (
                  <p className="home-contact-feedback is-error" role="alert">
                    Please enter a valid email address.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
