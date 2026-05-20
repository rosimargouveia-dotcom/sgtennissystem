// Wireframe primitive kit — low-fi shapes, handwritten annotations.
// All components attached to window for cross-script consumption.

const WF = {
  ink: '#1a1a1a',
  inkSoft: '#5a5a55',
  paper: '#fafaf7',
  paperWarm: '#f4f1ea',
  line: '#1a1a1a',
  lineSoft: '#bcbab2',
  terracotta: '#C4452A',
  terracottaInk: '#8a2f1c',
  navy: '#1E3A5F',
  hand: '"Caveat", cursive',
  label: '"Space Grotesk", "Helvetica Neue", sans-serif',
  mono: '"JetBrains Mono", ui-monospace, monospace',
};

// inject web fonts + shared styles once
if (typeof document !== 'undefined' && !document.getElementById('wf-fonts')) {
  const link = document.createElement('link');
  link.id = 'wf-fonts';
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=Caveat:wght@500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap';
  document.head.appendChild(link);

  const s = document.createElement('style');
  s.id = 'wf-styles';
  s.textContent = `
    .wf-frame { font-family: ${WF.label}; color: ${WF.ink}; }
    .wf-frame *, .wf-frame *:before, .wf-frame *:after { box-sizing: border-box; }
    .wf-hand { font-family: ${WF.hand}; color: ${WF.terracotta}; line-height: 1; }
    .wf-mono { font-family: ${WF.mono}; }
    .wf-eyebrow {
      font-family: ${WF.label}; font-weight: 500; font-size: 11px;
      letter-spacing: 0.22em; text-transform: uppercase; opacity: 0.7;
    }
    .wf-photo-pattern {
      background-image: repeating-linear-gradient(45deg,
        rgba(0,0,0,0.07) 0 1px, transparent 1px 9px);
      background-color: #ecead f;
    }
  `;
  document.head.appendChild(s);
}

// ─── Frame ────────────────────────────────────────────────────────
const Frame = ({ dark, padding = 0, style, children }) => (
  <div className="wf-frame" style={{
    width: '100%', height: '100%', position: 'relative', overflow: 'hidden',
    background: dark ? '#15243b' : WF.paper,
    color: dark ? '#f3f1ec' : WF.ink,
    padding,
    ...style,
  }}>{children}</div>
);

// ─── Box (bordered rect, optional dashed/filled) ───────────────────
const Box = ({ dashed, fill, stroke, radius = 4, pad, style, children }) => (
  <div style={{
    border: `1.5px ${dashed ? 'dashed' : 'solid'} ${stroke || 'currentColor'}`,
    background: fill || 'transparent',
    borderRadius: radius,
    padding: pad,
    ...style,
  }}>{children}</div>
);

// ─── Bar / Skeleton text line ──────────────────────────────────────
const Bar = ({ w = '100%', h = 8, opacity = 0.85, color, radius, style }) => (
  <div style={{
    width: w, height: h, background: color || 'currentColor',
    opacity, borderRadius: radius ?? h / 2, ...style,
  }} />
);

// Skeleton paragraph: stack of bars
const Para = ({ lines = 3, w = '100%', h = 7, gap = 8, lastW = '60%', color, opacity, style }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap, width: w, ...style }}>
    {Array.from({ length: lines }).map((_, i) => (
      <Bar key={i} w={i === lines - 1 ? lastW : '100%'} h={h} color={color} opacity={opacity} />
    ))}
  </div>
);

// ─── Photo placeholder (diagonal hatch + label) ────────────────────
const Photo = ({ label = 'photo', dark, radius = 4, style }) => (
  <div style={{
    background: dark
      ? 'repeating-linear-gradient(45deg, #243956 0 1px, transparent 1px 10px), #1a2d4a'
      : 'repeating-linear-gradient(45deg, rgba(0,0,0,0.10) 0 1px, transparent 1px 10px), #ece9df',
    border: `1.5px solid ${dark ? 'rgba(255,255,255,0.25)' : WF.ink}`,
    borderRadius: radius,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: WF.mono, fontSize: 11,
    color: dark ? 'rgba(255,255,255,0.55)' : 'rgba(0,0,0,0.5)',
    textTransform: 'lowercase', letterSpacing: '0.05em',
    minHeight: 40,
    ...style,
  }}>[ {label} ]</div>
);

// ─── Avatar circle ────────────────────────────────────────────────
const Avatar = ({ size = 48, dark, style }) => (
  <div style={{
    width: size, height: size, borderRadius: '50%', flexShrink: 0,
    background: dark
      ? 'repeating-linear-gradient(45deg, #243956 0 1px, transparent 1px 7px), #1a2d4a'
      : 'repeating-linear-gradient(45deg, rgba(0,0,0,0.12) 0 1px, transparent 1px 7px), #e6e3d8',
    border: `1.5px solid ${dark ? 'rgba(255,255,255,0.3)' : WF.ink}`,
    ...style,
  }} />
);

// ─── Logo mark (wireframe stand-in for SG monogram) ────────────────
const Logo = ({ dark, scale = 1, lockup = true }) => (
  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 * scale }}>
    <div style={{
      width: 34 * scale, height: 34 * scale,
      border: `1.8px solid ${dark ? '#f3f1ec' : WF.ink}`,
      borderRadius: 3,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: WF.label, fontWeight: 700, fontSize: 14 * scale,
      letterSpacing: '-0.06em',
      position: 'relative',
    }}>
      <span style={{ position: 'relative', zIndex: 2 }}>S</span>
      <span style={{
        marginLeft: -4 * scale, color: WF.terracotta, position: 'relative', zIndex: 1,
      }}>G</span>
    </div>
    {lockup && (
      <div style={{
        fontFamily: WF.label, fontWeight: 700, fontSize: 11 * scale,
        letterSpacing: '0.18em',
      }}>SGTENNISSYSTEM</div>
    )}
  </div>
);

