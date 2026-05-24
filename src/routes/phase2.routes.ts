import { Hono } from "hono";
import { Phase2Controller } from "../controllers/phase2.controller";

const phase2Routes = new Hono();

phase2Routes.post("/", Phase2Controller.create);
phase2Routes.get("/", Phase2Controller.getAll);
phase2Routes.get("/scholar/:scholarId", Phase2Controller.getByScholarId);
phase2Routes.get("/:id", Phase2Controller.getById);
phase2Routes.put("/:id", Phase2Controller.update);
//phase2Routes.delete("/:id", Phase2Controller.delete);

export { phase2Routes };
