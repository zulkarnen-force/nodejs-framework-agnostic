export interface CreateUserRequestDTO extends CreateUserResponseDTO {}

export interface CreateUserResponseDTO {
  id: string;
  name: string;
}

export interface UserResponseDTO {
  name: string;
  email: string;
}
