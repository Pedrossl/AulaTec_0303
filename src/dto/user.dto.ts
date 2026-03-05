import { User } from '../interfaces/user.interface';

export type CreateUserDTO = Pick<User, 'name' | "email" | 'password'>
export type UpdateUserDTO = Partial<Pick<User, "name" | "email" | "password">>;
