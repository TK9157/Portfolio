import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'RJ Roshan Dev | TK9157 — Portfolio';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0a0a0f',
          backgroundImage:
            'radial-gradient(circle at 12% 18%, rgba(0, 255, 157, 0.16), transparent 42%), radial-gradient(circle at 88% 82%, rgba(56, 189, 248, 0.12), transparent 42%)',
          padding: '64px 72px',
          fontFamily: 'sans-serif',
          color: '#e4e4e7',
          position: 'relative',
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              padding: '10px 22px',
              borderRadius: '9999px',
              border: '1.5px solid rgba(0, 255, 157, 0.35)',
              backgroundColor: 'rgba(0, 255, 157, 0.08)',
              color: '#00ff9d',
              fontSize: '20px',
              fontWeight: 600,
              letterSpacing: '0.02em',
            }}
          >
            <div
              style={{
                width: '12px',
                height: '12px',
                borderRadius: '9999px',
                backgroundColor: '#00ff9d',
              }}
            />
            <span>Building • Trivandrum, IN</span>
          </div>

          <div
            style={{
              display: 'flex',
              fontSize: '22px',
              fontWeight: 700,
              color: '#a1a1aa',
              letterSpacing: '0.08em',
            }}
          >
            @TK9157
          </div>
        </div>

        {/* Center identity */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
          }}
        >
          <div
            style={{
              display: 'flex',
              fontSize: '84px',
              fontWeight: 800,
              color: '#ffffff',
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
            }}
          >
            RJ Roshan Dev
          </div>

          <div
            style={{
              display: 'flex',
              fontSize: '30px',
              fontWeight: 600,
              color: '#00ff9d',
            }}
          >
            &gt; Ethical Hacker | CTF Player | Full-Stack &amp; IoT Builder
          </div>

          <div
            style={{
              display: 'flex',
              fontSize: '24px',
              color: '#a1a1aa',
              marginTop: '6px',
            }}
          >
            GMHSS Thycaud • Little KITEs — State Level • Multi-Cam Event Streamer
          </div>
        </div>

        {/* Bottom strip */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            paddingTop: '28px',
            fontSize: '20px',
            color: '#71717a',
          }}
        >
          <div style={{ display: 'flex', gap: '20px' }}>
            <span style={{ color: '#e4e4e7' }}>Visual Mode</span>
            <span>•</span>
            <span style={{ color: '#00ff9d' }}>Terminal Mode</span>
            <span>•</span>
            <span style={{ color: '#38bdf8' }}>Private DM Relay</span>
          </div>
          <div style={{ display: 'flex', color: '#e4e4e7', fontWeight: 600 }}>
            tk9157-portfolio.vercel.app
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
