// SGTennisSystem — wireframe section variants.
// All variations exported on window for the assembler in index.html.
// Each variant is a self-contained <Frame>; sized via DCArtboard wrapper.

// ═══════════════════════════════════════════════════════════════════
//  HERO
// ═══════════════════════════════════════════════════════════════════

// V1 — Centered, type-led, full dark
const HeroCentered = () => (
  <Frame dark>
    <Nav dark cta="Get Started" />
    <div style={{ padding: '80px 48px 0', textAlign: 'center' }}>
      <Eyebrow color="#C4452A">Barcelona · Spain · Est. 2025</Eyebrow>
      <H size={84} weight={700} tracking="-0.04em" upper style={{ marginTop: 24, maxWidth: 1000, marginInline: 'auto' }}>
        The System<br />Behind the Game
      </H>
      <div style={{ maxWidth: 560, margin: '32px auto 0', opacity: 0.75, fontSize: 16, lineHeight: 1.55 }}>
        A structured tennis development system for young athletes aged 6 to 16,
        based in Barcelona.
      </div>
      <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginTop: 36 }}>
        <Btn size="lg">Get Started</Btn>
        <Btn size="lg" variant="outline" onDark>Explore Programs</Btn>
      </div>
      <div style={{ position: 'absolute', bottom: 32, left: 0, right: 0, textAlign: 'center', opacity: 0.5, fontSize: 10, letterSpacing: '0.25em' }}>
        ↓ SCROLL
      </div>
    </div>
    <Note style={{ position: 'absolute', top: 220, right: 50 }} arrow="left">
      huge type sets the tone
    </Note>
    <Note style={{ position: 'absolute', bottom: 110, left: 60 }} arrow="right">
      terracotta primary CTA
    </Note>
  </Frame>
);

