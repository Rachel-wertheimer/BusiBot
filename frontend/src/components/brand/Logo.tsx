import { Link, LinkProps } from 'react-router-dom';
import logoSrc from '../../assets/logo.png';

export type LogoSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

type LogoProps = {
  size?: LogoSize;
  className?: string;
  variant?: 'default' | 'on-dark' | 'on-primary';
};

const sizeClass: Record<LogoSize, string> = {
  xs: 'logo--xs',
  sm: 'logo--sm',
  md: 'logo--md',
  lg: 'logo--lg',
  xl: 'logo--xl',
};

export function Logo({ size = 'md', className = '', variant = 'default' }: LogoProps) {
  return (
    <img
      src={logoSrc}
      alt="BusiBot"
      className={['logo', sizeClass[size], `logo--${variant}`, className].filter(Boolean).join(' ')}
      decoding="async"
    />
  );
}

type LogoLinkProps = LogoProps &
  Omit<LinkProps, 'children'> & {
    to?: string;
  };

export function LogoLink({
  to = '/',
  size = 'sm',
  variant = 'on-primary',
  className = '',
  ...linkProps
}: LogoLinkProps) {
  return (
    <Link
      to={to}
      className={['brand', className].filter(Boolean).join(' ')}
      aria-label="BusiBot home"
      {...linkProps}
    >
      <Logo size={size} variant={variant} />
    </Link>
  );
}
