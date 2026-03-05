import React from 'react';

const items = [
  'Specialty Espresso', 'Single Origin Beans', 'Cold Brew Masters',
  'Pour Over Perfection', 'Seasonal Drinks', 'Artisan Pastries',
  'Free WiFi', 'Cozy Workspace',
];

const Marquee = () => {
  return (
    <div style={{
      width: '100%',
      overflow: 'hidden',
      borderTop: '1px solid rgba(212,168,83,0.15)',
      borderBottom: '1px solid rgba(212,168,83,0.15)',
      background: 'rgba(139,94,60,0.08)',
      padding: '16px 0',
      position: 'relative',
    }}>
      <style>{`
        @keyframes marquee-scroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-track {
          animation: marquee-scroll 32s linear infinite;
        }
        .marquee-track:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div className="marquee-track" style={{ display: 'flex', width: 'max-content' }}>
        {[0, 1].map((copy) => (
          <div key={copy} style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
            {items.map((item, idx) => (
              <div
                key={`${copy}-${idx}`}
                style={{ display: 'flex', alignItems: 'center', whiteSpace: 'nowrap' }}
              >
                <span style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: '0.78rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: 'rgba(245,239,230,0.75)',
                  padding: '0 32px',
                  whiteSpace: 'nowrap',
                }}>
                  {item}
                </span>
                {/* Gold separator dot */}
                <span style={{
                  display: 'inline-block',
                  width: '5px',
                  height: '5px',
                  borderRadius: '50%',
                  background: '#d4a853',
                  flexShrink: 0,
                }} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