// V2 — Split left/right, photo dominant
const HeroSplit = () => (
  <Frame dark>
    <Nav dark cta="Get Started" />
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, height: 'calc(100% - 70px)' }}>
      <div style={{ padding: '70px 56px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <Eyebrow color="#C4452A">The System Behind the Game</Eyebrow>
        <H size={68} weight={700} tracking="-0.035em" upper style={{ marginTop: 22 }}>
          Train like<br />a system.<br />Play like<br />a champion.
        </H>
        <div style={{ marginTop: 28, opacity: 0.75, fontSize: 15, lineHeight: 1.55, maxWidth: 380 }}>
          A structured tennis development system for young athletes aged 6 to 16, based in Barcelona.
        </div>
        <div style={{ display: 'flex', gap: 14, marginTop: 32 }}>
          <Btn size="lg">Get Started</Btn>
          <Btn size="lg" variant="outline" onDark>Watch Method</Btn>
        </div>
        <div style={{ display: 'flex', gap: 40, marginTop: 56 }}>
          {[['6–16', 'age range'], ['4', 'stages'], ['BCN', 'based in']].map(([k, v]) => (
            <div key={k}>
              <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.03em' }}>{k}</div>
              <Eyebrow style={{ marginTop: 4 }}>{v}</Eyebrow>
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: 'relative', padding: 24 }}>
        <Photo dark label="athlete · action shot · vertical" style={{ width: '100%', height: '100%' }} />
        <Box style={{ position: 'absolute', top: 60, right: 60, padding: '10px 16px', background: '#C4452A', color: '#fff', border: 'none', fontFamily: WF.label, fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
          Now enrolling · '25
        </Box>
      </div>
    </div>
    <Note style={{ position: 'absolute', top: 110, left: 360 }} arrow="down">
      stacked headline = rhythm
    </Note>
    <Note style={{ position: 'absolute', bottom: 30, right: 60 }} arrow="up">
      stat strip grounds the hero
    </Note>
  </Frame>
);

// V3 — Editorial / typographic, photo as side module
const HeroEditorial = () => (
  <Frame>
    <Nav cta="Get Started" />
    <div style={{ padding: '56px 48px 0', position: 'relative' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 48, alignItems: 'start' }}>
        <div>
          <Eyebrow>Issue 01 · Barcelona</Eyebrow>
          <H size={140} weight={700} tracking="-0.055em" style={{ marginTop: 12, lineHeight: 0.88 }}>
            The<br />System<br /><span style={{ color: WF.terracotta, fontStyle: 'italic', fontWeight: 500 }}>behind</span><br />the Game.
          </H>
        </div>
        <div style={{ marginTop: 40, display: 'flex', flexDirection: 'column', gap: 24 }}>
          <Photo label="athlete · landscape" style={{ width: '100%', height: 240 }} />
          <div style={{ fontSize: 15, lineHeight: 1.55, opacity: 0.8 }}>
            A structured tennis development system for young athletes aged 6 to 16, based in Barcelona. Built by coaches, designed for parents, made for the next generation.
          </div>
          <div style={{ display: 'flex', gap: 14 }}>
            <Btn size="lg">Get Started</Btn>
            <Btn size="lg" variant="outline">Programs</Btn>
          </div>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 48, bottom: 24, right: 48, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: `1px solid ${WF.ink}`, paddingTop: 16 }}>
        <Eyebrow>↓ Scroll to method</Eyebrow>
        <Eyebrow>Established 2025</Eyebrow>
        <Eyebrow>Ages 6 — 16</Eyebrow>
      </div>
    </div>
    <Note style={{ position: 'absolute', top: 280, right: 360 }} arrow="left">
      light bg variant — editorial
    </Note>
  </Frame>
);

// ═══════════════════════════════════════════════════════════════════
//  ABOUT / METHODOLOGY (4 pillars)
// ═══════════════════════════════════════════════════════════════════

const PILLARS = [
  ['Structured Progression', 'Clear, age-appropriate stages from first racket to competition.'],
  ['Individual Development', 'Tailored plans based on each athlete\'s strengths and pace.'],
  ['Physical Training', 'Movement, conditioning, and injury prevention built into every block.'],
  ['Competition Mindset', 'Mental preparation, focus routines, and tournament readiness.'],
];

// V1 — 2x2 grid
const AboutGrid = () => (
  <Frame padding="64px 80px">
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: 48 }}>
      <div>
        <Eyebrow>02 · The Method</Eyebrow>
        <H size={48} weight={700} tracking="-0.025em" upper style={{ marginTop: 14, maxWidth: 600 }}>
          The System Behind Every Champion
        </H>
      </div>
      <div style={{ maxWidth: 320, opacity: 0.75, fontSize: 14, lineHeight: 1.55 }}>
        Four pillars guide every athlete in our program — from first contact with a racket to competition readiness.
      </div>
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
      {PILLARS.map(([title, desc], i) => (
        <Box key={i} pad="32px" style={{ background: '#fff', boxShadow: '0 2px 0 rgba(0,0,0,0.04)' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 20 }}>
            <IconBox accent />
            <div style={{ flex: 1 }}>
              <H size={20} weight={700} upper tracking="0.02em">{title}</H>
              <div style={{ marginTop: 10, fontSize: 14, lineHeight: 1.55, opacity: 0.75 }}>{desc}</div>
            </div>
            <Eyebrow style={{ opacity: 0.4 }}>0{i + 1}</Eyebrow>
          </div>
        </Box>
      ))}
    </div>
    <Note style={{ position: 'absolute', top: 110, right: 60 }} arrow="left">
      2×2 grid · balanced
    </Note>
  </Frame>
);

