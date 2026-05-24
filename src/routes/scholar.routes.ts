import { Hono } from "hono";
import { ScholarController } from "../controllers/scholar.controller";

const scholarRoutes = new Hono();

scholarRoutes.post("/", ScholarController.create);
scholarRoutes.get("/", ScholarController.getAll);
scholarRoutes.get("/:id", ScholarController.getById);
scholarRoutes.put("/:id", ScholarController.update);
scholarRoutes.delete("/:id", ScholarController.delete);

export { scholarRoutes };
