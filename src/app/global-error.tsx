'use client';

export default function GlobalError({ retry }: { retry: () => void }) {
  return (
    <html lang='en'>
      <body
        style={{
          margin: 0,
          padding: '4rem 2rem',
          background: '#a4be7b',
          color: '#12241a',
          fontFamily: 'sans-serif',
        }}
      >
        <h1>Something went wrong</h1>
        <button
          type='button'
          onClick={retry}
          style={{
            padding: '0.75rem 1.25rem',
            border: 0,
            background: '#12241a',
            color: '#f5f8f0',
            font: 'inherit',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
