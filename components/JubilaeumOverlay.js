// components/JubilaeumOverlay.js
// Festliches, animiertes Jubiläums-Overlay – wird NUR im Kiosk-Modus angezeigt.
import { useMemo } from 'react';
import { GOLD30_DATA_URI } from './gold30data';

export const JubilaeumOverlay = () => {
  // Zufällige, aber stabile Positionen für die Funkel-Partikel
  const sparkles = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 28; i++) {
      arr.push({
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 3 + Math.random() * 7,
        delay: Math.random() * 4,
        dur: 2.2 + Math.random() * 2.8
      });
    }
    return arr;
  }, []);

  return (
    <div className="jubi-overlay" data-testid="jubilaeum-overlay">
      <div className="jubi-vignette" />
      <div className="jubi-rays" />

      {/* Funkel-Partikel */}
      {sparkles.map((s, i) => (
        <span
          key={i}
          className="jubi-sparkle"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.dur}s`
          }}
        />
      ))}

      <div className="jubi-content">
        <div className="jubi-eyebrow">Rainer Westermann Kantine</div>

        <div className="jubi-thirty-wrap">
          <img src={GOLD30_DATA_URI} alt="" className="jubi-thirty" />
          <div
            className="jubi-shimmer"
            style={{
              WebkitMaskImage: `url(${GOLD30_DATA_URI})`,
              maskImage: `url(${GOLD30_DATA_URI})`,
              WebkitMaskRepeat: 'no-repeat',
              maskRepeat: 'no-repeat',
              WebkitMaskPosition: 'center',
              maskPosition: 'center',
              WebkitMaskSize: 'contain',
              maskSize: 'contain'
            }}
          />
        </div>

        <div className="jubi-headline">30&nbsp;JAHRE</div>
        <div className="jubi-sub">Herzlich willkommen zur Jubiläumsfeier</div>
      </div>

      <style jsx>{`
        .jubi-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          overflow: hidden;
          background:
            radial-gradient(ellipse at 50% 38%, #221a3d 0%, #14102a 45%, #0a0718 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          animation: jubiFadeIn 1s ease both;
        }
        .jubi-vignette {
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse at 50% 40%, rgba(255,210,120,0.10) 0%, rgba(0,0,0,0) 55%);
          pointer-events: none;
        }
        .jubi-rays {
          position: absolute;
          top: 38%;
          left: 50%;
          width: 160vmax;
          height: 160vmax;
          transform: translate(-50%, -50%);
          background: conic-gradient(
            from 0deg,
            rgba(255,215,130,0.00) 0deg,
            rgba(255,215,130,0.07) 14deg,
            rgba(255,215,130,0.00) 28deg,
            rgba(255,215,130,0.00) 32deg,
            rgba(255,215,130,0.06) 46deg,
            rgba(255,215,130,0.00) 60deg
          );
          animation: jubiSpin 48s linear infinite;
          pointer-events: none;
        }
        .jubi-content {
          position: relative;
          z-index: 2;
          text-align: center;
          padding: 2rem;
        }
        .jubi-eyebrow {
          color: #e9d9a8;
          letter-spacing: 0.42em;
          text-transform: uppercase;
          font-size: clamp(0.72rem, 2.4vw, 1.2rem);
          font-weight: 600;
          margin-bottom: clamp(1rem, 3vh, 2.2rem);
          opacity: 0;
          animation: jubiUp 1s ease 0.5s both;
        }
        .jubi-thirty-wrap {
          position: relative;
          display: inline-block;
          animation: jubiPop 1.4s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both;
        }
        .jubi-thirty {
          display: block;
          width: clamp(260px, 72vw, 820px);
          max-height: 52vh;
          object-fit: contain;
          filter: drop-shadow(0 10px 40px rgba(255,190,70,0.45));
          animation: jubiFloat 5.5s ease-in-out infinite, jubiGlow 3.2s ease-in-out infinite;
        }
        /* Glanz-Streifen, der über die 30 wandert */
        .jubi-shimmer {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            110deg,
            rgba(255,255,255,0) 42%,
            rgba(255,248,220,0.42) 50%,
            rgba(255,255,255,0.0) 58%
          );
          background-size: 260% 100%;
          background-repeat: no-repeat;
          background-position: -40% 0;
          mix-blend-mode: screen;
          opacity: 0;
          animation: jubiSweep 4.8s ease-in-out 1.6s infinite both;
          pointer-events: none;
        }
        .jubi-headline {
          margin-top: clamp(1rem, 3vh, 2rem);
          font-family: Georgia, 'Times New Roman', serif;
          font-weight: 700;
          letter-spacing: 0.14em;
          font-size: clamp(1.8rem, 7vw, 4.2rem);
          background: linear-gradient(180deg, #fff3cf 0%, #f0c968 45%, #d79a2b 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          text-shadow: 0 2px 18px rgba(255,180,60,0.25);
          opacity: 0;
          animation: jubiUp 1s ease 0.8s both;
        }
        .jubi-sub {
          margin-top: 0.6rem;
          color: #d8c7a0;
          font-size: clamp(0.95rem, 3vw, 1.6rem);
          font-weight: 400;
          letter-spacing: 0.04em;
          opacity: 0;
          animation: jubiUp 1s ease 1.1s both;
        }
        .jubi-sparkle {
          position: absolute;
          border-radius: 50%;
          background: radial-gradient(circle, #fff6d8 0%, #ffd873 40%, rgba(255,200,80,0) 72%);
          box-shadow: 0 0 10px 2px rgba(255,210,110,0.6);
          opacity: 0;
          animation-name: jubiTwinkle;
          animation-iteration-count: infinite;
          animation-timing-function: ease-in-out;
          pointer-events: none;
        }
        @keyframes jubiFadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes jubiPop {
          0% { transform: scale(0.6) translateY(30px); opacity: 0; }
          60% { opacity: 1; }
          100% { transform: scale(1) translateY(0); opacity: 1; }
        }
        @keyframes jubiFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-16px); }
        }
        @keyframes jubiGlow {
          0%, 100% { filter: drop-shadow(0 10px 36px rgba(255,185,60,0.38)); }
          50% { filter: drop-shadow(0 14px 54px rgba(255,210,90,0.72)); }
        }
        @keyframes jubiSweep {
          0% { background-position: -40% 0; opacity: 0; }
          10% { opacity: 1; }
          45% { opacity: 1; }
          55% { background-position: 150% 0; opacity: 0; }
          100% { background-position: 150% 0; opacity: 0; }
        }
        @keyframes jubiSpin { to { transform: translate(-50%, -50%) rotate(360deg); } }
        @keyframes jubiUp {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes jubiTwinkle {
          0%, 100% { opacity: 0; transform: scale(0.5); }
          50% { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
};
