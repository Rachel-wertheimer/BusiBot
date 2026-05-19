import { PageHeader } from '../components/ui/PageHeader';
import { StepCard } from '../components/shared/StepCard';

const steps = [
  {
    step: 1,
    title: 'הגדירו את העסק',
    description: 'יוצרים פרופיל עסק, שירותים וידע בסיסי שהבוט ישתמש בו.',
    icon: '🏢',
  },
  {
    step: 2,
    title: 'קבלו קוד הטמעה',
    description: 'מעתיקים קוד קצר לאתר או מחברים לערוצי תקשורת נוספים.',
    icon: '💻',
  },
  {
    step: 3,
    title: 'הרובוט מוכן',
    description: 'הבוט עונה ללקוחות 24/7 ואתם עוקבים אחרי ביצועים בדשבורד.',
    icon: '🤖',
  },
];

export function HowItWorksPage() {
  return (
    <div className="page">
      <PageHeader
        title="איך זה עובד"
        subtitle="תהליך ברור, פשוט ומהיר — מהגדרה ועד בוט פעיל."
      />
      <div className="grid grid--3" dir="rtl">
        {steps.map((item) => (
          <StepCard key={item.step} {...item} />
        ))}
      </div>
    </div>
  );
}
