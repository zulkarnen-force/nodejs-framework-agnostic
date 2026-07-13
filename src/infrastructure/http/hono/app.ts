import { Hono } from "hono";

export function createServer(userRouter: Hono): Hono {
  const app = new Hono();
  app.route("/api/v1", userRouter);
  return app;
}