// V2 — 4-column row, icon top
const AboutRow = () => (
  <Frame padding="64px 64px">
    <div style={{ textAlign: 'center', marginBottom: 56 }}>
      <Eyebrow>The Method</Eyebrow>
      <H size={52} weight={700} tracking="-0.03em" upper style={{ marginTop: 14 }}>
        The System Behind Every Champion
      </H>
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0 }}>
      {PILLARS.map(([title, desc], i) => (
        <div key={i} style={{
          padding: '32px 28px',
          borderLeft: i === 0 ? 'none' : `1px dashed ${WF.lineSoft}`,
        }}>
          <Eyebrow style={{ color: WF.terracotta, marginBottom: 24 }}>Pillar 0{i + 1}</Eyebrow>
          <IconBox size={52} style={{ marginBottom: 24 }} />
          <H size={18} weight={700} upper tracking="0.01em">{title}</H>
          <div style={{ marginTop: 12, fontSize: 13, lineHeight: 1.55, opacity: 0.7 }}>{desc}</div>
        </div>
      ))}
    </div>
    <Note style={{ position: 'absolute', top: 60, right: 60 }} arrow="left">
      horizontal row · dividers
    </Note>
  </Frame>
);

// V3 — Numbered list, large numerals, asymmetric
const AboutList = () => (
  <Frame padding="64px 80px">
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: 72, alignItems: 'start' }}>
      <div style={{ position: 'sticky', top: 0 }}>
        <Eyebrow>The Method</Eyebrow>
        <H size={44} weight={700} tracking="-0.03em" upper style={{ marginTop: 14 }}>
          Four<br />Pillars.<br />One<br />System.
        </H>
        <div style={{ marginTop: 24, fontSize: 13, lineHeight: 1.6, opacity: 0.7, maxWidth: 280 }}>
          Every athlete in our program is built on the same foundation, regardless of stage.
        </div>
      </div>
      <div>
        {PILLARS.map(([title, desc], i) => (
          <div key={i} style={{
            display: 'grid', gridTemplateColumns: '90px 1fr',
            gap: 24, alignItems: 'baseline',
            padding: '20px 0',
            borderBottom: `1px solid ${WF.lineSoft}`,
          }}>
            <H size={56} weight={700} tracking="-0.05em" style={{ color: WF.terracotta, opacity: 0.85 }}>
              0{i + 1}
            </H>
            <div>
              <H size={22} weight={700} upper tracking="0.01em">{title}</H>
              <div style={{ marginTop: 8, fontSize: 14, lineHeight: 1.55, opacity: 0.75 }}>{desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </Frame>
);

// ═══════════════════════════════════════════════════════════════════
//  PROGRAMS BY AGE (4 stages)
// ═══════════════════════════════════════════════════════════════════

const PROGRAMS = [
  ['Discovery', '6 – 8', ['First contact with racket & ball', 'Coordination & playful learning', 'Group sessions, 2× weekly']],
  ['Foundation', '9 – 11', ['Stroke fundamentals', 'Footwork basics & game introduction', 'Group + individual mix']],
  ['Development', '12 – 14', ['Technical refinement', 'Tactical play & match practice', 'Physical conditioning added']],
  ['Performance', '15 – 16', ['Tournament preparation', 'Individual program & video review', 'Mental coaching & ranking goals']],
];

// V1 — 4 equal cards, dark bg
const ProgramsCards = () => (
  <Frame dark padding="64px 56px">
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: 48 }}>
      <div>
        <Eyebrow color="#C4452A">03 · Programs</Eyebrow>
        <H size={48} weight={700} tracking="-0.025em" upper style={{ marginTop: 14, maxWidth: 700 }}>
          Programs Designed for Every Stage
        </H>
      </div>
      <Btn variant="outline" onDark>See Full Curriculum</Btn>
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 18 }}>
      {PROGRAMS.map(([name, age, bullets], i) => (
        <Box key={i} stroke="rgba(255,255,255,0.25)" pad="24px"
             style={{ background: 'rgba(255,255,255,0.04)', display: 'flex', flexDirection: 'column', gap: 16, minHeight: 360 }}>
          <Eyebrow color="#C4452A">Stage 0{i + 1}</Eyebrow>
          <H size={48} weight={700} tracking="-0.04em">{age}</H>
          <H size={20} weight={700} upper tracking="0.02em">{name}</H>
          <Rule color="rgba(255,255,255,0.2)" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 12.5, lineHeight: 1.5, opacity: 0.8 }}>
            {bullets.map((b, j) => (
              <div key={j} style={{ display: 'flex', gap: 10 }}>
                <span style={{ color: WF.terracotta }}>—</span>
                <span>{b}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 'auto' }}>
            <Btn size="sm" variant="ghost" onDark style={{ padding: 0, color: WF.terracotta }}>
              Learn more →
            </Btn>
          </div>
        </Box>
      ))}
    </div>
    <Note style={{ position: 'absolute', top: 60, right: 60, color: '#e8a896' }} arrow="left">
      uniform 4-up cards
    </Note>
  </Frame>
);

