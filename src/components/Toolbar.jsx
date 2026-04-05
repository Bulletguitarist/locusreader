import { motion } from 'framer-motion';

function ComprehensionRing({ value }) {
  const r = 14;
  const circ = 2 * Math.PI * r;
  const fill = (value / 100) * circ;
  return (
    <div style={{ position: 'relative', width: '36px', height: '36px', flexShrink: 0 }}>
      <svg width="36" height="36" viewBox="0 0 36 36" style={{ transform: 'rotate(-90deg)' }}>
        <circle cx="18" cy="18" r={r} fill="none" stroke="var(--border)" strokeWidth="3" />
        <motion.circle cx="18" cy="18" r={r} fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round"
          animate={{ strokeDasharray: `${fill.toFixed(1)} ${circ.toFixed(1)}` }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '8px', fontFamily: 'var(--font-mono)', color: 'var(--accent)', fontWeight: 600 }}>
        {value}%
      </div>
    </div>
  );
}

function ToolBtn({ label, active, onClick, title }) {
  return (
    <button onClick={onClick} title={title} style={{
      background: active ? 'var(--accent)' : 'none',
      border: `1px solid ${active ? 'var(--accent)' : 'var(--border)'}`,
      borderRadius: '7px', padding: '5px 11px', cursor: 'pointer',
      fontSize: '11px', color: active ? '#fff' : 'var(--text-muted)',
      fontFamily: 'var(--font-mono)', transition: 'all 0.2s', whiteSpace: 'nowrap',
    }}>
      {label}
    </button>
  );
}

export function Toolbar({ visible, comprehension, eslLang, onEslChange, adaptEnabled, onToggleAdapt,
  teleVisible, onToggleTele, onUpload, onReview, progress }) {
  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: 'var(--bg-primary)', borderBottom: '1px solid var(--border)',
      transition: 'opacity 0.35s ease, transform 0.35s ease',
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(-100%)',
      pointerEvents: visible ? 'all' : 'none',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0.65rem 1.5rem', maxWidth: '900px', margin: '0 auto', gap: '12px' }}>

        {/* Left: Logo + ring */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
          <span style={{ fontFamily: 'var(--font-serif)', fontSize: '15px', fontWeight: 600,
            color: 'var(--accent)', letterSpacing: '0.06em' }}>
            Locus
          </span>
          <ComprehensionRing value={comprehension} />
        </div>

        {/* Right: Controls */}
        <div style={{ display: 'flex', gap: '6px', alignItems: 'center', flexWrap: 'wrap' }}>

          {/* ESL Language selector */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px' }}>
            <span style={{ fontSize: '9px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>भाषा</span>
            <select value={eslLang} onChange={e => onEslChange(e.target.value)} style={{
              fontFamily: 'var(--font-mono)', fontSize: '11px', background: 'var(--bg-primary)',
              border: '1px solid var(--border)', borderRadius: '7px', padding: '4px 7px',
              color: 'var(--text-muted)', cursor: 'pointer',
            }}>
              <option value="none">No ESL</option>
              <option value="es">Español</option>
              <option value="fr">Français</option>
              <option value="hi">हिन्दी</option>
            </select>
          </div>

          <ToolBtn
            label={adaptEnabled ? '✓ Adapt' : 'Adapt'}
            active={adaptEnabled}
            onClick={onToggleAdapt}
            title="Definitions auto-dikhana ON/OFF karo"
          />
          <ToolBtn
            label="Telemetry"
            active={teleVisible}
            onClick={onToggleTele}
            title="Live reading stats dikhao"
          />
          <ToolBtn
            label="Upload"
            active={false}
            onClick={onUpload}
            title="Apni .txt ya .md file upload karo"
          />
          <ToolBtn
            label="Review"
            active={false}
            onClick={onReview}
            title="Jinhe samajhna mushkil laga unka review sheet"
          />
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ height: '2px', background: 'var(--border)' }}>
        <motion.div animate={{ width: `${progress}%` }} transition={{ duration: 0.3 }}
          style={{ height: '100%', background: 'var(--accent)' }} />
      </div>
    </div>
  );
}
