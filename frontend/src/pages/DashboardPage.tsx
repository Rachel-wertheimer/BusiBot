import { useEffect } from 'react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { LoadingState } from '../components/ui/LoadingState';
import { useAppDispatch, useAppSelector } from '../hooks/reduxHooks';
import { loadDashboard } from '../slices/dashboardSlice';

export function DashboardPage() {
  const dispatch = useAppDispatch();
  const { stats, loading, error } = useAppSelector((state) => state.dashboard);

  useEffect(() => {
    dispatch(loadDashboard());
  }, [dispatch]);

  if (loading) {
    return (
      <DashboardLayout title="Admin Dashboard">
        <LoadingState label="Loading dashboard..." />
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout title="Admin Dashboard">
        <p className="error-text" role="alert">
          {error}
        </p>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Admin Dashboard">
      <div className="dashboard-grid">
        <article className="stat-card">
          <p className="stat-card__label">Business</p>
          <p className="stat-card__value">{stats?.businessName ?? '—'}</p>
        </article>
        <article className="stat-card">
          <p className="stat-card__label">Total Chats</p>
          <p className="stat-card__value">{stats?.totalChats ?? 0}</p>
          <p className="stat-card__trend">↑ Active this week</p>
        </article>
        <article className="stat-card">
          <p className="stat-card__label">Used Budget</p>
          <p className="stat-card__value">${stats?.usedBudget ?? 0}</p>
        </article>
        <article className="stat-card dashboard-grid__wide">
          <p className="stat-card__label">Embed code</p>
          <pre className="code-block" aria-label="Embed snippet">
{`<script src="https://busibot.app/widget.js"></script>
<div data-busibot-id="your-id"></div>`}
          </pre>
        </article>
        <article className="stat-card">
          <p className="stat-card__label">Bot status</p>
          <p className="stat-card__value" style={{ fontSize: 'var(--text-lg)' }}>
            🟢 Online
          </p>
        </article>
      </div>
    </DashboardLayout>
  );
}
