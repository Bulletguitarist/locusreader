import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

function stripMarkdown(raw) {
  return raw
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/\*(.+?)\*/g, '$1')
    .replace(/__(.+?)__/g, '$1')
    .replace(/_(.+?)_/g, '$1')
    .replace(/`(.+?)`/g, '$1')
    .replace(/\[(.+?)\]\(.+?\)/g, '$1')
    .replace(/!\[.*?\]\(.+?\)/g, '')
    .replace(/^[-*+]\s+/gm, '')
    .replace(/^\d+\.\s+/gm, '')
    .replace(/^>\s+/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function UploadZone({ onLoad }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  const processFile = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const raw = e.target.result;
      const cleaned = stripMarkdown(raw);
      const lines = cleaned.split('\n\n').filter(l => l.trim().length > 30);
      const title = lines[0]?.slice(0, 80) || file.name;
      const paragraphs = lines.slice(1).map((l, i) => ({
        id: `up${i}`,
        text: l.replace(/\n/g, ' ').trim(),
        words: {},
      }));
      onLoad(title, file.name, paragraphs);
    };
    reader.readAsText(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
      style={{
        border: `2px dashed ${dragging ? '#8b5e3c' : 'var(--border)'}`,
        borderRadius: '12px',
        padding: '2.5rem',
        textAlign: 'center',
        cursor: 'pointer',
        background: dragging ? 'rgba(139,94,60,0.04)' : 'transparent',
        transition: 'all 0.2s',
        margin: '2rem 0',
      }}
    >
      <div style={{ fontSize: '28px', marginBottom: '0.75rem' }}>⬆</div>
      <p style={{ fontSize: '13px', color: 'var(--text-muted)', fontFamily: "'JetBrains Mono', monospace" }}>
        Drop a .txt or .md file here, or click to browse
      </p>
      <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '6px', opacity: 0.6 }}>
        Markdown formatting is automatically stripped
      </p>
      <input
        ref={inputRef}
        type="file"
        accept=".txt,.md"
        style={{ display: 'none' }}
        onChange={(e) => processFile(e.target.files[0])}
      />
    </motion.div>
  );
}