// V2 — Staircase / timeline progression
const ProgramsStaircase = () => (
  <Frame dark padding="64px 56px">
    <div style={{ textAlign: 'center', marginBottom: 56 }}>
      <Eyebrow color="#C4452A">03 · Programs</Eyebrow>
      <H size={52} weight={700} tracking="-0.03em" upper style={{ marginTop: 14 }}>
        A path from 6 to 16.
      </H>
    </div>
    <div style={{ position: 'relative', height: 460 }}>
      {/* Connecting line */}
      <div style={{
        position: 'absolute', top: '50%', left: 60, right: 60, height: 1.5,
        borderTop: `1.5px dashed ${WF.terracotta}`,
      }} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', height: '100%', gap: 12 }}>
        {PROGRAMS.map(([name, age, bullets], i) => {
          const top = i % 2 === 0;
          return (
            <div key={i} style={{ position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: top ? 'flex-start' : 'flex-end' }}>
              <Box pad="20px" stroke="rgba(255,255,255,0.3)"
                   style={{ background: 'rgba(255,255,255,0.05)', height: 200 }}>
                <Eyebrow color="#C4452A">{name}</Eyebrow>
                <H size={36} weight={700} tracking="-0.035em" style={{ marginTop: 8 }}>{age}</H>
                <Rule color="rgba(255,255,255,0.2)" style={{ margin: '12px 0' }} />
                <div style={{ fontSize: 11.5, lineHeight: 1.5, opacity: 0.75 }}>{bullets[0]}</div>
              </Box>
              {/* dot on the line */}
              <div style={{
                position: 'absolute', top: 'calc(50% - 6px)', left: 'calc(50% - 6px)',
                width: 12, height: 12, borderRadius: '50%', background: WF.terracotta,
                boxShadow: '0 0 0 4px #15243b',
              }} />
              <div style={{
                position: 'absolute', textAlign: 'center', left: 0, right: 0,
                [top ? 'bottom' : 'top']: -10,
                fontFamily: WF.label, fontSize: 11, letterSpacing: '0.2em',
                textTransform: 'uppercase', opacity: 0.6,
              }}>Stage 0{i + 1}</div>
            </div>
          );
        })}
      </div>
    </div>
    <Note style={{ position: 'absolute', top: 290, left: 60 }} arrow="down">
      timeline = progression metaphor
    </Note>
  </Frame>
);