// ─── Nav bar ──────────────────────────────────────────────────────
const Nav = ({ dark, items = ['About', 'Programs', 'Team', 'Pricing', 'Contact'], cta }) => (
  <div style={{
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    padding: '20px 48px',
    borderBottom: `1px solid ${dark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.08)'}`,
  }}>
    <Logo dark={dark} />
    <div style={{
      display: 'flex', gap: 30, alignItems: 'center',
      fontFamily: WF.label, fontSize: 11, letterSpacing: '0.16em',
      textTransform: 'uppercase', opacity: 0.8,
    }}>
      {items.map((t, i) => <span key={i}>{t}</span>)}
      {cta && <Btn size="sm">{cta}</Btn>}
    </div>
  </div>
);

// ─── Button ───────────────────────────────────────────────────────
const Btn = ({ children, variant = 'primary', size = 'md', onDark, style }) => {
  const sizes = {
    sm: { p: '8px 14px', f: 10 },
    md: { p: '13px 24px', f: 11 },
    lg: { p: '17px 32px', f: 12 },
  };
  const s = sizes[size];
  const primary = variant === 'primary';
  const ghost = variant === 'ghost';
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 8,
      padding: s.p,
      background: primary ? WF.terracotta : 'transparent',
      color: primary ? '#fff' : (onDark ? '#f3f1ec' : WF.ink),
      border: ghost
        ? 'none'
        : `1.5px solid ${primary ? WF.terracotta : 'currentColor'}`,
      fontFamily: WF.label, fontWeight: 600, fontSize: s.f,
      letterSpacing: '0.14em', textTransform: 'uppercase',
      borderRadius: 2, whiteSpace: 'nowrap',
      ...style,
    }}>{children}{primary && <span style={{ fontSize: s.f - 1 }}>→</span>}</span>
  );
};

// ─── Hand-written annotation ──────────────────────────────────────
const Hand = ({ children, size = 18, color = WF.terracotta, style }) => (
  <span className="wf-hand" style={{ fontSize: size, color, ...style }}>{children}</span>
);

// Annotation with optional arrow indicator
const Note = ({ children, arrow = 'left', size = 17, style }) => (
  <div style={{
    display: 'inline-flex', alignItems: 'center', gap: 4,
    color: WF.terracotta, ...style,
  }}>
    {arrow === 'left' && <span style={{ fontSize: 18 }}>↖</span>}
    {arrow === 'down' && <span style={{ fontSize: 18 }}>↓</span>}
    {arrow === 'up' && <span style={{ fontSize: 18 }}>↑</span>}
    <Hand size={size}>{children}</Hand>
    {arrow === 'right' && <span style={{ fontSize: 18 }}>↗</span>}
  </div>
);

// ─── Icon placeholder (geometric square mark) ─────────────────────
const IconBox = ({ size = 44, dark, accent, style }) => (
  <div style={{
    width: size, height: size,
    border: `1.5px solid ${dark ? 'rgba(255,255,255,0.5)' : WF.ink}`,
    background: accent ? WF.terracotta : 'transparent',
    color: accent ? '#fff' : 'inherit',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: WF.mono, fontSize: 12, opacity: 0.9,
    flexShrink: 0,
    ...style,
  }}>◇</div>
);

// ─── Heading (real text) ──────────────────────────────────────────
const H = ({ children, size = 32, weight = 700, tracking = '-0.02em', upper, style }) => (
  <div style={{
    fontFamily: WF.label, fontWeight: weight, fontSize: size,
    letterSpacing: tracking, lineHeight: 1.05,
    textTransform: upper ? 'uppercase' : 'none',
    ...style,
  }}>{children}</div>
);

// ─── Eyebrow ──────────────────────────────────────────────────────
const Eyebrow = ({ children, color, style }) => (
  <div className="wf-eyebrow" style={{ color: color || 'inherit', ...style }}>
    {children}
  </div>
);

// ─── Divider line ─────────────────────────────────────────────────
const Rule = ({ vertical, length = '100%', thickness = 1, color, dashed, style }) => (
  <div style={{
    width: vertical ? thickness : length,
    height: vertical ? length : thickness,
    background: dashed ? 'none' : (color || 'currentColor'),
    borderLeft: vertical && dashed ? `${thickness}px dashed ${color || 'currentColor'}` : undefined,
    borderTop: !vertical && dashed ? `${thickness}px dashed ${color || 'currentColor'}` : undefined,
    opacity: 0.6,
    ...style,
  }} />
);

// ─── Form field ───────────────────────────────────────────────────
const Field = ({ label, w = '100%', h = 38, dark, value, style }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, width: w, ...style }}>
    <div style={{
      fontFamily: WF.label, fontSize: 10, letterSpacing: '0.16em',
      textTransform: 'uppercase', opacity: 0.7,
    }}>{label}</div>
    <div style={{
      height: h,
      borderBottom: `1.5px solid ${dark ? 'rgba(255,255,255,0.4)' : WF.ink}`,
      display: 'flex', alignItems: 'flex-end', paddingBottom: 6,
      fontFamily: WF.label, fontSize: 13, opacity: value ? 0.85 : 0.3,
    }}>{value || ''}</div>
  </div>
);

Object.assign(window, {
  WF, Frame, Box, Bar, Para, Photo, Avatar, Logo, Nav, Btn,
  Hand, Note, IconBox, H, Eyebrow, Rule, Field,
});
