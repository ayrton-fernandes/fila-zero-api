import { User } from '../entities/User';

export interface UserRepository {
  create(user: Omit<User, 'id' | 'created_at'>): Promise<User>;
  findAll(): Promise<User[]>;
  findById(id: string): Promise<User | null>;
  update(id: string, data: Partial<Omit<User, 'id' | 'created_at'>>): Promise<User | null>;
  delete(id: string): Promise<boolean>;
}
