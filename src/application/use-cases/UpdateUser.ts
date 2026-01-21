import { User } from '../../domain/entities/User';
import { UserRepository } from '../../domain/repositories/UserRepository';

export class UpdateUser {
  constructor(private userRepository: UserRepository) {}

  async execute(
    id: string,
    data: Partial<Omit<User, 'id' | 'created_at'>>
  ): Promise<User | null> {
    return await this.userRepository.update(id, data);
  }
}
