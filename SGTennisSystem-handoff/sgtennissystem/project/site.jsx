// SGTennisSystem — main site components.
// Hi-fi build based on selected wireframe variants.

const Logo = ({ word = true }) => (
  <a href="#top" className="logo" aria-label="SGTennisSystem · Home">
    <span className="logo__mark"><span>S</span><span>G</span></span>
    {word && <span className="logo__word">SGTENNISSYSTEM</span>}
  </a>
);

// ─── NAV ─────────────────────────────────────────────────────────
const Nav = () => {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <nav className={'nav' + (scrolled ? ' is-scrolled' : '')}>
      <Logo />
      <div className="nav__links">
        <a href="#method">Method</a>
        <a href="#programs">Programs</a>
        <a href="#stories">Stories</a>
        <a href="#team">Team</a>
        <a href="#pricing">Pricing</a>
      </div>
      <div className="nav__cta">
        <a href="#contact" className="btn btn--primary btn--sm">
          Join the System <span className="arrow">→</span>
        </a>
      </div>
    </nav>
  );
};

// ─── HERO ────────────────────────────────────────────────────────
const Hero = () => (
  <section id="top" className="hero hero__on-ink ink-section" data-screen-label="01 Hero">
    <div className="hero__bg" />

    <div className="hero__corner hero__corner--tl">
      <div>SGTennisSystem</div>
      <div style={{ opacity: 0.6, marginTop: 6 }}>Issue №01 · 2025</div>
    </div>
    <div className="hero__corner hero__corner--tr">
      <div>Barcelona · Spain</div>
      <div style={{ opacity: 0.6, marginTop: 6 }}>41°23'N 2°11'E</div>
    </div>

    <div className="hero__meta">
      <span className="hero__meta-dot" />
      <span className="eyebrow">Now Enrolling · Class of '26</span>
    </div>

    <h1 className="display hero__title">
      <span className="hero__title-line">The System</span>
      <span className="hero__title-line"><span className="accent">behind</span> the Game.</span>
    </h1>

    <p className="hero__sub">
      A structured tennis development system for young athletes aged 6&nbsp;to&nbsp;16. Built by coaches, designed for parents, made for the next generation of competitors — based in Barcelona.
    </p>

    <div className="hero__ctas">
      <a href="#contact" className="btn btn--primary btn--lg">
        Get Started <span className="arrow">→</span>
      </a>
      <a href="#programs" className="btn btn--outline btn--lg">Explore Programs</a>
    </div>

    <div className="hero__stats">
      <div className="hero__stat">
        <span className="num">6 <span className="small">—</span> 16</span>
        <span className="lbl">Age Range</span>
      </div>
      <div className="hero__stat">
        <span className="num">04</span>
        <span className="lbl">Stages</span>
      </div>
      <div className="hero__stat">
        <span className="num">12<span className="small">:1</span></span>
        <span className="lbl">Athlete : Coach</span>
      </div>
      <div className="hero__stat">
        <span className="num">BCN</span>
        <span className="lbl">Based in</span>
      </div>
    </div>

    <div className="hero__corner hero__corner--bl">
      <div className="hero__scroll">
        <div className="hero__scroll-line" />
        <span>Scroll</span>
      </div>
    </div>
    <div className="hero__corner hero__corner--br">
      <span>Est. 2025</span>
      <span style={{ opacity: 0.4 }}>·</span>
      <span>v 1.0</span>
    </div>
  </section>
);

// ─── MARQUEE ─────────────────────────────────────────────────────
const Marquee = () => {
  const items = [
    'Structured Progression', 'Individual Development', 'Physical Training',
    'Competition Mindset', 'Video Analysis', 'Tournament Prep',
    'Mental Coaching', 'Court · Conditioning · Character',
  ];
  return (
    <div className="marquee ink-section" aria-hidden="true">
      <div className="marquee__track">
        <span>{items.map((t, i) => <span key={i}>{t}</span>)}</span>
        <span>{items.map((t, i) => <span key={'b' + i}>{t}</span>)}</span>
      </div>
    </div>
  );
};

