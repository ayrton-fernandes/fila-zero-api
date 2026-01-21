import { PendingRepository } from '../../domain/repositories/PendingRepository';
import { Pending } from '../../domain/entities/Pending';

export class GetPendingById {
  constructor(private pendingRepository: PendingRepository) {}

  async execute(id: string): Promise<Pending | null> {
    return await this.pendingRepository.findById(id);
  }
}
