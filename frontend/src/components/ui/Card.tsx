import { HTMLAttributes, ReactNode } from 'react';

type Props = HTMLAttributes<HTMLElement> & {
  featured?: boolean;
  flat?: boolean;
  title?: string;
  subtitle?: string;
  children: ReactNode;
};

export function Card({
  featured,
  flat,
  title,
  subtitle,
  children,
  className = '',
  ...props
}: Props) {
  return (
    <article
      className={[
        'card',
        featured && 'card--featured',
        flat && 'card--flat',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {title ? <h3 className="card__title">{title}</h3> : null}
      {subtitle ? <p className="card__subtitle">{subtitle}</p> : null}
      {children}
    </article>
  );
}
