import { Logo } from '../components/brand/Logo';
import { Button } from '../components/ui/Button';
import { ChatPreview } from '../components/shared/ChatPreview';
import { ScenarioCard } from '../components/shared/ScenarioCard';
import heroIllustration from '../assets/hero-illustration.svg';

const scenarios = [
  {
    icon: '⏰',
    title: 'מענה מאוחר מדי',
    description: 'לקוחות מחכים שעות לתשובה ועוזבים את השיחה.',
    wide: true,
  },
  {
    icon: '🌙',
    title: 'לידים אבודים בלילה',
    description: 'פניות מחוץ לשעות הפעילות נשארות ללא מענה.',
  },
  {
    icon: '📉',
    title: 'לקוחות עוברים למתחרים',
    description: 'חוסר זמינות גורם לאובדן הזדמנויות מכירה.',
  },
  {
    icon: '💸',
    title: 'הכנסה שמתפספסת',
    description: 'שאלות חוזרות שוחקות את הצוות במקום לצמוח.',
    wide: true,
  },
];

export function HomePage() {
  return (
    <div className="page">
      <section className="hero">
        <div className="hero__content">
          <Logo size="md" variant="default" className="hero__brand-logo" />
          <span className="badge">AI Business Chatbot</span>
          <h1>Build a smart chatbot for your business</h1>
          <p>
            Launch quickly, serve customers 24/7, and manage everything from one
            clean dashboard — inspired by modern SaaS design.
          </p>
          <div className="hero__actions">
            <Button to="/pricing" variant="primary" className="btn--lg">
              Start now
            </Button>
            <Button to="/how-it-works" variant="outline" className="btn--lg">
              See how it works
            </Button>
          </div>
        </div>
        <div className="hero__visual">
          <div className="hero__blob" aria-hidden="true" />
          <img
            alt="Business chatbot illustration"
            src={heroIllustration}
            className="hero__image"
          />
        </div>
      </section>

      <section dir="rtl" aria-labelledby="pain-points-title">
        <div className="section-banner">
          <h2 id="pain-points-title">זה נשמע מוכר?</h2>
          <p>עסקים מאבדים לידים, זמן וכסף בגלל מענה איטי ולא עקבי.</p>
        </div>
        <div className="grid grid--pain-points grid--2">
          {scenarios.map((item) => (
            <ScenarioCard key={item.title} {...item} />
          ))}
        </div>
        <p className="text-center text-secondary" style={{ marginTop: 'var(--space-8)' }}>
          המערכת שלנו פותרת את זה עם בוט עסקי חכם, מהיר ומדויק.
        </p>
      </section>

      <section style={{ marginTop: 'var(--space-16)' }}>
        <div className="page-header">
          <h2>Preview your bot</h2>
          <p>See how BusiBot looks for your customers.</p>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <ChatPreview />
        </div>
      </section>
    </div>
  );
}
