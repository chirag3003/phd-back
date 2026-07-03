import { Hono } from "hono";
import { UploadController } from "../controllers/upload.controller";

const uploadRoutes = new Hono();

uploadRoutes.post("/presign", UploadController.getPresignedUrl);

export { uploadRoutes };
