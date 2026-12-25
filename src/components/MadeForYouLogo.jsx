import React from 'react';

export function MadeForYouLogo({ size = 28, dark = false, showText = true, stacked = false }) {
  const gradId = dark ? 'mfyGradDark' : 'mfyGradLight';

  return (
    <div
      style={{
        display: 'inline-flex',
        flexDirection: stacked ? 'column' : 'row',
        alignItems: 'center',
        gap: stacked ? 6 : 7,
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="MadeForYou emblem"
      >
        <defs>
          <linearGradient id={gradId} x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={dark ? '#ffbcdb' : '#f25ca6'} />
            <stop offset="50%" stopColor={dark ? '#fff0ad' : '#9c6ae8'} />
            <stop offset="100%" stopColor={dark ? '#c7b8ff' : '#e6a528'} />
          </linearGradient>
        </defs>
        <circle
          cx="24"
          cy="24"
          r="21"
          fill={dark ? 'rgba(255,244,214,0.14)' : 'rgba(255,228,242,0.75)'}
          stroke={`url(#${gradId})`}
          strokeWidth="2.4"
        />
        <path
          d="M24 34.5C24 34.5 11.5 26.8 11.5 19.2C11.5 15.2 14.6 12.2 18.4 12.2C20.9 12.2 22.9 13.5 24 15.5C25.1 13.5 27.1 12.2 29.6 12.2C33.4 12.2 36.5 15.2 36.5 19.2C36.5 26.8 24 34.5 24 34.5Z"
          fill={`url(#${gradId})`}
        />
        <path
          d="M17.5 10.5L20 14L24 8.5L28 14L30.5 10.5"
          stroke={dark ? '#ffe89a' : '#e6a528'}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="24" cy="7.5" r="1.8" fill={dark ? '#fff4c2' : '#f5b93a'} />
      </svg>

      {showText && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: stacked ? 'center' : 'flex-start',
            lineHeight: 1,
          }}
        >
          <span
            className={dark ? 'hud-brand-text dark' : 'hud-brand-text'}
            style={stacked ? { fontSize: '1.45rem' } : undefined}
          >
            MadeForYou
          </span>
          {stacked && (
            <span
              style={{
                fontSize: '0.66rem',
                fontWeight: 700,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                marginTop: 3,
                color: dark ? '#ff2e3f' : '#b00020',
                textShadow: dark ? '0 1px 6px rgba(18, 4, 24, 0.9)' : 'none',
              }}
            >
              Crafted With Magic
            </span>
          )}
        </div>
      )}
    </div>
  );
}
