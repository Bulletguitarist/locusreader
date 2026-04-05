import { useState, useEffect, useRef, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Toolbar } from './components/Toolbar';
import { TelemetryPanel } from './components/TelemetryPanel';
import { Paragraph } from './components/Paragraph';
import { UploadZone } from './components/UploadZone';
import { ReviewSheet } from './components/ReviewSheet';
import { useTelemetry } from './hooks/useTelemetry';
import { usePersistence } from './hooks/usePersistence';
import { useEyeStrain } from './hooks/useEyeStrain';
import { SAMPLE_PARAGRAPHS } from './data/sampleText';
import './App.css';

export default function App() {
  const [paragraphs, setParagraphs] = useState(SAMPLE_PARAGRAPHS);
  const [chapterTitle, setChapterTitle] = useState('The Architecture of Cognition');
  const [chapterMeta, setChapterMeta] = useState('Chapter 4 · Estimated read: 5 min');
  const [teleVisible, setTeleVisible] = useState(false);
  const [adaptEnabled, setAdaptEnabled] = useState(true);
  const [eslLang, setEslLang] = useState('none');
  const [showUpload, setShowUpload] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [progress, setProgress] = useState(0);
  const [notice, setNotice] = useState('');
  const [noticeVisible, setNoticeVisible] = useState(false);
  const [showGuide, setShowGuide] = useState(true);

  const scrollRef = useRef(null);
  const { telemetry, recordScroll, recordWordHesitation, recordAdaptation, decayFriction } = useTelemetry();
  const { scrollDepth, reviewData, persistScroll, addReviewItem, clearSession } = usePersistence();
  const { eyeStrainLevel, styles: eyeStrainStyles, getBgColor } = useEyeStrain();

  const showNoticeMsg = useCallback((msg) => {
    setNotice(msg);
    setNoticeVisible(true);
    setTimeout(() => setNoticeVisible(false), 2800);
  }, []);

  useEffect(() => {
    if (scrollDepth > 0 && scrollRef.current) {
      setTimeout(() => {
        scrollRef.current.scrollTop = scrollDepth;
        showNoticeMsg('Reading position restore ho gayi ✓');
      }, 400);
    }
    setTimeout(() => setShowGuide(false), 5000);
  }, []);

  const handleScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    recordScroll(el.scrollTop);
    const total = el.scrollHeight - el.clientHeight;
    const pct = total > 0 ? (el.scrollTop / total) * 100 : 0;
    setProgress(pct);
    persistScroll(el.scrollTop);
    decayFriction();
  }, [recordScroll, persistScroll, decayFriction]);

  const handleAdaptation = useCallback((word, defFound, paraData) => {
    recordAdaptation();
    let context = defFound.text.replace('→ ', '');
    if (paraData?.words) {
      for (const [key, val] of Object.entries(paraData.words)) {
        const keyClean = key.toLowerCase().replace(/[^a-z\s]/g, '');
        const wordClean = word.toLowerCase().replace(/[^a-z]/g, '');
        if (keyClean.split(/\s+/).some(k => k === wordClean || wordClean.includes(k) || k.includes(wordClean))) {
          context = val.def || val.simple || context;
          addReviewItem(key, context);
          return;
        }
      }
    }
    addReviewItem(word, context);
  }, [recordAdaptation, addReviewItem]);

  const handleFileLoad = useCallback((title, filename, paras) => {
    setChapterTitle(title);
    setChapterMeta('Uploaded: ' + filename + ' · ' + paras.length + ' paragraphs');
    setParagraphs(paras);
    setShowUpload(false);
    showNoticeMsg('Document load ho gaya — ab words pe hover karo ✓');
  }, [showNoticeMsg]);

  return (
    <div ref={scrollRef} onScroll={handleScroll}
      style={{ minHeight: '100vh', background: getBgColor(), overflowY: 'auto', overflowX: 'hidden', transition: 'background 2s ease' }}>

      <Toolbar
        visible={true}
        comprehension={telemetry.comprehension}
        eslLang={eslLang}
        onEslChange={setEslLang}
        adaptEnabled={adaptEnabled}
        onToggleAdapt={() => setAdaptEnabled(v => !v)}
        teleVisible={teleVisible}
        onToggleTele={() => setTeleVisible(v => !v)}
        onUpload={() => { setShowUpload(v => !v); setShowReview(false); }}
        onReview={() => { setShowReview(v => !v); setShowUpload(false); }}
        progress={progress}
      />

      <TelemetryPanel visible={teleVisible} telemetry={telemetry} eyeStrainLevel={eyeStrainLevel} />

      <AnimatePresence>
        {showGuide && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            style={{ position: 'fixed', bottom: '4rem', left: '50%', transform: 'translateX(-50%)',
              background: '#7a4f2a', color: '#fff', padding: '10px 20px', borderRadius: '20px',
              fontSize: '12px', fontFamily: 'var(--font-mono)', whiteSpace: 'nowrap', zIndex: 200 }}>
            💡 Kisi bhi word pe 1 second ruko — definition aa jayegi
          </motion.div>
        )}
      </AnimatePresence>

      <div style={{ maxWidth: '660px', margin: '0 auto', padding: '6rem 2rem 6rem' }}>
        <AnimatePresence>
          {showUpload && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
              <UploadZone onLoad={handleFileLoad} />
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 style={{
            fontFamily: 'var(--font-serif)', fontSize: '32px', fontWeight: 600,
            lineHeight: 1.25, marginBottom: '0.6rem',
            color: '#1a1208',
          }}>
            {chapterTitle}
          </h1>
          <div style={{ fontSize: '11px', color: '#5a4e42', fontFamily: 'var(--font-mono)',
            marginBottom: '2.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid #d8d0c4' }}>
            {chapterMeta}
          </div>
        </motion.div>

        {paragraphs.map((para, i) => (
          <motion.div key={para.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 + i * 0.06 }}>
            <Paragraph
              data={para} index={i} eslLang={eslLang}
              adaptEnabled={adaptEnabled} eyeStrainStyles={eyeStrainStyles}
              onHesitation={recordWordHesitation}
              onAdaptation={handleAdaptation}
            />
          </motion.div>
        ))}

        <ReviewSheet visible={showReview} reviewData={reviewData}
          onClear={() => { clearSession(); showNoticeMsg('Session clear ho gaya'); }} />
      </div>

      <AnimatePresence>
        {noticeVisible && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            style={{ position: 'fixed', bottom: '1.5rem', left: '50%', transform: 'translateX(-50%)',
              background: '#1a1208', color: '#faf8f4', padding: '8px 18px', borderRadius: '20px',
              fontSize: '12px', fontFamily: 'var(--font-mono)', whiteSpace: 'nowrap', zIndex: 200, pointerEvents: 'none' }}>
            {notice}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
