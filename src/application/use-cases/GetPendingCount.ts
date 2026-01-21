import { PendingRepository } from '../../domain/repositories/PendingRepository';

export class GetPendingCount {
  constructor(private pendingRepository: PendingRepository) {}

  async execute(): Promise<number> {
    return await this.pendingRepository.countPending();
  }
}
