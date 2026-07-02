import cors from "cors";
import express from "express";
import { audioRouter } from "./modules/audio/index.js";
import { uploadsRouter } from "./modules/uploads/index.js";

export function createApp() {
  const app = express();

  app.use(
    cors({
      origin: process.env.CORS_ORIGIN ?? "http://localhost:3000",
    }),
  );
  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  app.use("/api/uploads", uploadsRouter);
  app.use("/api/audio", audioRouter);

  return app;
}
