import { Hono } from "hono";
import { SupervisorController } from "../controllers/supervisor.controller";

const supervisorRoutes = new Hono();

supervisorRoutes.post("/", SupervisorController.create);

export { supervisorRoutes };
