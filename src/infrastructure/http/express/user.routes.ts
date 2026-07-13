import type { UserController } from "../../../adapters/controllers/UserController";
import { Router } from "express";

export function createUserRoutes(userController: UserController): Router {
  const router = Router();

  router.get("/users", async (req, res) => {
    const users = await userController.listUsers();
    res.json(users);
  });

  return router;
}
