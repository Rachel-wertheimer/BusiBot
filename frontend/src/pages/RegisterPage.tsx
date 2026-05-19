import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../components/layout/AuthLayout';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

export function RegisterPage() {
  const navigate = useNavigate();
  const [error, setError] = useState('');

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') || '').trim();
    const email = String(form.get('email') || '');
    const password = String(form.get('password') || '');

    if (name.length < 2 || !email.includes('@') || password.length < 6) {
      setError('Fill in all fields. Password must be at least 6 characters.');
      return;
    }

    setError('');
    navigate('/dashboard');
  }

  return (
    <AuthLayout title="Create your account" subtitle="Start building your business chatbot in minutes.">
      <form className="auth-form" onSubmit={onSubmit}>
        <Input name="name" label="Full name" autoComplete="name" required />
        <Input name="email" label="Email" type="email" autoComplete="email" required />
        <Input
          name="password"
          label="Password"
          type="password"
          autoComplete="new-password"
          required
        />
        {error ? (
          <p className="error-text" role="alert">
            {error}
          </p>
        ) : null}
        <Button type="submit" variant="primary" className="btn--lg">
          Create account
        </Button>
      </form>
      <p className="auth-form__footer">
        Already have an account? <Link to="/login">Sign in</Link>
      </p>
    </AuthLayout>
  );
}
