import type { User } from "../../../domain/entities/User";

export interface UserRepository {
  list(): Promise<User[]>;
}