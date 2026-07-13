import { serve } from "bun";
import { UserController } from "./adapters/controllers/UserController";
import { ListUserUsecase } from "./application/usecase/ListUserUsecase";
// import { createServer } from "./infrastructure/http/express/app";
import { createServer } from "./infrastructure/http/hono/app";
// import { createUserRoutes } from "./infrastructure/http/express/user.routes";
import { createUserRoutes } from "./infrastructure/http/hono/user.routes";

async function bootstrap() {
  const listUserUsecase = new ListUserUsecase();
  const userController = new UserController(listUserUsecase);

  const userRouter = createUserRoutes(userController);
  const app = createServer(userRouter);

  // const userRouter = createUserRoutes(userController);
  // const app = createServer(userRouter);

  const PORT = process.env.PORT || 3000;
  serve({
    fetch: app.fetch,
    port: PORT,
  });

  // app.listen(PORT, () => {
  //   console.log(`Server is running on port ${PORT}`);
  // });
}

bootstrap().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
