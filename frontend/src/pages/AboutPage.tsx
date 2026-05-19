import { PageHeader } from '../components/ui/PageHeader';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export function AboutPage() {
  return (
    <div className="page">
      <PageHeader
        title="About BusiBot"
        subtitle="We help businesses automate customer communication with reliable AI chatbots."
      />
      <div className="grid grid--2">
        <Card title="Our mission">
          <p className="text-secondary">
            BusiBot empowers teams to deliver instant, accurate answers around the clock —
            without sacrificing the personal touch your customers expect.
          </p>
        </Card>
        <Card title="Why choose us">
          <ul className="pricing-card__features" style={{ listStyle: 'none' }}>
            {[
              'Fast setup in minutes',
              'Hebrew & English support',
              'Enterprise-grade security',
              'Transparent analytics',
            ].map((item) => (
              <li key={item}>
                <span className="pricing-card__check" aria-hidden="true">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>
        </Card>
      </div>
      <div className="text-center" style={{ marginTop: 'var(--space-10)' }}>
        <Button to="/contact" variant="accent" className="btn--lg">
          Get in touch
        </Button>
      </div>
    </div>
  );
}
