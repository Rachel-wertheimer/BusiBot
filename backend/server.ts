import { app } from './app';
import { env } from './config/env';
import { prisma } from './config/prisma';

const port = env.port;
app.listen(port, () => console.log(`Server running on http://localhost:${port}`));

process.on('SIGINT', async () => {
  await prisma.$disconnect();
  process.exit(0);
});
