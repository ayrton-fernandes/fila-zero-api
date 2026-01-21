import { PendingRepository } from '../../domain/repositories/PendingRepository';
import { Pending } from '../../domain/entities/Pending';

export class GetPendings {
  constructor(private pendingRepository: PendingRepository) {}

  async execute(): Promise<Pending[]> {
    return await this.pendingRepository.findAll();
  }
}