// V3 — Tabbed detail view (one expanded, others collapsed)
const ProgramsTabs = () => (
  <Frame padding="64px 80px">
    <div style={{ marginBottom: 40 }}>
      <Eyebrow>03 · Programs</Eyebrow>
      <H size={48} weight={700} tracking="-0.025em" upper style={{ marginTop: 14 }}>
        Programs by Stage
      </H>
    </div>
    {/* Tab strip */}
    <div style={{ display: 'flex', gap: 0, borderBottom: `1.5px solid ${WF.ink}`, marginBottom: 0 }}>
      {PROGRAMS.map(([name, age], i) => {
        const active = i === 2;
        return (
          <div key={i} style={{
            padding: '18px 28px',
            background: active ? WF.terracotta : 'transparent',
            color: active ? '#fff' : 'inherit',
            borderRight: i < 3 ? `1px solid ${WF.lineSoft}` : 'none',
            fontFamily: WF.label, fontSize: 12, fontWeight: 600,
            letterSpacing: '0.16em', textTransform: 'uppercase',
            display: 'flex', alignItems: 'baseline', gap: 12,
          }}>
            <span style={{ fontSize: 10, opacity: 0.7 }}>0{i + 1}</span>
            <span>{name}</span>
            <span style={{ fontSize: 10, opacity: 0.7 }}>{age}</span>
          </div>
        );
      })}
    </div>
    {/* Panel */}
    <Box pad="40px" stroke={WF.ink} radius={0} style={{ borderTop: 'none', display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 48, background: '#fff' }}>
      <div>
        <Eyebrow style={{ color: WF.terracotta }}>Stage 03 · Active</Eyebrow>
        <H size={42} weight={700} tracking="-0.03em" style={{ marginTop: 10 }}>Development</H>
        <div style={{ fontFamily: WF.label, fontSize: 18, opacity: 0.7, marginTop: 4 }}>Ages 12 – 14</div>
        <div style={{ marginTop: 20, fontSize: 14, lineHeight: 1.6, opacity: 0.8, maxWidth: 420 }}>
          The bridge years. Athletes refine technique, learn tactical play, and add structured physical conditioning to their weekly schedule.
        </div>
        <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {PROGRAMS[2][2].map((b, j) => (
            <div key={j} style={{ display: 'flex', gap: 12, fontSize: 13.5 }}>
              <span style={{ color: WF.terracotta, fontWeight: 700 }}>0{j + 1}</span>
              <span>{b}</span>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 28 }}><Btn>Apply for Development</Btn></div>
      </div>
      <Photo label="stage · training" style={{ width: '100%', height: '100%', minHeight: 280 }} />
    </Box>
    <Note style={{ position: 'absolute', top: 230, right: 60 }} arrow="down">
      filters = scannable
    </Note>
  </Frame>
);

// ═══════════════════════════════════════════════════════════════════
//  TESTIMONIALS
// ═══════════════════════════════════════════════════════════════════

const QUOTES = [
  ['My son joined at 9 and the structure is unlike anything we\'ve seen. He understands his progress.', 'Marta R.', 'parent · Foundation'],
  ['I went from playing for fun to competing in regional tournaments in two years.', 'Lucas G.', 'athlete · age 14'],
  ['The physical training side made all the difference. No more injuries, more confidence.', 'Anna T.', 'parent · Development'],
];

// V1 — 3 equal columns
const TestimonialsGrid = () => (
  <Frame padding="64px 80px">
    <div style={{ marginBottom: 48 }}>
      <Eyebrow>04 · Voices</Eyebrow>
      <H size={48} weight={700} tracking="-0.025em" upper style={{ marginTop: 14 }}>
        What Parents and Athletes Say
      </H>
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
      {QUOTES.map(([q, name, role], i) => (
        <Box key={i} pad="32px" style={{ background: '#fff' }}>
          <H size={48} weight={700} style={{ color: WF.terracotta, lineHeight: 0.5, marginBottom: 16 }}>"</H>
          <div style={{ fontSize: 16, lineHeight: 1.5, fontWeight: 500 }}>{q}</div>
          <Rule style={{ margin: '24px 0' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <Avatar size={42} />
            <div>
              <div style={{ fontFamily: WF.label, fontWeight: 600, fontSize: 14 }}>{name}</div>
              <Eyebrow style={{ marginTop: 2 }}>{role}</Eyebrow>
            </div>
          </div>
        </Box>
      ))}
    </div>
  </Frame>
);

// V2 — Featured large + 2 small
const TestimonialsFeatured = () => (
  <Frame padding="64px 80px">
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: 40 }}>
      <div>
        <Eyebrow>04 · Voices</Eyebrow>
        <H size={48} weight={700} tracking="-0.025em" upper style={{ marginTop: 14 }}>
          Results &<br />Stories
        </H>
      </div>
      <Eyebrow>03 / 24</Eyebrow>
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 32 }}>
      <div style={{ borderTop: `1.5px solid ${WF.ink}`, paddingTop: 32 }}>
        <Eyebrow style={{ color: WF.terracotta }}>Featured</Eyebrow>
        <H size={36} weight={500} tracking="-0.02em" style={{ marginTop: 18, lineHeight: 1.2, fontStyle: 'italic' }}>
          "{QUOTES[0][0]}"
        </H>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 32 }}>
          <Avatar size={56} />
          <div>
            <div style={{ fontFamily: WF.label, fontWeight: 700, fontSize: 16 }}>{QUOTES[0][1]}</div>
            <Eyebrow style={{ marginTop: 4 }}>{QUOTES[0][2]}</Eyebrow>
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {QUOTES.slice(1).map(([q, name, role], i) => (
          <Box key={i} pad="24px" style={{ background: '#fff' }}>
            <div style={{ fontSize: 14, lineHeight: 1.5 }}>"{q}"</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 18 }}>
              <Avatar size={32} />
              <div>
                <div style={{ fontFamily: WF.label, fontWeight: 600, fontSize: 13 }}>{name}</div>
                <Eyebrow style={{ fontSize: 9, marginTop: 2 }}>{role}</Eyebrow>
              </div>
            </div>
          </Box>
        ))}
      </div>
    </div>
    <Note style={{ position: 'absolute', top: 230, left: 80 }} arrow="down">
      hero quote · italic serif feel
    </Note>
  </Frame>
);

