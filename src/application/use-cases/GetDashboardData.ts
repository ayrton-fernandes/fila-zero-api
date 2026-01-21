import { DashboardData } from '../../domain/entities/Dashboard';
import { DashboardRepository } from '../../domain/repositories/DashboardRepository';

export class GetDashboardData {
  constructor(private dashboardRepository: DashboardRepository) {}

  async execute(batchId?: string): Promise<DashboardData> {
    return await this.dashboardRepository.getDashboardData(batchId);
  }
}
