import { DashboardData } from '../../domain/entities/Dashboard';
import { DashboardRepository } from '../../domain/repositories/DashboardRepository';

export class MockDashboardRepository implements DashboardRepository {
  private mockData: DashboardData = {
    whatsAppStats: {
      sent: 650,
      limit: 1000,
      status: 'normal',
      resetInfo: 'Limite diário do WhatsApp Business • Reset automático à meia-noite',
    },
    stats: {
      totalProcessed: 1247,
      totalProcessedPeriod: 'Últimos 30 dias',
      yesCount: 892,
      yesPercentage: 71.5,
      noCount: 234,
      noPercentage: 18.8,
      notMeCount: 78,
      notMePercentage: 6.3,
      pendingCount: 43,
    },
    recentUploads: [
      {
        id: '1',
        batchNumber: 'Lote 003',
        date: '13/01/2026 14:32',
        registryCount: 156,
        userName: 'Maria Silva',
      },
      {
        id: '2',
        batchNumber: 'Lote 002',
        date: '12/01/2026 09:15',
        registryCount: 243,
        userName: 'João Santos',
      },
      {
        id: '3',
        batchNumber: 'Lote 001',
        date: '11/01/2026 16:48',
        registryCount: 189,
        userName: 'Ana Costa',
      },
    ],
    statusDistribution: [
      {
        label: 'SIM',
        count: 892,
        percentage: 71.5,
        color: '#22c55e',
      },
      {
        label: 'NÃO',
        count: 234,
        percentage: 18.8,
        color: '#ef4444',
      },
      {
        label: 'NÃO SOU EU',
        count: 78,
        percentage: 6.3,
        color: '#f59e0b',
      },
      {
        label: 'Pendentes',
        count: 43,
        percentage: 3.4,
        color: '#6b7280',
      },
    ],
  };

  async getDashboardData(batchId?: string): Promise<DashboardData> {
    // Simula delay de rede
    await new Promise((resolve) => setTimeout(resolve, 100));

    // Se tiver batchId específico, poderia filtrar os dados
    // Por enquanto retorna os mesmos dados mockados
    return this.mockData;
  }
}
