import { Button } from '../ui/Button';

type Props = {
  name: string;
  price: string;
  period?: string;
  description?: string;
  features: string[];
  featured?: boolean;
  ctaLabel?: string;
};

export function PricingCard({
  name,
  price,
  period = '/month',
  description,
  features,
  featured,
  ctaLabel = 'Start now',
}: Props) {
  return (
    <article className={`pricing-card${featured ? ' pricing-card--featured' : ''}`}>
      {featured ? (
        <div style={{ textAlign: 'center', padding: 'var(--space-3)' }}>
          <span className="badge badge--featured">Most popular</span>
        </div>
      ) : null}
      <header className="pricing-card__header">
        <h3 className="pricing-card__name">{name}</h3>
        {description ? <p className="pricing-card__price">{description}</p> : null}
        <p className="pricing-card__price">
          <strong>
            {price}
            <span style={{ fontSize: 'var(--text-sm)', fontWeight: 500 }}>{period}</span>
          </strong>
        </p>
      </header>
      <div className="pricing-card__body">
        <ul className="pricing-card__features">
          {features.map((feature) => (
            <li key={feature}>
              <span className="pricing-card__check" aria-hidden="true">
                ✓
              </span>
              {feature}
            </li>
          ))}
        </ul>
      </div>
      <footer className="pricing-card__footer">
        <Button to="/contact" variant="primary" className="btn--lg">
          {ctaLabel}
        </Button>
      </footer>
    </article>
  );
}
