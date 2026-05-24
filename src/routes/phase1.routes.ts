import { Hono } from "hono";
import { Phase1Controller } from "../controllers/phase1.controller";

const phase1Routes = new Hono();

phase1Routes.post("/", Phase1Controller.create);
phase1Routes.get("/", Phase1Controller.getAll);
phase1Routes.get("/scholar/:scholarId", Phase1Controller.getByScholarId);
phase1Routes.get("/:id", Phase1Controller.getById);
phase1Routes.put("/:id", Phase1Controller.update);
//phase1Routes.delete("/:id", Phase1Controller.delete);

export { phase1Routes };
