import { FormEvent, useState } from 'react';
import { PageHeader } from '../components/ui/PageHeader';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input, Textarea } from '../components/ui/Input';

export function ContactPage() {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get('email') || '');
    const content = String(form.get('message') || '');
    if (!email.includes('@') || content.trim().length < 10) {
      setError('Please provide a valid email and a message of at least 10 characters.');
      setMessage('');
      return;
    }
    setError('');
    setMessage('Message sent successfully. We will get back to you soon.');
    event.currentTarget.reset();
  }

  return (
    <div className="page">
      <PageHeader
        title="Contact us"
        subtitle="Have a question? We'd love to hear from you."
      />
      <div className="grid grid--2" style={{ alignItems: 'start' }}>
        <Card title="Send a message" flat>
          <form
            className="contact-form"
            onSubmit={onSubmit}
            style={{ display: 'grid', gap: 'var(--space-4)' }}
          >
            <Input name="name" label="Name" required autoComplete="name" />
            <Input
              name="email"
              label="Email"
              type="email"
              required
              autoComplete="email"
            />
            <Textarea name="message" label="Message" rows={5} required />
            <Button type="submit" variant="primary">
              Send message
            </Button>
          </form>
          {error ? (
            <p className="error-text" role="alert" style={{ marginTop: 'var(--space-4)' }}>
              {error}
            </p>
          ) : null}
          {message ? (
            <p className="success-text" role="status" style={{ marginTop: 'var(--space-4)' }}>
              {message}
            </p>
          ) : null}
        </Card>
        <Card title="Other ways to reach us" flat>
          <p className="text-secondary">Email: hello@busibot.app</p>
          <p className="text-secondary">Support hours: Sun–Thu, 9:00–18:00</p>
          <p className="text-secondary">
            Average response time: under 4 business hours.
          </p>
        </Card>
      </div>
    </div>
  );
}
