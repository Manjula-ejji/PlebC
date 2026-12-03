import { useState } from 'react';
import { usePageAnimations } from '../hooks/usePageAnimations';

export default function TorusPage() {
  const [activeTab, setActiveTab] = useState('doc');
  usePageAnimations([activeTab]);

  return (
    <main>
      <section className="dark hero">
        <div className="wrap split">
          <div className="rv">
            <p className="eyebrow">Tele-operated robotic ultrasound system</p>
            <h1 style={{ fontSize: 'clamp(3.6rem, 11vw, 8.5rem)', letterSpacing: '0.02em' }}>
              TORUS
            </h1>
            <p className="lead">
              Making ultrasound accessible to the last citizen of the country.
            </p>
            <div className="btns">
              <a className="btn" href="#how">
                How it works
              </a>
            </div>
          </div>
          <div className="stage rv">
            <span className="ring" />
            <span className="ring" />
            <img
              className="hover"
              src="/torus-assets/torus-2.webp"
              alt="TORUS tele-operated robotic ultrasound system"
            />
          </div>
        </div>
      </section>

      <section id="how">
        <div className="wrap">
          <div className="head rv">
            <p className="eyebrow">How it works</p>
            <h2>
              The radiologist is far. <em>The scan is not.</em>
            </h2>
            <p className="lead">
              The radiologist controls the probe, watches live images and talks
              with the patient during the examination.
            </p>
          </div>
          <a
            className="film rv"
            href="https://www.youtube.com/channel/UCyJLqqG_c4hp0dDg42XHxUQ"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/torus-assets/torus-3.webp"
              alt="Radiologist station and patient station during an abdominal scan"
            />
            <span>▶ Watch on YouTube</span>
          </a>
          <div className="flow rv">
            <div className="card">
              <h3>Doctor station</h3>
              <p>The radiologist scans with familiar hand motions.</p>
            </div>
            <div className="link">
              <b>Real-time link</b>
            </div>
            <div className="card">
              <h3>Patient station</h3>
              <p>The robotic arm follows, with a health worker assisting.</p>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: '#fff' }}>
        <div className="wrap">
          <div className="head rv">
            <p className="eyebrow">Inside the system</p>
            <h2>
              Two stations, <em>one examination.</em>
            </h2>
          </div>
          <div className="tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'doc'}
              aria-controls="doc"
              onClick={() => setActiveTab('doc')}
            >
              Radiologist station
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'pat'}
              aria-controls="pat"
              onClick={() => setActiveTab('pat')}
            >
              Patient station
            </button>
          </div>

          <div className="panel" id="doc" role="tabpanel" hidden={activeTab !== 'doc'}>
            <div>
              <img
                src="/torus-assets/torus-4.webp"
                alt="Radiologist station in use"
                className="shot"
              />
              <p className="lead">
                Used by the radiologist, from a different location.
              </p>
            </div>
            <ul className="parts">
              <li>
                <div>
                  <b>Phantom probe</b>
                  <span>
                    Captures the radiologist’s hand movements and pressure input.
                  </span>
                </div>
              </li>
              <li>
                <div>
                  <b>Joystick</b>
                  <span>Moves the probe across the patient’s body.</span>
                </div>
              </li>
              <li>
                <div>
                  <b>Ultrasound controls</b>
                  <span>Remote access to machine settings.</span>
                </div>
              </li>
              <li>
                <div>
                  <b>Live displays</b>
                  <span>
                    Scan images, probe position and camera feed in real time.
                  </span>
                </div>
              </li>
            </ul>
          </div>

          <div className="panel" id="pat" role="tabpanel" hidden={activeTab !== 'pat'}>
            <div>
              <img
                src="/torus-assets/torus-5.webp"
                alt="Patient station in use"
                className="shot"
              />
              <p className="lead">
                Installed at the local diagnostic centre. A healthcare worker
                positions and prepares the patient.
              </p>
            </div>
            <ul className="parts">
              <li>
                <div>
                  <b>6-DOF robotic arm</b>
                  <span>Precise probe positioning and movement.</span>
                </div>
              </li>
              <li>
                <div>
                  <b>Ultrasound probe</b>
                  <span>Performs the examination.</span>
                </div>
              </li>
              <li>
                <div>
                  <b>Pressure actuator and sensor</b>
                  <span>Applies and measures probe pressure safely.</span>
                </div>
              </li>
              <li>
                <div>
                  <b>Camera and sensors</b>
                  <span>Real-time monitoring and scanning accuracy.</span>
                </div>
              </li>
              <li>
                <div>
                  <b>Emergency control and power system</b>
                  <span>Supports patient safety.</span>
                </div>
              </li>
            </ul>
          </div>

          <div className="card proof patent rv">
            <img src="/torus-assets/torus-6.webp" alt="Patent granted" />
            <div>
              <h3>Patented technology</h3>
              <p>
                Indian Patent No. 572674, “An Ultrasound Imaging System”,
                granted 27 October 2025.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--lilac)' }}>
        <div className="wrap">
          <div className="head rv">
            <p className="eyebrow">Beyond remote ultrasound</p>
            <h2>
              Potential <em>applications.</em>
            </h2>
            <p className="lead">
              Areas for further exploration in remote care and clinical
              training.
            </p>
          </div>
          <div className="grid">
            <article className="card tile rv" style={{ '--d': '0.0s' }}>
              <img src="/torus-assets/torus-7.webp" alt="Interventional radiology" loading="lazy" />
              <h3>Interventional radiology</h3>
            </article>
            <article className="card tile rv" style={{ '--d': '0.12s' }}>
              <img
                src="/torus-assets/torus-8.webp"
                alt="Remote patient monitoring and assessment"
                loading="lazy"
              />
              <h3>Remote patient monitoring and assessment</h3>
            </article>
            <article className="card tile rv" style={{ '--d': '0.24s' }}>
              <img src="/torus-assets/torus-9.webp" alt="Tele-rehabilitation" loading="lazy" />
              <h3>Tele-rehabilitation</h3>
            </article>
            <article className="card tile rv" style={{ '--d': '0.0s' }}>
              <img src="/torus-assets/torus-10.webp" alt="Training and simulation" loading="lazy" />
              <h3>Training and simulation</h3>
            </article>
            <article className="card tile rv" style={{ '--d': '0.12s' }}>
              <img src="/torus-assets/torus-11.webp" alt="Biopsy procedures" loading="lazy" />
              <h3>Biopsy procedures</h3>
            </article>
            <article className="card tile rv" style={{ '--d': '0.24s' }}>
              <img src="/torus-assets/torus-12.webp" alt="Tele-examination" loading="lazy" />
              <h3>Tele-examination</h3>
            </article>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="head rv">
            <p className="eyebrow">Who benefits</p>
            <h2>
              Value for <em>everyone in the room.</em>
            </h2>
          </div>
          <div className="grid">
            <article className="card who rv" style={{ '--d': '0.0s' }}>
              <span className="pill">Wider reach, less travel</span>
              <h3>Radiologists</h3>
              <ul>
                <li>Serve several healthcare facilities from one workstation</li>
                <li>Plan examinations around clinical demand</li>
                <li>Work with on-site staff during each scan</li>
              </ul>
            </article>
            <article className="card who rv" style={{ '--d': '0.12s' }}>
              <span className="pill">Care closer to home</span>
              <h3>Patients</h3>
              <ul>
                <li>Specialist-led ultrasound at a nearby facility</li>
                <li>Less travel, cost and referral to distant hospitals</li>
                <li>Earlier diagnosis and easier follow-up scans</li>
              </ul>
            </article>
            <article className="card who rv" style={{ '--d': '0.24s' }}>
              <span className="pill">More services, same place</span>
              <h3>Diagnostic centres</h3>
              <ul>
                <li>No full-time on-site radiologist needed</li>
                <li>Offer ultrasound in underserved areas</li>
                <li>Make better use of equipment and grow revenue</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="intro-band">
        <div className="wrap split">
          <div className="rv">
            <p className="eyebrow">TORUS</p>
            <h2>
              Bringing expert ultrasound care <em>anywhere.</em>
            </h2>
          </div>
          <div className="rv">
            <p className="lead">
              TORUS connects patients at local diagnostic centres with
              radiologists in other locations, making expert ultrasound more
              accessible in rural and underserved areas.
            </p>
            <ul className="tags">
              <li>Remote expertise</li>
              <li>Real-time imaging</li>
              <li>Connected healthcare</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
