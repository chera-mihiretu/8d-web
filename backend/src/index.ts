import "dotenv/config";
import { createApp } from "./app.js";

const port = Number(process.env.PORT) || 3030;
const app = createApp();

const server = app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});

server.on("error", (error: NodeJS.ErrnoException) => {
  if (error.code === "EADDRINUSE") {
    console.error(
      `Port ${port} is already in use. Stop the other backend process and run npm run dev again.`,
    );
    process.exit(1);
  }
  throw error;
});
