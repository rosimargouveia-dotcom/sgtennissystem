// SGTennisSystem — pricing / contact / footer variants + canvas assembly.

// ═══════════════════════════════════════════════════════════════════
//  PRICING (3 plans, with monthly/annual toggle)
// ═══════════════════════════════════════════════════════════════════

const PLANS = [
  ['Starter', '€180', [
    '2 group sessions / week',
    'Basic technical assessment',
    'Quarterly progress report',
    'Community Discord access',
  ], false],
  ['Performance', '€340', [
    '4 sessions / week (group + individual)',
    'Full technical + physical assessment',
    'Monthly progress reports & video',
    'Tournament prep support',
    'Priority court access',
  ], true],
  ['Elite', '€520', [
    '6 sessions / week (fully personalized)',
    'Dedicated coach + physical trainer',
    'Weekly video analysis',
    'Travel to ranked tournaments',
    'Mental coaching included',
  ], false],
];

// Reusable toggle widget
const Toggle = ({ value = 'Monthly', onDark }) => (
  <div style={{
    display: 'inline-flex',
    border: `1.5px solid ${onDark ? 'rgba(255,255,255,0.4)' : WF.ink}`,
    borderRadius: 999,
    padding: 4,
    background: onDark ? 'rgba(255,255,255,0.04)' : 'transparent',
  }}>
    {['Monthly', 'Annual −10%'].map((opt) => {
      const active = opt.startsWith(value);
      return (
        <div key={opt} style={{
          padding: '8px 18px',
          background: active ? WF.terracotta : 'transparent',
          color: active ? '#fff' : (onDark ? '#fff' : WF.ink),
          borderRadius: 999,
          fontFamily: WF.label, fontWeight: 600, fontSize: 11,
          letterSpacing: '0.12em', textTransform: 'uppercase',
        }}>{opt}</div>
      );
    })}
  </div>
);

