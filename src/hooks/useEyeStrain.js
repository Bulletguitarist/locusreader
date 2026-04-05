import { useState, useEffect } from 'react';

export function useEyeStrain() {
  const [eyeStrainLevel, setEyeStrainLevel] = useState(0); // 0-100
  const [styles, setStyles] = useState({
    fontSize: 18,
    lineHeight: 1.85,
    fontWeight: 400,
    bgWarmth: 0,
  });

  useEffect(() => {
    const startTime = Date.now();

    const interval = setInterval(() => {
      const elapsedMins = (Date.now() - startTime) / 60000;
      const level = Math.min(100, elapsedMins * 5); // Reaches 100 at 20 min
      setEyeStrainLevel(level);

      setStyles({
        fontSize: 18 + (level / 100) * 2,          // 18px → 20px
        lineHeight: 1.85 + (level / 100) * 0.45,    // 1.85 → 2.3
        fontWeight: 400 + Math.floor((level / 100) * 100), // 400 → 500
        bgWarmth: level,                             // drives CSS hsl shift
      });
    }, 5000); // check every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const getBgColor = () => {
    const warmth = styles.bgWarmth;
    const sat = Math.max(15, 55 - warmth * 0.4);
    const light = Math.max(88, 97 - warmth * 0.07);
    return `hsl(38, ${sat.toFixed(0)}%, ${light.toFixed(0)}%)`;
  };

  return { eyeStrainLevel, styles, getBgColor };
}