// ─── ABOUT / METHOD ──────────────────────────────────────────────
const PILLARS = [
  ['Structured Progression', 'Clear, age-appropriate stages from first racket to competition. Every athlete knows where they are and what comes next.', 'Method'],
  ['Individual Development', 'Tailored plans built around each athlete\'s strengths, pace, and goals — never one-size-fits-all training.', 'Personal'],
  ['Physical Training', 'Movement, conditioning, and injury prevention built into every block. Tennis is a body sport before it is a racket sport.', 'Body'],
  ['Competition Mindset', 'Mental routines, focus practice, and tournament readiness — the side of the game most academies skip.', 'Mind'],
];

const About = () => (
  <section id="method" className="section section--paper" data-screen-label="02 Method">
    <div className="container">
      <div className="about__head reveal">
        <div className="section-mark">02 / The Method</div>
      </div>

      <div className="about__grid">
        <div className="about__sticky reveal">
          <span className="eyebrow eyebrow--accent">Foundations</span>
          <h2 className="h1 about__title">
            Four pillars.<br /><span className="accent">One</span> system.
          </h2>
          <p className="about__intro">
            Every athlete in our program — from first contact to first ranking — is built on the same foundation. No shortcuts, no improvisation, just a repeatable method.
          </p>
        </div>

        <div>
          {PILLARS.map(([t, d, tag], i) => (
            <div key={i} className="pillar reveal">
              <div className="pillar__num">{String(i + 1).padStart(2, '0')}</div>
              <div className="pillar__body">
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
              <div className="pillar__tag">/ {tag}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

// ─── PROGRAMS ────────────────────────────────────────────────────
const PROGRAMS = [
  ['Discovery', '6', '8', [
    'First contact with racket & ball',
    'Coordination & playful learning',
    'Group sessions, 2× weekly',
    'Termly family showcase',
  ]],
  ['Foundation', '9', '11', [
    'Stroke fundamentals & repetition',
    'Footwork & game introduction',
    'Group + light individual mix',
    'First friendly tournaments',
  ]],
  ['Development', '12', '14', [
    'Technical refinement',
    'Tactical play & match practice',
    'Structured physical conditioning',
    'Regional tournament circuit',
  ]],
  ['Performance', '15', '16', [
    'Individual training plans',
    'Weekly video review',
    'Mental coaching & ranking goals',
    'National & ITF competition',
  ]],
];

const Programs = () => (
  <section id="programs" className="section section--ink ink-section" data-screen-label="03 Programs">
    <div className="container">
      <div className="programs__head reveal">
        <div>
          <div className="section-mark">03 / Programs by Age</div>
          <h2 className="h1" style={{ marginTop: 18 }}>
            Programs designed for <em className="serif">every stage</em>.
          </h2>
        </div>
        <a href="#contact" className="btn btn--outline">See Full Curriculum <span className="arrow">→</span></a>
      </div>

      <div className="programs__grid">
        {PROGRAMS.map(([name, ageFrom, ageTo, bullets], i) => (
          <div key={i} className="program reveal">
            <div className="program__stage">Stage {String(i + 1).padStart(2, '0')}</div>
            <div className="program__age">
              {ageFrom}<span style={{ color: 'var(--terracotta)', opacity: 0.7 }}>–</span>{ageTo}
              <span className="unit">years</span>
            </div>
            <div className="program__name">{name}</div>
            <div className="rule" />
            <ul className="program__bullets">
              {bullets.map((b, j) => <li key={j}>{b}</li>)}
            </ul>
            <a href="#contact" className="program__more">
              Learn more <span className="arrow">→</span>
            </a>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ─── TESTIMONIALS ────────────────────────────────────────────────
const QUOTES = [
  ['My son joined at 9 and the structure is unlike anything we\'ve seen. He understands his own progress — and we do too.', 'Marta R.', 'Parent · Foundation', 'parent-marta'],
  ['I went from playing for fun to competing in regional tournaments in two years. The plan never felt rushed, just clear.', 'Lucas G.', 'Athlete · 14 years', 'athlete-lucas'],
  ['The physical training side made all the difference. No more nagging injuries — more confidence on every point.', 'Anna T.', 'Parent · Development', 'parent-anna'],
];

const Testimonials = () => (
  <section id="stories" className="section section--paper" data-screen-label="04 Stories">
    <div className="container">
      <div className="quotes__head reveal">
        <div>
          <div className="section-mark">04 / Results & Stories</div>
          <h2 className="h1" style={{ marginTop: 18 }}>
            What parents and<br /> athletes <em className="serif">say</em>.
          </h2>
        </div>
        <a href="#contact" className="btn btn--ghost">Read all stories <span className="arrow">→</span></a>
      </div>

      <div className="quotes__grid">
        {QUOTES.map(([q, name, role, slotId], i) => (
          <div key={i} className="quote reveal">
            <div className="quote__mark">"</div>
            <div className="quote__body">{q}</div>
            <div className="quote__attribution">
              <image-slot id={slotId} shape="circle" placeholder="photo"></image-slot>
              <div>
                <div className="quote__name">{name}</div>
                <div className="quote__role">{role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ─── TEAM ────────────────────────────────────────────────────────
const TEAM = [
  ['Sergi García', 'Head Coach & Founder',
   'Former ATP touring pro. Fifteen years coaching youth athletes through national rankings — including six players into the ITF Junior circuit.',
   ['RFET LIC. 3', 'ITF · Level 3', 'ATP Alumnus'], 'team-sergi'],
  ['Marc Vidal', 'Development Coach',
   'Specialist in development-age athletes. Tactical play and match-readiness focus, with a background in sports psychology.',
   ['RFET LIC. 2', 'M.Sc. Sport Psych.'], 'team-marc'],
  ['Núria Torres', 'Physical Trainer',
   'Sports science graduate. Builds injury-resistant athletes from the ground up — strength, mobility, recovery, all of it.',
   ['M.Sc. Sport Sci.', 'NSCA · CSCS'], 'team-nuria'],
];

const Team = () => (
  <section id="team" className="section section--team" data-screen-label="05 Team">
    <div className="container">
      <div className="team__head reveal">
        <div>
          <div className="section-mark">05 / Our Team</div>
          <h2 className="h1" style={{ marginTop: 18 }}>
            Meet the team.
          </h2>
        </div>
        <a href="#contact" className="btn btn--outline">Open Positions <span className="arrow">→</span></a>
      </div>

      <div className="team__grid">
        {TEAM.map(([name, role, bio, creds, slotId], i) => (
          <div key={i} className="member reveal">
            <image-slot id={slotId} shape="rounded" radius="4" placeholder={'Drop a portrait of ' + name.split(' ')[0]}></image-slot>
            <div>
              <div className="member__head">
                <div className="member__name">{name}</div>
                <div className="member__role">{('0' + (i + 1)).slice(-2)} / 03</div>
              </div>
              <div className="member__role" style={{ marginTop: 6 }}>{role}</div>
              <p className="member__bio" style={{ marginTop: 14 }}>{bio}</p>
              <div className="member__creds">
                {creds.map((c, j) => <span key={j}>· {c}</span>)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ─── PRICING ─────────────────────────────────────────────────────
const PLANS = [
  { name: 'Starter', tag: 'Plan 01', priceM: 180, priceA: 162, sub: 'For first-timers exploring tennis.' },
  { name: 'Performance', tag: 'Most Popular', priceM: 340, priceA: 306, sub: 'For developing athletes ready to compete.', pop: true },
  { name: 'Elite', tag: 'Plan 03', priceM: 520, priceA: 468, sub: 'For ranked players pursuing a path.' },
];
const FEATURES = [
  ['Sessions per week', '2 group', '4 (group + indiv.)', '6 (personalized)'],
  ['Technical assessment', 'Basic', 'Full', 'Full + tactical'],
  ['Individual coaching', false, true, true],
  ['Physical training', false, true, true],
  ['Video analysis', false, 'Monthly', 'Weekly'],
  ['Mental coaching', false, false, true],
  ['Tournament travel', false, false, true],
  ['Progress reports', 'Quarterly', 'Monthly', 'Weekly'],
  ['Community Discord', true, true, true],
];

const Pricing = () => {
  const [annual, setAnnual] = React.useState(false);
  const colCls = (i) => 'pricing__cell' + (PLANS[i].pop ? ' is-pop-col' : '');
  const render = (v) => {
    if (v === true) return <span className="pricing__check">✓</span>;
    if (v === false) return <span className="pricing__dash" />;
    return v;
  };
  return (
    <section id="pricing" className="section section--ink ink-section" data-screen-label="06 Pricing">
      <div className="container">
        <div className="pricing__head reveal">
          <div>
            <div className="section-mark">06 / Plans & Pricing</div>
            <h2 className="h1" style={{ marginTop: 18 }}>
              Compare plans.
            </h2>
          </div>
          <div className="toggle" role="tablist" aria-label="Billing period">
            <div className={'toggle__opt' + (!annual ? ' is-active' : '')} onClick={() => setAnnual(false)}>Monthly</div>
            <div className={'toggle__opt' + (annual ? ' is-active' : '')} onClick={() => setAnnual(true)}>
              Annual <span className="save">−10%</span>
            </div>
          </div>
        </div>

        <div className="pricing__table reveal">
          {/* Header row */}
          <div className="pricing__row pricing__row--head">
            <div className="pricing__cell">
              <span className="eyebrow" style={{ color: 'var(--terracotta)' }}>Choose your plan</span>
            </div>
            {PLANS.map((p, i) => (
              <div key={i} className={colCls(i)}>
                <span className={'pricing__plan-tag' + (p.pop ? ' is-pop' : '')}>{p.tag}</span>
                <span className="pricing__plan-name">{p.name}</span>
                <span className="pricing__plan-price">
                  €{annual ? p.priceA : p.priceM}
                  <span className="per">/ mo</span>
                </span>
                <span className="pricing__plan-sub">{p.sub}</span>
              </div>
            ))}
          </div>

          {/* Feature rows */}
          {FEATURES.map((row, i) => (
            <div key={i} className="pricing__row">
              <div className="pricing__cell">{row[0]}</div>
              {row.slice(1).map((v, j) => (
                <div key={j} className={colCls(j)}>{render(v)}</div>
              ))}
            </div>
          ))}

          {/* CTA row */}
          <div className="pricing__row pricing__row--cta">
            <div className="pricing__cell">Start your journey →</div>
            {PLANS.map((p, i) => (
              <div key={i} className={colCls(i)}>
                <a href="#contact" className={'btn ' + (p.pop ? 'btn--primary' : 'btn--outline') + ' btn--sm'}
                   style={{ width: '100%', justifyContent: 'center' }}>
                  Choose {p.name}
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="pricing__footnote">
          <span>All plans include court time, equipment access, and locker.</span>
          <span>Family discount · 15% second sibling</span>
        </div>
      </div>
    </section>
  );
};

// ─── CONTACT ─────────────────────────────────────────────────────
// Simple non-functional decorative map streets — abstract
const MapStreets = () => (
  <svg viewBox="0 0 400 200" preserveAspectRatio="none">
    <g stroke="rgba(14,26,36,0.55)" fill="none" strokeWidth="1">
      <path d="M0 60 L400 80" />
      <path d="M0 120 L400 100" />
      <path d="M0 160 L400 140" />
      <path d="M80 0 L120 200" />
      <path d="M200 0 L210 200" />
      <path d="M300 0 L290 200" />
      <path d="M40 30 L60 200" />
      <path d="M360 0 L340 200" />
    </g>
  </svg>
);

const Contact = () => {
  const [sent, setSent] = React.useState(false);
  const onSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3500);
  };
  return (
    <section id="contact" className="section section--paper" data-screen-label="07 Contact">
      <div className="container">
        <div className="contact__grid">
          <div className="reveal">
            <div className="section-mark">07 / Get in Touch</div>
            <h2 className="h1 contact__title">
              Join the<br /><span className="accent">system</span>.
            </h2>
            <p className="contact__lead">
              Tell us about your young athlete. We'll get back within 48 hours with next steps — usually a trial session.
            </p>

            <div className="contact__info">
              {[
                ['Location', <>Carrer de la Pista, 14<br />08017 Barcelona, ES</>],
                ['Hours', 'Mon – Sat · 09:00 – 21:00'],
                ['Email', <a href="mailto:hello@sgtennissystem.com">hello@sgtennissystem.com</a>],
                ['Phone', <a href="tel:+34600000000">+34 600 000 000</a>],
              ].map(([k, v], i) => (
                <div key={i} className="contact__info-row">
                  <div className="contact__info-key">{k}</div>
                  <div className="contact__info-val">{v}</div>
                </div>
              ))}
            </div>

            <div className="contact__map" aria-hidden="true"><MapStreets /></div>
          </div>

          <form className="form-card reveal" onSubmit={onSubmit}>
            <div className="form-card__tag">Inquiry · 48h Response</div>
            <h3 className="form-card__title">Tell us about your athlete.</h3>

            <div className="form-grid">
              <div className="field">
                <label htmlFor="name">Parent name</label>
                <input id="name" type="text" placeholder="Marta García" required />
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" type="email" placeholder="you@email.com" required />
              </div>
              <div className="field">
                <label htmlFor="age">Athlete age</label>
                <input id="age" type="number" min="6" max="16" placeholder="9" />
              </div>
              <div className="field">
                <label htmlFor="plan">Preferred plan</label>
                <select id="plan" defaultValue="">
                  <option value="" disabled>— select —</option>
                  <option>Starter</option>
                  <option>Performance</option>
                  <option>Elite</option>
                  <option>Not sure yet</option>
                </select>
              </div>
              <div className="field full">
                <label htmlFor="msg">Message</label>
                <textarea id="msg" placeholder="Tell us about your child's experience, goals, and any questions you have." />
              </div>
            </div>

            <div className="form-row-actions">
              <label className="checkbox">
                <input type="checkbox" defaultChecked />
                <span>Subscribe to our monthly method letter</span>
              </label>
              <button type="submit" className="btn btn--primary btn--lg" style={{ minWidth: 200, justifyContent: 'center' }}>
                {sent ? 'Sent · Thank you' : <>Send Message <span className="arrow">→</span></>}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

// ─── FOOTER ──────────────────────────────────────────────────────
const Footer = () => (
  <footer className="footer ink-section" data-screen-label="08 Footer">
    <div className="footer__inner">
      <div className="footer__grid">
        <div className="footer__intro">
          <Logo word={false} />
          <p>
            The System Behind the Game. Youth tennis development for athletes aged 6 to 16. Built in Barcelona, made for the next generation.
          </p>
        </div>
        <div className="footer__col">
          <h4>Explore</h4>
          <ul>
            <li><a href="#method">Method</a></li>
            <li><a href="#programs">Programs</a></li>
            <li><a href="#team">Team</a></li>
            <li><a href="#pricing">Pricing</a></li>
            <li><a href="#stories">Stories</a></li>
          </ul>
        </div>
        <div className="footer__col">
          <h4>Contact</h4>
          <ul>
            <li><a href="#contact">Join the System</a></li>
            <li><a href="#contact">Book a Trial</a></li>
            <li><a href="#contact">Visit Us</a></li>
            <li><a href="mailto:hello@sgtennissystem.com">hello@sgtennissystem.com</a></li>
          </ul>
        </div>
        <div className="footer__col">
          <h4>Follow</h4>
          <ul>
            <li><a href="#">Instagram</a></li>
            <li><a href="#">YouTube</a></li>
            <li><a href="#">TikTok</a></li>
            <li><a href="#">LinkedIn</a></li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <span>© SGTennisSystem 2025 · Barcelona, ES</span>
        <div className="footer__legal">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Cookies</a>
        </div>
      </div>
    </div>
  </footer>
);

// ─── REVEAL OBSERVER ─────────────────────────────────────────────
function useReveal() {
  React.useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'));
    // Anything already in viewport on mount: reveal immediately.
    const vh = window.innerHeight;
    els.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < vh) el.classList.add('in');
    });
    if (typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -5% 0px' });
    els.forEach((el) => io.observe(el));
    // Safety net: anything still hidden after 2.5s force-reveals.
    const t = setTimeout(() => els.forEach((el) => el.classList.add('in')), 2500);
    return () => { io.disconnect(); clearTimeout(t); };
  }, []);
}

const App = () => {
  useReveal();
  return (
    <>
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Programs />
      <Testimonials />
      <Team />
      <Pricing />
      <Contact />
      <Footer />
    </>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
