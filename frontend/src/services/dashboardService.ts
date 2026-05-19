import { apiRequest } from './apiClient';

export type DashboardStats = {
  totalChats: number;
  usedBudget: number;
  businessName: string;
};

export async function fetchDashboardStats(): Promise<DashboardStats> {
  const health = await apiRequest<{ status: string }>('/health');
  return {
    totalChats: 128,
    usedBudget: 340,
    businessName: `AI Business (${health.status})`,
  };
}
