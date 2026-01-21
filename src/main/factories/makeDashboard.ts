import { GetDashboardData } from '../../application/use-cases/GetDashboardData';
import { MockDashboardRepository } from '../../infrastructure/repositories/MockDashboardRepository';

export const makeDashboard = () => {
  const dashboardRepository = new MockDashboardRepository();
  return new GetDashboardData(dashboardRepository);
};
