import { Link } from 'react-router-dom';
import HeroOpener from '../components/HeroOpener';
import { usePageAnimations } from '../hooks/usePageAnimations';

const JOURNEY_STEPS = [
  {
    date: 'Jan 2022',
    title: 'The problem, validated',
    desc: 'We confirmed the access gap and designed our solution.',
    img: '/assets/validated.webp',
  },
  {
    date: 'Sep 2022',
    title: 'First human validation',
    desc: 'Probe movements validated with a human volunteer.',
    img: '/assets/validation.webp',
  },
  {
    date: 'Sep 2023',
    title: 'Minimum usable prototype',
    desc: 'A gantry with a three-link robotic arm.',
    img: '/assets/prototype.webp',
  },
  {
    date: 'Dec 2023',
    title: 'First remote operation',
    desc: 'The system was operated remotely from Aruna Diagnostics.',
    img: '/assets/first-remote.webp',
  },
  {
    date: 'Feb 2024',
    title: 'Top 5 at BioAsia 2024',
    desc: 'Recognised among the top five startups. Later, in Dec 2024, a Top 5 HealthTech Startup at the Healthcare Summit.',
    img: '/assets/bioasia.webp',
  },
  {
    date: 'Sep – Oct 2025',
    title: 'Partners come on board',
    desc: 'MOU with Xe Radiology Canada Ltd and a Letter of Intent from Ankura Hospitals.',
    img: '/assets/partners-join.webp',
    fit: true,
  },
  {
    date: 'Oct 2025',
    title: 'Patent granted',
    desc: 'Indian Patent No. 572674, “An Ultrasound Imaging System”.',
    img: '/assets/seal-patent.webp',
    fit: true,
  },
  {
    date: 'Nov 2025',
    title: 'CDSCO test licence',
    desc: 'Licence in Form MD-13 granted for our device.',
    img: '/assets/md13-badge.webp',
    fit: true,
  },
  {
    date: 'Jul 2026',
    title: 'Long-distance remote testing',
    desc: 'Radiologists at AIIMS Bhopal scanned through TORUS located at IITI Drishti CPS Foundation, IIT Indore.',
    img: '/assets/remote-test.webp',
    now: true,
  },
];

const PARTNERS = [
  { src: '/assets/logo-p5.webp', alt: 'BIRAC', w: 114, h: 90 },
  { src: '/assets/logo-p1.webp', alt: 'IITI Drishti CPS Foundation', w: 114, h: 90 },
  { src: '/assets/logo-p3.webp', alt: 'Atal Incubation Centre, Banasthali Vidyapith', w: 164, h: 42 },
  { src: '/assets/logo-p2.webp', alt: 'SRiX', w: 164, h: 44 },
  { src: '/assets/logo-p4.webp', alt: 'University of Hyderabad ASPIRE', w: 164, h: 59 },
  { src: '/assets/logo-p6.webp', alt: 'AIIMS', w: 78, h: 90 },
  { src: '/assets/logo-p8.webp', alt: 'IKP', w: 90, h: 90 },
  { src: '/assets/logo-p10.webp', alt: 'Atal Incubation Centre, CCMB', w: 164, h: 52 },
  { src: '/assets/logo-p7.webp', alt: 'IIT Hyderabad', w: 164, h: 43 },
  { src: '/assets/logo-p9.webp', alt: 'FORGE', w: 164, h: 67 },
  { src: '/assets/logo-p11.webp', alt: 'MSME', w: 164, h: 59 },
];

export default function HomePage() {
  usePageAnimations([]);

  return (
    <main>
      <HeroOpener />

      <section>
        <div className="wrap">
          <div className="head rv">
            <p className="eyebrow">What we are solving</p>
            <h2>
              The gap is not only radiologists. <em>It is distance.</em>
            </h2>
            <p className="lead">
              Ultrasound guides pregnancy, cancer and cardiac care, yet the
              person who can perform it is often far away.
            </p>
          </div>
          <div className="grid">
            <article className="card rv" style={{ '--d': '0.0s' }}>
              <div className="num" data-count="2" data-suffix=" in 3">
                2 in 3
              </div>
              <p>people worldwide have no access to ultrasound services.</p>
            </article>
            <article className="card rv" style={{ '--d': '0.12s' }}>
              <div className="num" data-count="80" data-suffix="%">
                80%
              </div>
              <p>
                of radiologists live in urban areas, and a traditional scan
                needs one on site.
              </p>
            </article>
            <article className="card rv" style={{ '--d': '0.24s' }}>
              <div className="num" data-count="45" data-suffix=" km">
                45 km
              </div>
              <p>
                is the average distance travelled for an ultrasound by rural
                patients.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--lilac)' }}>
        <div className="wrap split">
          <div className="rv">
            <p className="eyebrow">Our answer</p>
            <h2>
              One radiologist, <em>many centres.</em>
            </h2>
            <p className="lead">
              The radiologist moves a handheld controller. A robotic arm at the
              health centre follows, while a local health worker looks after the
              patient. Live images travel back in real time.
            </p>
            <div className="btns">
              <Link className="btn" to="/torus">
                See how it works
              </Link>
            </div>
          </div>
          <img
            src="/assets/doctor.webp"
            alt="Radiologist operating TORUS from the radiologist station"
            className="shot rv"
          />
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="head rv">
            <p className="eyebrow">What we have today</p>
            <h2>
              Protected, licensed <em>and tested.</em>
            </h2>
          </div>
          <div
            className="grid"
            style={{
              gridTemplateColumns:
                'repeat(auto-fit, minmax(min(420px, 100%), 1fr))',
            }}
          >
            <article className="card rv" style={{ '--d': '0.0s' }}>
              <div className="proof">
                <img src="/assets/seal-patent.webp" alt="Patent granted" />
                <div>
                  <h3>Patent granted</h3>
                  <p>
                    <b>No. 572674</b>, granted 27 October 2025
                    <br />
                    “An Ultrasound Imaging System”
                  </p>
                </div>
              </div>
            </article>
            <article className="card rv" style={{ '--d': '0.12s' }}>
              <div className="proof">
                <img src="/assets/seal-md13.webp" alt="CDSCO MD-13" />
                <div>
                  <h3>Test licence received</h3>
                  <p>
                    <b>CDSCO Form MD-13</b>, November 2025
                    <br />
                    Permits manufacture of the device for testing and
                    evaluation.
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="journey" style={{ paddingTop: '20px' }}>
        <div className="wrap">
          <div className="head rv">
            <p className="eyebrow">Our path</p>
            <h2>
              From an idea <em>to a working system.</em>
            </h2>
          </div>
          <div className="line">
            <i />
            {JOURNEY_STEPS.map((step, idx) => (
              <div key={idx} className={`step${step.now ? ' now' : ''}`}>
                <div className="card rv">
                  <div>
                    <span className="pill">{step.date}</span>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </div>
                  <img
                    src={step.img}
                    alt={step.title}
                    className={step.fit ? 'fit' : ''}
                    loading="lazy"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="head rv">
            <p className="eyebrow">Support and collaborations</p>
            <h2>
              Built with <em>good company.</em>
            </h2>
          </div>
          <ul className="partners rv">
            {PARTNERS.map((p, idx) => (
              <li key={idx}>
                <img src={p.src} alt={p.alt} width={p.w} height={p.h} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
