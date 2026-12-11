// A user as the server sees it. The hash never leaves the server.
export interface User {
  id: number;
  email: string;
  passwordHash: string;
}

export type UserResponse = Omit<User, "passwordHash">;

export interface UserRepository {
  findByEmail(email: string): Promise<User | undefined>;
  // undefined when email is already registered
  create(
    email: string,
    passwordHash: string
  ): Promise<UserResponse | undefined>;
}