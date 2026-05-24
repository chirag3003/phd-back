import { Hono } from "hono";
import { SupervisorController } from "../controllers/supervisor.controller";

const supervisorRoutes = new Hono();

supervisorRoutes.post("/", SupervisorController.create);
supervisorRoutes.get("/", SupervisorController.getAll);
supervisorRoutes.get("/:id", SupervisorController.getById);
supervisorRoutes.put("/:id", SupervisorController.update);
supervisorRoutes.delete("/:id", SupervisorController.delete);

export { supervisorRoutes };
