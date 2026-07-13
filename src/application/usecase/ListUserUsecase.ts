import type { UserResponseDTO } from "../dtos/CreateUserDTO";

export class ListUserUsecase {
  async execute(): Promise<UserResponseDTO[]> {
    const users = new Promise((resolve, reject) => {
      resolve([
        {
          id: 1,
          name: "John Doe",
        },
        {
          id: 2,
          name: "Jane Doe",
        },
      ]);
    });
    const data = await users;
    return data as UserResponseDTO[];
  }
}
