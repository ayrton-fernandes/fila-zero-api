import { UserRepository } from '../../domain/repositories/UserRepository';
import { User } from '../../domain/entities/User';

export class MockUserRepository implements UserRepository {
  private users: User[] = [
    {
      id: '1',
      name: 'Administrador',
      email: 'admin@filazer.com',
      created_at: new Date('2026-01-10T10:00:00'),
    },
    {
      id: '2',
      name: 'Maria Silva',
      email: 'maria.silva@filazer.com',
      created_at: new Date('2026-01-11T14:30:00'),
    },
    {
      id: '3',
      name: 'João Santos',
      email: 'joao.santos@filazer.com',
      created_at: new Date('2026-01-12T09:15:00'),
    },
    {
      id: '4',
      name: 'Ana Costa',
      email: 'ana.costa@filazer.com',
      created_at: new Date('2026-01-13T16:45:00'),
    },
  ];

  private nextId = 5;

  async create(user: Omit<User, 'id' | 'created_at'>): Promise<User> {
    const newUser: User = {
      ...user,
      id: String(this.nextId++),
      created_at: new Date(),
    };
    this.users.push(newUser);
    return newUser;
  }

  async findAll(): Promise<User[]> {
    return [...this.users];
  }

  async findById(id: string): Promise<User | null> {
    const user = this.users.find((u) => u.id === id);
    return user || null;
  }

  async update(id: string, data: Partial<Omit<User, 'id' | 'created_at'>>): Promise<User | null> {
    const index = this.users.findIndex((u) => u.id === id);
    if (index === -1) return null;

    this.users[index] = {
      ...this.users[index],
      ...data,
    };

    return this.users[index];
  }

  async delete(id: string): Promise<boolean> {
    const index = this.users.findIndex((u) => u.id === id);
    if (index === -1) return false;

    this.users.splice(index, 1);
    return true;
  }
}
