import { motion, AnimatePresence } from 'framer-motion';

export function ReviewSheet({ visible, reviewData, onClear }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3 }}
          style={{
            borderTop: '2px solid #8b5e3c',
            padding: '2rem',
            marginTop: '3rem',
            borderRadius: '0 0 12px 12px',
            background: 'var(--bg-secondary)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{
              fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.12em',
              color: '#8b5e3c', fontFamily: "'JetBrains Mono', monospace", margin: 0,
            }}>
              session review sheet
            </h3>
            {reviewData.length > 0 && (
              <button
                onClick={onClear}
                style={{
                  background: 'none', border: '1px solid var(--border)', borderRadius: '6px',
                  padding: '3px 8px', cursor: 'pointer', fontSize: '10px',
                  color: 'var(--text-muted)', fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                clear
              </button>
            )}
          </div>

          {reviewData.length === 0 ? (
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', fontStyle: 'italic' }}>
              Hover slowly over complex words while reading to build your review sheet.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {reviewData.map((item, i) => (
                <motion.div
                  key={item.term}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}
                >
                  <span style={{
                    fontWeight: 500, minWidth: '160px', fontSize: '14px',
                    fontFamily: "'Lora', serif", color: 'var(--text-primary)',
                  }}>
                    {item.term}
                  </span>
                  <span style={{ fontSize: '13px', color: 'var(--text-muted)', fontStyle: 'italic', lineHeight: 1.6 }}>
                    {item.context}
                  </span>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