// V1 — 3 standard cards, middle highlighted (terracotta)
const PricingCards = () => (
  <Frame dark padding="56px 64px">
    <div style={{ textAlign: 'center', marginBottom: 36 }}>
      <Eyebrow color="#C4452A">06 · Plans</Eyebrow>
      <H size={48} weight={700} tracking="-0.025em" upper style={{ marginTop: 14 }}>
        Choose Your Plan
      </H>
      <div style={{ marginTop: 28 }}><Toggle onDark /></div>
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
      {PLANS.map(([name, price, features, popular], i) => (
        <Box key={i}
             stroke={popular ? WF.terracotta : 'rgba(255,255,255,0.25)'}
             pad="32px"
             style={{
               background: popular ? WF.terracotta : 'rgba(255,255,255,0.04)',
               color: popular ? '#fff' : '#f3f1ec',
               display: 'flex', flexDirection: 'column', gap: 20,
               position: 'relative',
               transform: popular ? 'translateY(-12px)' : 'none',
             }}>
          {popular && (
            <div style={{
              position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)',
              background: '#fff', color: WF.terracotta,
              fontFamily: WF.label, fontSize: 10, fontWeight: 700,
              letterSpacing: '0.2em', textTransform: 'uppercase',
              padding: '6px 14px', borderRadius: 2,
            }}>Most Popular</div>
          )}
          <Eyebrow color={popular ? 'rgba(255,255,255,0.85)' : '#C4452A'}>Plan 0{i + 1}</Eyebrow>
          <H size={28} weight={700} upper tracking="0.01em">{name}</H>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
            <H size={56} weight={700} tracking="-0.04em">{price}</H>
            <Eyebrow style={{ opacity: 0.7 }}>/ month</Eyebrow>
          </div>
          <Rule color={popular ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.2)'} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 12.5, lineHeight: 1.5 }}>
            {features.map((f, j) => (
              <div key={j} style={{ display: 'flex', gap: 10 }}>
                <span style={{ color: popular ? '#fff' : WF.terracotta }}>✓</span>
                <span>{f}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 'auto' }}>
            {popular
              ? <span style={{ display: 'inline-flex', padding: '13px 24px', background: '#fff', color: WF.terracotta, fontFamily: WF.label, fontWeight: 700, fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', borderRadius: 2 }}>Get Started →</span>
              : <Btn>Get Started</Btn>}
          </div>
        </Box>
      ))}
    </div>
    <Note style={{ position: 'absolute', top: 90, right: 60, color: '#e8a896' }} arrow="left">
      middle plan lifts up
    </Note>
  </Frame>
);

// V2 — Comparison table
const PricingTable = () => (
  <Frame dark padding="56px 64px">
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: 32 }}>
      <div>
        <Eyebrow color="#C4452A">06 · Plans</Eyebrow>
        <H size={48} weight={700} tracking="-0.025em" upper style={{ marginTop: 14 }}>Compare Plans</H>
      </div>
      <Toggle onDark />
    </div>
    <div style={{ border: `1.5px solid rgba(255,255,255,0.25)`, borderRadius: 4, overflow: 'hidden' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr' }}>
        {/* Header row */}
        <div style={{ padding: '28px 24px' }}>
          <Eyebrow color="rgba(255,255,255,0.6)">Plans</Eyebrow>
        </div>
        {PLANS.map(([name, price, , popular], i) => (
          <div key={i} style={{
            padding: '28px 24px',
            borderLeft: '1px solid rgba(255,255,255,0.15)',
            background: popular ? 'rgba(196,69,42,0.18)' : 'transparent',
            position: 'relative',
          }}>
            {popular && (
              <Eyebrow color="#C4452A" style={{ marginBottom: 6 }}>★ Most Popular</Eyebrow>
            )}
            <H size={24} weight={700} upper tracking="0.01em">{name}</H>
            <div style={{ marginTop: 10, display: 'flex', alignItems: 'baseline', gap: 4 }}>
              <H size={32} weight={700} tracking="-0.03em">{price}</H>
              <Eyebrow style={{ opacity: 0.6 }}>/mo</Eyebrow>
            </div>
          </div>
        ))}
        {/* Feature rows */}
        {[
          ['Sessions per week', '2', '4', '6'],
          ['Individual coaching', '—', '✓', '✓'],
          ['Physical training', '—', '✓', '✓'],
          ['Video analysis', '—', 'Monthly', 'Weekly'],
          ['Mental coaching', '—', '—', '✓'],
          ['Tournament travel', '—', '—', '✓'],
          ['Progress reports', 'Quarterly', 'Monthly', 'Weekly'],
        ].map((row, i) => (
          <React.Fragment key={i}>
            <div style={{
              padding: '16px 24px',
              borderTop: '1px solid rgba(255,255,255,0.12)',
              fontSize: 13, opacity: 0.85,
            }}>{row[0]}</div>
            {row.slice(1).map((v, j) => (
              <div key={j} style={{
                padding: '16px 24px',
                borderTop: '1px solid rgba(255,255,255,0.12)',
                borderLeft: '1px solid rgba(255,255,255,0.15)',
                background: PLANS[j][3] ? 'rgba(196,69,42,0.12)' : 'transparent',
                fontFamily: WF.label, fontSize: 13.5, fontWeight: 500,
                color: v === '—' ? 'rgba(255,255,255,0.35)' : (v === '✓' ? WF.terracotta : '#fff'),
              }}>{v}</div>
            ))}
          </React.Fragment>
        ))}
        {/* CTA row */}
        <div style={{ padding: '24px', borderTop: '1px solid rgba(255,255,255,0.2)' }} />
        {PLANS.map(([, , , popular], i) => (
          <div key={i} style={{
            padding: '24px',
            borderTop: '1px solid rgba(255,255,255,0.2)',
            borderLeft: '1px solid rgba(255,255,255,0.15)',
            background: popular ? 'rgba(196,69,42,0.18)' : 'transparent',
          }}>
            <Btn size="sm" style={{ width: '100%', justifyContent: 'center' }}>Choose</Btn>
          </div>
        ))}
      </div>
    </div>
    <Note style={{ position: 'absolute', top: 60, right: 60, color: '#e8a896' }} arrow="left">
      comparison · for evaluators
    </Note>
  </Frame>
);

// V3 — Asymmetric, big middle plan flanked by smaller
const PricingAsymmetric = () => (
  <Frame dark padding="48px 64px">
    <div style={{ textAlign: 'center', marginBottom: 24 }}>
      <Eyebrow color="#C4452A">06 · Plans</Eyebrow>
      <H size={48} weight={700} tracking="-0.025em" upper style={{ marginTop: 12 }}>Choose Your Plan</H>
      <div style={{ marginTop: 20 }}><Toggle onDark /></div>
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr 1fr', gap: 16, alignItems: 'stretch' }}>
      {PLANS.map(([name, price, features, popular], i) => (
        <Box key={i}
             stroke={popular ? WF.terracotta : 'rgba(255,255,255,0.25)'}
             pad={popular ? '36px 32px' : '28px 24px'}
             style={{
               background: popular ? WF.terracotta : 'rgba(255,255,255,0.04)',
               color: popular ? '#fff' : '#f3f1ec',
               display: 'flex', flexDirection: 'column', gap: popular ? 18 : 14,
             }}>
          {popular && (
            <Eyebrow color="rgba(255,255,255,0.85)">★ Recommended</Eyebrow>
          )}
          <H size={popular ? 32 : 22} weight={700} upper tracking="0.01em">{name}</H>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
            <H size={popular ? 64 : 40} weight={700} tracking="-0.04em">{price}</H>
            <Eyebrow style={{ opacity: 0.7 }}>/ month</Eyebrow>
          </div>
          <Rule color={popular ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.2)'} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: popular ? 13 : 11.5, lineHeight: 1.5 }}>
            {features.slice(0, popular ? 5 : 3).map((f, j) => (
              <div key={j} style={{ display: 'flex', gap: 8 }}>
                <span style={{ color: popular ? '#fff' : WF.terracotta }}>—</span>
                <span>{f}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 'auto' }}>
            {popular
              ? <span style={{ display: 'inline-flex', padding: '15px 28px', background: '#fff', color: WF.terracotta, fontFamily: WF.label, fontWeight: 700, fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase' }}>Apply Now →</span>
              : <Btn size="sm" variant="outline" onDark>Choose</Btn>}
          </div>
        </Box>
      ))}
    </div>
    <Note style={{ position: 'absolute', bottom: 30, left: 60, color: '#e8a896' }} arrow="up">
      size = hierarchy
    </Note>
  </Frame>
);

// ═══════════════════════════════════════════════════════════════════
//  CONTACT
// ═══════════════════════════════════════════════════════════════════

// V1 — Centered narrow form
const ContactCentered = () => (
  <Frame padding="64px 80px">
    <div style={{ textAlign: 'center', marginBottom: 40 }}>
      <Eyebrow>07 · Get in Touch</Eyebrow>
      <H size={56} weight={700} tracking="-0.03em" upper style={{ marginTop: 14 }}>Join the System</H>
      <div style={{ marginTop: 18, fontSize: 14.5, opacity: 0.75, maxWidth: 480, marginInline: 'auto' }}>
        Tell us about your young athlete. We'll get back within 48 hours with next steps.
      </div>
    </div>
    <div style={{ maxWidth: 560, margin: '0 auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        <Field label="Full Name" />
        <Field label="Email" />
        <Field label="Athlete Age" />
        <Field label="Preferred Plan" value="— select —" />
      </div>
      <Field label="Message" h={70} style={{ marginTop: 24 }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 32 }}>
        <Eyebrow>📍 Barcelona, Spain · ES</Eyebrow>
        <Btn size="lg">Send Message</Btn>
      </div>
    </div>
  </Frame>
);

// V2 — Split: info left, form right
const ContactSplit = () => (
  <Frame padding="64px 80px">
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 64, alignItems: 'start' }}>
      <div>
        <Eyebrow>07 · Contact</Eyebrow>
        <H size={56} weight={700} tracking="-0.03em" upper style={{ marginTop: 14 }}>
          Join the<br />System.
        </H>
        <div style={{ marginTop: 20, fontSize: 14.5, lineHeight: 1.6, opacity: 0.8, maxWidth: 360 }}>
          Visit us, book a trial session, or send your questions. We respond within 48 hours.
        </div>
        <div style={{ marginTop: 32, display: 'flex', flexDirection: 'column', gap: 18 }}>
          {[
            ['Location', 'Barcelona, Spain'],
            ['Hours', 'Mon – Sat · 09:00 – 21:00'],
            ['Email', 'hello@sgtennissystem.com'],
            ['Phone', '+34 600 000 000'],
          ].map(([k, v]) => (
            <div key={k} style={{ display: 'grid', gridTemplateColumns: '80px 1fr', gap: 16, alignItems: 'baseline', paddingBottom: 14, borderBottom: `1px dashed ${WF.lineSoft}` }}>
              <Eyebrow>{k}</Eyebrow>
              <div style={{ fontFamily: WF.label, fontWeight: 500, fontSize: 14 }}>{v}</div>
            </div>
          ))}
        </div>
        <Photo label="map · barcelona" style={{ width: '100%', height: 140, marginTop: 24 }} />
      </div>
      <Box pad="36px" style={{ background: '#fff' }}>
        <Eyebrow style={{ color: WF.terracotta }}>Inquiry Form</Eyebrow>
        <H size={20} weight={700} upper tracking="0.02em" style={{ marginTop: 8, marginBottom: 28 }}>Tell us about your athlete</H>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <Field label="Full Name" />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>
            <Field label="Email" />
            <Field label="Athlete Age" />
          </div>
          <Field label="Message" h={80} />
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginTop: 4 }}>
            <Box style={{ width: 16, height: 16 }} />
            <div style={{ fontSize: 12, opacity: 0.75 }}>Subscribe to monthly method updates</div>
          </div>
          <Btn size="lg" style={{ alignSelf: 'flex-start', marginTop: 8 }}>Send Message</Btn>
        </div>
      </Box>
    </div>
    <Note style={{ position: 'absolute', top: 90, right: 60 }} arrow="left">
      info beside form · trust
    </Note>
  </Frame>
);

// V3 — Inline horizontal form, banner-style
const ContactInline = () => (
  <Frame padding="80px 80px">
    <Box pad="56px 48px" stroke={WF.ink} style={{ background: '#fff', position: 'relative' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 56, alignItems: 'center' }}>
        <div>
          <Eyebrow style={{ color: WF.terracotta }}>07 · Join the System</Eyebrow>
          <H size={44} weight={700} tracking="-0.025em" upper style={{ marginTop: 14 }}>
            Start a<br />conversation.
          </H>
          <div style={{ marginTop: 20, fontSize: 14, lineHeight: 1.6, opacity: 0.75 }}>
            One step. Drop your details and we'll reach out within 48 hours to schedule a trial session.
          </div>
          <Eyebrow style={{ marginTop: 24 }}>📍 Barcelona · ES</Eyebrow>
        </div>
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
            <Field label="Full Name" />
            <Field label="Email" />
            <Field label="Athlete Age" />
            <Field label="How did you hear?" />
          </div>
          <Field label="Your Message" h={70} />
          <Btn size="lg" style={{ marginTop: 28 }}>Send Message</Btn>
        </div>
      </div>
      <Eyebrow style={{ position: 'absolute', top: 24, right: 32, opacity: 0.4 }}>FORM #01</Eyebrow>
    </Box>
    <Note style={{ position: 'absolute', bottom: 30, left: 80 }} arrow="up">
      one big container · banner feel
    </Note>
  </Frame>
);

// ═══════════════════════════════════════════════════════════════════
//  FOOTER
// ═══════════════════════════════════════════════════════════════════

// V1 — 4-column standard
const FooterColumns = () => (
  <Frame dark padding="48px 56px">
    <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr', gap: 32 }}>
      <div>
        <Logo dark scale={1.1} />
        <div style={{ marginTop: 18, opacity: 0.7, fontSize: 13, lineHeight: 1.6, maxWidth: 280 }}>
          The System Behind the Game. Youth tennis development for athletes aged 6 to 16. Barcelona, Spain.
        </div>
      </div>
      {[
        ['Explore', ['About', 'Programs', 'Team', 'Pricing']],
        ['Contact', ['Join the System', 'Visit Us', 'Book a Trial']],
        ['Follow', ['Instagram', 'YouTube', 'TikTok', 'LinkedIn']],
      ].map(([title, items]) => (
        <div key={title}>
          <Eyebrow color="#C4452A">{title}</Eyebrow>
          <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13, opacity: 0.85 }}>
            {items.map((i) => <div key={i}>{i}</div>)}
          </div>
        </div>
      ))}
    </div>
    <Rule color="rgba(255,255,255,0.15)" style={{ margin: '36px 0 20px' }} />
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11, opacity: 0.6 }}>
      <Eyebrow>© SGTennisSystem 2025</Eyebrow>
      <Eyebrow>Privacy · Terms · Cookies</Eyebrow>
    </div>
  </Frame>
);

