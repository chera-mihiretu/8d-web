import { Router } from "express";
import { getVerifiedUserFromRequest } from "../auth/auth.service.js";
import { parseAudioSettings, isValidCacheKey } from "./audio.validation.js";
import {
  createPreviewReadStream,
  generatePreview,
  getCachedPreviewPath,
  previewFileExists,
} from "./audio.service.js";

const router = Router();

router.post("/preview", async (req, res) => {
  try {
    const user = await getVerifiedUserFromRequest(req);
    if (!user) {
      res.status(401).json({ error: "Sign in with a verified account to preview audio" });
      return;
    }

    const { path: storagePath, settings: rawSettings } = req.body as {
      path?: string;
      settings?: unknown;
    };

    if (!storagePath) {
      res.status(400).json({ error: "Invalid storage path" });
      return;
    }

    const settings = parseAudioSettings(rawSettings);
    if (!settings) {
      res.status(400).json({ error: "Invalid audio settings" });
      return;
    }

    const result = await generatePreview(user.id, storagePath, settings);
    res.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Preview generation failed";
    const status = message.includes("Invalid storage path") ? 400 : message.includes("not found") ? 404 : 500;
    res.status(status).json({ error: message });
  }
});

router.get("/preview/stream/:cacheKey", async (req, res) => {
  try {
    const user = await getVerifiedUserFromRequest(req);
    if (!user) {
      res.status(401).json({ error: "Sign in with a verified account to preview audio" });
      return;
    }

    const { cacheKey } = req.params;

    if (!isValidCacheKey(cacheKey)) {
      res.status(400).json({ error: "Invalid preview id" });
      return;
    }

    const cachedPath = getCachedPreviewPath(cacheKey);

    if (!(await previewFileExists(cachedPath))) {
      res.status(404).json({ error: "Preview not found. Generate it first." });
      return;
    }

    res.setHeader("Content-Type", "audio/mpeg");
    res.setHeader("Cache-Control", "public, max-age=3600");
    createPreviewReadStream(cachedPath).pipe(res);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to stream preview";
    res.status(500).json({ error: message });
  }
});

export default router;
