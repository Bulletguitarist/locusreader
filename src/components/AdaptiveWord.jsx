import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SAMPLE_PARAGRAPHS, COMPLEX_WORD_MAP, ESL_COGNATES } from '../data/sampleText';

function findDefinition(token, paragraphWords, eslLang) {
  const clean = token.toLowerCase().replace(/[^a-z\-]/g, '');
  if (clean.length < 4) return null;

  const tryESL = (val) => {
    if (eslLang && eslLang !== 'none' && val[eslLang]) {
      return { text: val[eslLang], type: 'esl' };
    }
    return null;
  };

  const tryEnglish = (val) => {
    if (val.simple) return { text: '→ ' + val.simple, type: 'simple' };
    if (val.def)    return { text: val.def, type: 'def' };
    return null;
  };

  const wordMatches = (key) => {
    const keyWords = key.toLowerCase().replace(/[^a-z\s\-]/g, '').split(/\s+/);
    return keyWords.some(kw => kw.length >= 4 && (kw === clean || clean.startsWith(kw) || kw.startsWith(clean)));
  };

  // 1. Paragraph-specific words
  if (paragraphWords) {
    for (const [key, val] of Object.entries(paragraphWords)) {
      if (wordMatches(key)) {
        return tryESL(val) || tryEnglish(val);
      }
    }
  }

  // 2. All sample paragraph word maps (works for uploaded docs too)
  for (const para of SAMPLE_PARAGRAPHS) {
    if (!para.words) continue;
    for (const [key, val] of Object.entries(para.words)) {
      if (wordMatches(key)) {
        return tryESL(val) || tryEnglish(val);
      }
    }
  }

  // 3. Global ESL cognates
  if (eslLang && eslLang !== 'none') {
    const cognates = ESL_COGNATES[eslLang] || {};
    for (const [key, val] of Object.entries(cognates)) {
      const kc = key.toLowerCase().replace(/[^a-z]/g, '');
      if (kc === clean || clean.startsWith(kc) || kc.startsWith(clean)) {
        return { text: val, type: 'esl' };
      }
    }
  }

  // 4. Simple word swaps
  if (COMPLEX_WORD_MAP[clean]) {
    return { text: '→ ' + COMPLEX_WORD_MAP[clean], type: 'simple' };
  }

  return null;
}

export function AdaptiveWord({ token, paragraphWords, eslLang, adaptEnabled, onHesitation, onAdaptation }) {
  const [def, setDef] = useState(null);
  const [isHovered, setIsHovered] = useState(false);

  // Always-fresh refs — no stale closure issues
  const enterTimeRef  = useRef(null);
  const eslLangRef    = useRef(eslLang);
  const adaptRef      = useRef(adaptEnabled);
  const defRef        = useRef(def);
  const paraWordsRef  = useRef(paragraphWords);

  useEffect(() => { eslLangRef.current   = eslLang;       }, [eslLang]);
  useEffect(() => { adaptRef.current     = adaptEnabled;  }, [adaptEnabled]);
  useEffect(() => { defRef.current       = def;           }, [def]);
  useEffect(() => { paraWordsRef.current = paragraphWords;}, [paragraphWords]);

  const isWhitespace = /^\s+$/.test(token);

  const handleMouseEnter = () => {
    setIsHovered(true);
    enterTimeRef.current = Date.now();
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (!enterTimeRef.current) return;
    const dwell = Date.now() - enterTimeRef.current;
    enterTimeRef.current = null;

    if (!adaptRef.current) return;
    if (dwell > 650 && !defRef.current) {
      onHesitation?.(token);
      const found = findDefinition(token, paraWordsRef.current, eslLangRef.current);
      if (found) {
        setDef(found);
        onAdaptation?.(token, found);
      }
    }
  };

  if (isWhitespace) return <span>{token}</span>;

  const defColors = {
    esl:    { bg: '#dbeafe', border: '#93c5fd', text: '#1e3a8a' },
    simple: { bg: '#fef3c7', border: '#fbbf24', text: '#78350f' },
    def:    { bg: '#dcfce7', border: '#4ade80', text: '#14532d' },
  };
  const colors = def ? defColors[def.type] : null;

  return (
    <span style={{ display: 'inline', position: 'relative' }}>
      <span
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          borderRadius: '2px',
          padding: '0 1px',
          cursor: 'text',
          transition: 'background 0.15s',
          background: isHovered
            ? 'rgba(122,79,42,0.15)'
            : def ? 'rgba(122,79,42,0.07)' : 'transparent',
          borderBottom: def ? '1px dotted #7a4f2a' : 'none',
        }}
      >
        {token}
      </span>

      <AnimatePresence>
        {def && (
          <motion.span
            initial={{ opacity: 0, y: -3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            style={{
              display: 'inline-block',
              background: colors.bg,
              border: `1px solid ${colors.border}`,
              borderRadius: '5px',
              padding: '2px 8px',
              fontSize: '0.73em',
              color: colors.text,
              marginLeft: '5px',
              fontFamily: 'var(--font-mono)',
              fontStyle: 'normal',
              verticalAlign: 'middle',
              lineHeight: 1.5,
              whiteSpace: 'nowrap',
              fontWeight: 500,
              letterSpacing: '0.01em',
            }}
          >
            {def.text}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
