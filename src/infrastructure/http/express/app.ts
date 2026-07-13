import express, { Router } from "express";

export function createServer(userRouter: Router) {
  const app = express();
  app.use(express.json());

  app.use("/api/v1", userRouter);

  return app;
}
