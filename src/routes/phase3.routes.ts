import { Hono } from "hono";
import { Phase3Controller } from "../controllers/phase3.controller";

const phase3Routes = new Hono();

phase3Routes.post("/", Phase3Controller.create);
phase3Routes.get("/", Phase3Controller.getAll);
phase3Routes.get("/scholar/:scholarId", Phase3Controller.getByScholarId);
phase3Routes.get("/:id", Phase3Controller.getById);
phase3Routes.put("/:id", Phase3Controller.update);
//phase3Routes.delete("/:id", Phase3Controller.delete);

export { phase3Routes };
