import { ReactNode } from 'react';
import { Logo } from '../brand/Logo';

type Props = {
  title: string;
  subtitle?: string;
  children: ReactNode;
};

export function AuthLayout({ title, subtitle, children }: Props) {
  return (
    <div className="auth-layout">
      <div className="auth-card">
        <div className="auth-card__logo">
          <Logo size="lg" variant="default" />
        </div>
        <h1 className="auth-card__title">{title}</h1>
        {subtitle ? <p className="auth-card__subtitle">{subtitle}</p> : null}
        {children}
      </div>
    </div>
  );
}
