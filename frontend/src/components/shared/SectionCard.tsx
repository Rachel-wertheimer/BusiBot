import { PropsWithChildren } from 'react';

type Props = PropsWithChildren<{
  title: string;
  subtitle?: string;
  dir?: 'ltr' | 'rtl';
}>;

export function SectionCard({ title, subtitle, children, dir }: Props) {
  return (
    <section className="card" dir={dir}>
      <h2 className="card__title">{title}</h2>
      {subtitle ? <p className="card__subtitle">{subtitle}</p> : null}
      {children}
    </section>
  );
}
