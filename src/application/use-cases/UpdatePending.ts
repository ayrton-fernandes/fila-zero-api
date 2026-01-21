import { PendingRepository } from '../../domain/repositories/PendingRepository';
import { Pending, UpdatePendingInput } from '../../domain/entities/Pending';

export class UpdatePending {
  constructor(private pendingRepository: PendingRepository) {}

  async execute(id: string, data: UpdatePendingInput): Promise<Pending | null> {
    return await this.pendingRepository.update(id, data);
  }
}