// V2 — Big logo / minimal
const FooterMinimal = () => (
  <Frame dark padding="48px 56px">
    <H size={120} weight={700} tracking="-0.055em" upper style={{ lineHeight: 0.95 }}>
      The System.
    </H>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginTop: 32 }}>
      <div style={{ display: 'flex', gap: 40, fontFamily: WF.label, fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', opacity: 0.75 }}>
        <span>About</span><span>Programs</span><span>Team</span><span>Pricing</span><span>Contact</span>
      </div>
      <div style={{ display: 'flex', gap: 14 }}>
        {['IG', 'YT', 'TK', 'LI'].map((s) => (
          <Box key={s} stroke="rgba(255,255,255,0.4)" style={{ width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 600, letterSpacing: '0.05em' }}>{s}</Box>
        ))}
      </div>
    </div>
    <Rule color="rgba(255,255,255,0.15)" style={{ margin: '28px 0 14px' }} />
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, opacity: 0.55 }}>
      <Eyebrow>© SGTennisSystem 2025 · Barcelona, ES</Eyebrow>
      <Eyebrow>Made for the next generation</Eyebrow>
    </div>
    <Note style={{ position: 'absolute', top: 24, right: 56 }} arrow="left">
      bold logotype finish
    </Note>
  </Frame>
);

Object.assign(window, {
  PricingCards, PricingTable, PricingAsymmetric,
  ContactCentered, ContactSplit, ContactInline,
  FooterColumns, FooterMinimal,
});
