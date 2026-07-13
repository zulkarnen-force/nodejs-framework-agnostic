import type { ListUserUsecase } from "../../application/usecase/ListUserUsecase";

export class UserController {
  constructor(private listUserUsecase: ListUserUsecase) {}

  async listUsers() {
    const users = await this.listUserUsecase.execute();
    return users;
  }
}
