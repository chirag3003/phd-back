import { Hono } from "hono";
import { ApiResponse } from "../lib/api-response.ts";
import { supervisorRoutes } from "./supervisor.routes.ts";
import { scholarRoutes } from "./scholar.routes.ts";
import { phase1Routes } from "./phase1.routes.ts";
import { phase2Routes } from "./phase2.routes.ts";
import { phase3Routes } from "./phase3.routes.ts";
import { phase4Routes } from "./phase4.routes.ts";
import { uploadRoutes } from "./upload.routes.ts";
const routes = new Hono();

// Register resource routes
routes.route("/supervisors", supervisorRoutes);
routes.route("/scholars", scholarRoutes);
routes.route("/phase1", phase1Routes);
routes.route("/phase2", phase2Routes);
routes.route("/phase3", phase3Routes);
routes.route("/phase4", phase4Routes);
routes.route("/uploads", uploadRoutes);

export { routes };
