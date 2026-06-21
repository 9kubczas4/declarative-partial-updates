import { createShowcaseServer } from './src/server.mjs';

const port = Number(process.env.PORT ?? 3000);
const server = createShowcaseServer();

server.listen(port, () => {
  console.log(`DPU showcase running at http://localhost:${port}`);
});
