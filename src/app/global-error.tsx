'use client';

export default function GlobalError({ retry }: { retry: () => void }) {
  return (
    <html lang='en'>
      <body>
        <h1>Something went wrong</h1>
        <button type='button' onClick={retry}>
          Try again
        </button>
      </body>
    </html>
  );
}