// V3 — Carousel one-at-a-time, big quote
const TestimonialsCarousel = () => (
  <Frame padding="80px 80px">
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 40 }}>
      <div>
        <Eyebrow>04 · Voices</Eyebrow>
        <H size={48} weight={700} tracking="-0.025em" upper style={{ marginTop: 14 }}>
          What People Say
        </H>
      </div>
      <div style={{ display: 'flex', gap: 12 }}>
        <Box stroke={WF.ink} style={{ width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>←</Box>
        <Box stroke={WF.ink} fill={WF.terracotta} style={{ width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, color: '#fff', borderColor: WF.terracotta }}>→</Box>
      </div>
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr', gap: 56, alignItems: 'start' }}>
      <Photo label="portrait" style={{ width: 160, height: 200 }} />
      <div>
        <H size={120} weight={700} style={{ color: WF.terracotta, lineHeight: 0.5, marginBottom: 16 }}>"</H>
        <H size={32} weight={500} tracking="-0.02em" style={{ lineHeight: 1.3, maxWidth: 720 }}>
          {QUOTES[0][0]}
        </H>
        <div style={{ marginTop: 36, display: 'flex', justifyContent: 'space-between', alignItems: 'end' }}>
          <div>
            <div style={{ fontFamily: WF.label, fontWeight: 700, fontSize: 18 }}>{QUOTES[0][1]}</div>
            <Eyebrow style={{ marginTop: 6 }}>{QUOTES[0][2]}</Eyebrow>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {[0, 1, 2].map(i => (
              <div key={i} style={{
                width: i === 0 ? 32 : 8, height: 4,
                background: i === 0 ? WF.terracotta : WF.lineSoft,
              }} />
            ))}
          </div>
        </div>
      </div>
    </div>
    <Note style={{ position: 'absolute', top: 60, right: 220 }} arrow="right">
      carousel · one big quote
    </Note>
  </Frame>
);

// ═══════════════════════════════════════════════════════════════════
//  TEAM
// ═══════════════════════════════════════════════════════════════════

const TEAM = [
  ['Coach Name', 'Head Tennis Coach', 'Former ATP touring pro. 15 years coaching youth athletes through national rankings.'],
  ['Coach Name', 'Tennis Coach', 'Specialist in development-age athletes. Tactical play and match-readiness focus.'],
  ['Trainer Name', 'Physical Trainer', 'Sports science background. Builds injury-resistant athletes from the ground up.'],
];

// V1 — 3-column photo cards
const TeamCards = () => (
  <Frame padding="64px 80px">
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: 48 }}>
      <div>
        <Eyebrow>05 · The Team</Eyebrow>
        <H size={48} weight={700} tracking="-0.025em" upper style={{ marginTop: 14 }}>
          Meet the Team
        </H>
      </div>
      <Btn variant="outline">Open Positions →</Btn>
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
      {TEAM.map(([name, role, bio], i) => (
        <div key={i}>
          <Photo label="portrait" style={{ width: '100%', height: 300 }} />
          <div style={{ paddingTop: 20 }}>
            <Eyebrow style={{ color: WF.terracotta }}>{role}</Eyebrow>
            <H size={24} weight={700} tracking="-0.015em" style={{ marginTop: 8 }}>{name}</H>
            <div style={{ marginTop: 12, fontSize: 13.5, lineHeight: 1.55, opacity: 0.75 }}>{bio}</div>
          </div>
        </div>
      ))}
    </div>
  </Frame>
);

