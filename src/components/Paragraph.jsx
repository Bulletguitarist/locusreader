import { AdaptiveWord } from './AdaptiveWord';

export function Paragraph({ data, index, eslLang, adaptEnabled, eyeStrainStyles, onHesitation, onAdaptation }) {
  const tokens = data.text.split(/(\s+)/);

  return (
    <p
      className={index === 0 ? 'drop-cap' : ''}
      style={{
        fontSize: `${eyeStrainStyles.fontSize}px`,
        lineHeight: eyeStrainStyles.lineHeight,
        fontWeight: eyeStrainStyles.fontWeight,
        marginBottom: '1.65em',
        color: '#1a1208',
        transition: 'font-size 0.5s, line-height 0.5s',
        fontFamily: 'var(--font-serif)',
      }}
    >
      {tokens.map((tok, i) => (
        <AdaptiveWord
          key={i}
          token={tok}
          paragraphWords={data.words}
          eslLang={eslLang}
          adaptEnabled={adaptEnabled}
          onHesitation={onHesitation}
          onAdaptation={(word, def) => onAdaptation(word, def, data)}
        />
      ))}
    </p>
  );
}
