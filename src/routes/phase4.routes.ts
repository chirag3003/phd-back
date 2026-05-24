import { Hono } from "hono";
import { Phase4Controller } from "../controllers/phase4.controller";

const phase4Routes = new Hono();

phase4Routes.post("/", Phase4Controller.create);
phase4Routes.get("/", Phase4Controller.getAll);
phase4Routes.get("/scholar/:scholarId", Phase4Controller.getByScholarId);
phase4Routes.get("/:id", Phase4Controller.getById);
phase4Routes.put("/:id", Phase4Controller.update);
//phase4Routes.delete("/:id", Phase4Controller.delete);

export { phase4Routes };
