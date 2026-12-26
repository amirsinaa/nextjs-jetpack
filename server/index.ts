import cors from 'cors';
import express from 'express';
import next from 'next';

const dev = process.env.NODE_ENV !== 'production';

async function startServer() {
  const app = next({ dev });
  await app.prepare();

  const port = Number(process.env.PORT || process.env.NEXT_PUBLIC_PORT || 3000);
  const host = process.env.HOST || undefined;
  const handle = app.getRequestHandler();

  const server = express();
  server.use(cors());
  server.all('/{*path}', (req, res) => handle(req, res));

  server.listen({ port, host }, (error?: Error) => {
    if (error) throw error;
    console.log(`> Ready on http://localhost:${port}`);
  });
}

startServer().catch((error) => {
  console.error(error);
  process.exit(1);
});
