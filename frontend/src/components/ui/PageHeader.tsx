type Props = {
  title: string;
  subtitle?: string;
  centered?: boolean;
};

export function PageHeader({ title, subtitle, centered = true }: Props) {
  return (
    <header className={`page-header${centered ? '' : ''}`}>
      <h1>{title}</h1>
      {subtitle ? <p>{subtitle}</p> : null}
    </header>
  );
}
