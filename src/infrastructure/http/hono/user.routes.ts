import { Hono } from "hono";
import type { UserController } from "../../../adapters/controllers/UserController";

export function createUserRoutes(userController: UserController) {
  const router = new Hono();
  
  router.get("/users", async (c) => {
    const users = await userController.listUsers();
    return c.json(users);
  });
  
  return router;
}
