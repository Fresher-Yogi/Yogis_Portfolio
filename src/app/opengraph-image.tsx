import { ImageResponse } from 'next/og';
import { PROFILE_DATA } from '@/data/projects';

export const alt = 'Yogi Bisht — Frontend Developer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0a0a0a',
          padding: '72px',
          color: '#f5f5f5',
          fontFamily: 'sans-serif',
          border: '1px solid #292929',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            fontSize: 24,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: '#a0a0a0',
          }}
        >
          <span
            style={{
              display: 'block',
              width: 10,
              height: 10,
              borderRadius: '50%',
              backgroundColor: '#ceff1a',
            }}
          />
          Portfolio / 2026
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div
            style={{
              fontSize: 104,
              fontWeight: 700,
              letterSpacing: '-0.04em',
              lineHeight: 1,
            }}
          >
            Yogi Bisht
          </div>
          <div
            style={{
              fontSize: 34,
              color: '#ceff1a',
              letterSpacing: '-0.01em',
            }}
          >
            Frontend Developer
          </div>
          <div
            style={{
              maxWidth: '860px',
              fontSize: 24,
              lineHeight: 1.5,
              color: '#a0a0a0',
            }}
          >
            Building responsive digital experiences with clean code &amp; motion.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid #292929',
            paddingTop: '24px',
            fontSize: 20,
            letterSpacing: '0.08em',
            color: '#6b6b6b',
          }}
        >
          <span>React.js · TypeScript · Next.js · SCSS</span>
          <span>{PROFILE_DATA.location}</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
