import { Router } from "express";
import { getVerifiedUserFromRequest } from "../auth/auth.service.js";
import { createSignedUpload, listUserUploads } from "./uploads.service.js";
import { validateSignUploadInput } from "./uploads.validation.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const user = await getVerifiedUserFromRequest(req);
    if (!user) {
      res.status(401).json({ error: "Sign in with a verified account to view uploads" });
      return;
    }

    const uploads = await listUserUploads(user.id);
    res.json({ uploads });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to list uploads";
    res.status(500).json({ error: message });
  }
});

router.post("/sign", async (req, res) => {
  try {
    const user = await getVerifiedUserFromRequest(req);
    if (!user) {
      res.status(401).json({ error: "Sign in with a verified account to upload" });
      return;
    }

    const validation = validateSignUploadInput(req.body);
    if (!validation.ok) {
      res.status(400).json({ error: validation.error });
      return;
    }

    const { contentType } = req.body as { contentType?: string };
    const result = await createSignedUpload(user.id, {
      fileName: validation.fileName,
      fileSize: validation.fileSize,
      contentType,
    });

    res.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected error";
    res.status(500).json({ error: message });
  }
});

export default router;
