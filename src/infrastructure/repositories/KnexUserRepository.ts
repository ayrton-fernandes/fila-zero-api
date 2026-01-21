import { UserRepository } from '../../domain/repositories/UserRepository';
import { User } from '../../domain/entities/User';
import db from '../database/connection';

export class KnexUserRepository implements UserRepository {
  async create(user: User): Promise<User> {
    await db('users').insert(user);
    return user;
  }

  async findAll(): Promise<User[]> {
    return db('users').select('*');
  }

  async findById(id: string): Promise<User | null> {
    const user = await db('users').where({ id }).first();
    return user || null;
  }
}