// V2 — Editorial, alternating L/R
const TeamEditorial = () => (
  <Frame padding="56px 80px">
    <div style={{ marginBottom: 40 }}>
      <Eyebrow>05 · The Team</Eyebrow>
      <H size={48} weight={700} tracking="-0.025em" upper style={{ marginTop: 14 }}>The Coaches Behind the System</H>
    </div>
    {TEAM.map(([name, role, bio], i) => {
      const left = i % 2 === 0;
      return (
        <div key={i} style={{
          display: 'grid', gridTemplateColumns: '180px 1fr', gap: 32, alignItems: 'center',
          padding: '24px 0',
          borderBottom: i < TEAM.length - 1 ? `1px dashed ${WF.lineSoft}` : 'none',
          direction: left ? 'ltr' : 'rtl',
        }}>
          <Photo label="portrait" style={{ width: 180, height: 180 }} />
          <div style={{ direction: 'ltr' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
              <H size={32} weight={700} tracking="-0.02em">{name}</H>
              <Eyebrow style={{ color: WF.terracotta }}>0{i + 1} / 03</Eyebrow>
            </div>
            <Eyebrow style={{ marginTop: 6 }}>{role}</Eyebrow>
            <div style={{ marginTop: 14, fontSize: 14.5, lineHeight: 1.55, opacity: 0.8, maxWidth: 620 }}>{bio}</div>
          </div>
        </div>
      );
    })}
    <Note style={{ position: 'absolute', top: 90, right: 60 }} arrow="left">
      alternating · feels human
    </Note>
  </Frame>
);

// V3 — Compact list / contact-sheet
const TeamList = () => (
  <Frame padding="64px 80px">
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 64, alignItems: 'start' }}>
      <div>
        <Eyebrow>05 · The Team</Eyebrow>
        <H size={44} weight={700} tracking="-0.025em" upper style={{ marginTop: 14 }}>
          Three<br />Specialists.<br />One<br />Method.
        </H>
        <div style={{ marginTop: 20, fontSize: 13.5, lineHeight: 1.6, opacity: 0.75, maxWidth: 280 }}>
          Two tennis coaches and a dedicated physical trainer, in-house and full-time.
        </div>
      </div>
      <div>
        {TEAM.map(([name, role, bio], i) => (
          <div key={i} style={{
            display: 'grid', gridTemplateColumns: '64px 1fr 140px',
            gap: 24, alignItems: 'center',
            padding: '20px 0',
            borderTop: `1px solid ${WF.ink}`,
            borderBottom: i === TEAM.length - 1 ? `1px solid ${WF.ink}` : 'none',
          }}>
            <Avatar size={56} />
            <div>
              <H size={20} weight={700}>{name}</H>
              <div style={{ marginTop: 6, fontSize: 12.5, opacity: 0.7, lineHeight: 1.5 }}>{bio}</div>
            </div>
            <Eyebrow style={{ color: WF.terracotta, textAlign: 'right' }}>{role}</Eyebrow>
          </div>
        ))}
      </div>
    </div>
  </Frame>
);

Object.assign(window, {
  HeroCentered, HeroSplit, HeroEditorial,
  AboutGrid, AboutRow, AboutList,
  ProgramsCards, ProgramsStaircase, ProgramsTabs,
  TestimonialsGrid, TestimonialsFeatured, TestimonialsCarousel,
  TeamCards, TeamEditorial, TeamList,
});
