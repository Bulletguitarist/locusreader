import { motion, AnimatePresence } from 'framer-motion';

function Bar({ value, color = '#8b5e3c' }) {
  return (
    <div style={{ height: '3px', background: '#e8e4de', borderRadius: '2px', marginTop: '5px', overflow: 'hidden' }}>
      <motion.div
        animate={{ width: `${value}%` }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        style={{ height: '100%', background: color, borderRadius: '2px' }}
      />
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2px' }}>
      <span style={{ color: 'var(--text-muted)', fontSize: '10px' }}>{label}</span>
      <span style={{ color: '#8b5e3c', fontSize: '10px', fontWeight: 500 }}>{value}</span>
    </div>
  );
}

export function TelemetryPanel({ visible, telemetry, eyeStrainLevel }) {
  const frictionColor = telemetry.friction < 25 ? '#22c55e' : telemetry.friction < 55 ? '#f59e0b' : '#ef4444';

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ duration: 0.25 }}
          style={{
            position: 'fixed',
            right: '1.5rem',
            top: '5rem',
            width: '190px',
            background: 'var(--bg-primary)',
            border: '1px solid var(--border)',
            borderRadius: '10px',
            padding: '1rem',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '10px',
            color: 'var(--text-muted)',
            zIndex: 50,
            boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
          }}
        >
          <div style={{ fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: '10px', paddingBottom: '8px', borderBottom: '1px solid var(--border)' }}>
            live telemetry
          </div>

          <Row label="scroll velocity" value={telemetry.scrollVelLabel} />
          <Bar value={telemetry.scrollVel} />

          <div style={{ marginTop: '10px' }} />
          <Row label="session dwell" value={telemetry.sessionTime} />
          <Bar value={Math.min(100, (telemetry.dwellTime / 300) * 100)} />

          <div style={{ marginTop: '10px' }} />
          <Row label="friction" value={telemetry.frictionLabel} />
          <Bar value={telemetry.friction} color={frictionColor} />

          <div style={{ marginTop: '10px' }} />
          <Row label="eye strain" value={`${Math.round(eyeStrainLevel)}%`} />
          <Bar value={eyeStrainLevel} color="#f59e0b" />

          <div style={{ marginTop: '10px', paddingTop: '8px', borderTop: '1px solid var(--border)' }}>
            <Row label="words flagged" value={telemetry.flaggedWords} />
            <Row label="adaptations" value={telemetry.adaptations} />
            <Row label="comprehension" value={`${telemetry.comprehension}%`} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
