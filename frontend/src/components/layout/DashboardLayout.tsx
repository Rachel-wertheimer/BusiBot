import { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { Logo, LogoLink } from '../brand/Logo';

const navItems = [
  { to: '/dashboard', label: 'Overview', icon: '📊' },
  { to: '/dashboard', label: 'Chats', icon: '💬' },
  { to: '/dashboard', label: 'Settings', icon: '⚙️' },
] as const;

type Props = {
  title: string;
  children: ReactNode;
};

export function DashboardLayout({ title, children }: Props) {
  return (
    <div className="dashboard-shell">
      <div className="dashboard-mobile-bar">
        <LogoLink to="/" size="xs" variant="on-dark" />
        <span className="dashboard-mobile-bar__title">{title}</span>
      </div>
      <aside className="dashboard-sidebar" aria-label="Dashboard navigation">
        <div className="dashboard-sidebar__brand">
          <LogoLink to="/" size="md" variant="on-dark" />
        </div>
        <div className="dashboard-sidebar__profile">
          <div className="dashboard-sidebar__avatar" aria-hidden="true">
            👤
          </div>
          <span className="dashboard-sidebar__name">Business Admin</span>
        </div>
        <nav>
          <ul className="dashboard-nav">
            {navItems.map((item) => (
              <li key={item.label}>
                <NavLink
                  to={item.to}
                  end
                  className={({ isActive }) =>
                    `dashboard-nav__link${isActive ? ' dashboard-nav__link--active' : ''}`
                  }
                >
                  <span aria-hidden="true">{item.icon}</span>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
      <div className="dashboard-main">
        <header className="dashboard-main__header">
          <div className="dashboard-main__header-inner">
            <Logo size="xs" variant="default" className="dashboard-main__logo" />
            <h2>{title}</h2>
          </div>
        </header>
        {children}
      </div>
    </div>
  );
}
