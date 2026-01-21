import { DashboardData } from '../entities/Dashboard';

export interface DashboardRepository {
  getDashboardData(batchId?: string): Promise<DashboardData>;
}
