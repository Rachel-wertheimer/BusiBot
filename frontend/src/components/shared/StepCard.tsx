type Props = {
  step: number;
  title: string;
  description: string;
  icon: string;
};

export function StepCard({ step, title, description, icon }: Props) {
  return (
    <article className="feature-card animate-in">
      <div className="feature-card__icon" aria-hidden="true">
        {icon}
      </div>
      <span className="feature-card__step">Step {step}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}
