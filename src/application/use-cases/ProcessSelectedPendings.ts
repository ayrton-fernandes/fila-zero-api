import { PendingRepository } from '../../domain/repositories/PendingRepository';

export class ProcessSelectedPendings {
  constructor(private pendingRepository: PendingRepository) {}

  async execute(ids: string[]): Promise<boolean> {
    return await this.pendingRepository.processSelected(ids);
  }
}
