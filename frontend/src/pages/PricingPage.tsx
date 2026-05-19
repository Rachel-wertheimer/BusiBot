import { PageHeader } from '../components/ui/PageHeader';
import { PricingCard } from '../components/shared/PricingCard';

const plans = [
  {
    name: 'Starter',
    price: '$49',
    description: 'For small teams getting started',
    features: ['1 chatbot', 'Basic analytics', 'Email support', 'Embed widget'],
  },
  {
    name: 'Growth',
    price: '$129',
    description: 'For growing businesses',
    features: [
      '3 chatbots',
      'Advanced analytics',
      'Priority support',
      'Custom branding',
      'WhatsApp integration',
    ],
    featured: true,
  },
  {
    name: 'Scale',
    price: '$299',
    description: 'For teams at scale',
    features: [
      'Unlimited bots',
      'Team roles',
      'Dedicated onboarding',
      'API access',
      'SLA guarantee',
    ],
  },
];

export function PricingPage() {
  return (
    <div className="page">
      <PageHeader
        title="Pricing"
        subtitle="Simple plans that grow with your business. No hidden fees."
      />
      <div className="grid grid--3">
        {plans.map((plan) => (
          <PricingCard key={plan.name} {...plan} />
        ))}
      </div>
    </div>
  );
}
