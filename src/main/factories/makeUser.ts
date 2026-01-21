import { MockUserRepository } from '../../infrastructure/repositories/MockUserRepository';
import { CreateUser } from '../../application/use-cases/CreateUser';
import { GetUsers } from '../../application/use-cases/GetUsers';
import { GetUserById } from '../../application/use-cases/GetUserById';
import { UpdateUser } from '../../application/use-cases/UpdateUser';
import { DeleteUser } from '../../application/use-cases/DeleteUser';

const userRepository = new MockUserRepository();

export const makeCreateUser = () => new CreateUser(userRepository);
export const makeGetUsers = () => new GetUsers(userRepository);
export const makeGetUserById = () => new GetUserById(userRepository);
export const makeUpdateUser = () => new UpdateUser(userRepository);
export const makeDeleteUser = () => new DeleteUser(userRepository);
