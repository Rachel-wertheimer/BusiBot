type Props = {
  icon: string;
  title: string;
  description: string;
  wide?: boolean;
};

export function ScenarioCard({ icon, title, description, wide }: Props) {
  return (
    <article className={`scenario-card${wide ? ' scenario-card--wide' : ''}`}>
      <div className="scenario-card__icon" aria-hidden="true">
        {icon}
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}
