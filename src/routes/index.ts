import { Hono } from "hono";
import { userRoutes } from "./user.routes.ts";
import { postRoutes } from "./post.routes.ts";
import { ApiResponse } from "../lib/api-response.ts";
import { supervisorRoutes } from "./supervisor.routes.ts";

const routes = new Hono();

// Register resource routes
routes.route("/users", userRoutes);
routes.route("/posts", postRoutes);
routes.route("/supervisors", supervisorRoutes);

export { routes };
