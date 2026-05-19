import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../components/layout/AuthLayout';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

export function LoginPage() {
  const navigate = useNavigate();
  const [error, setError] = useState('');

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get('email') || '');
    const password = String(form.get('password') || '');

    if (!email.includes('@') || password.length < 6) {
      setError('Enter a valid email and password (min. 6 characters).');
      return;
    }

    setError('');
    navigate('/dashboard');
  }

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to manage your BusiBot dashboard.">
      <form className="auth-form" onSubmit={onSubmit}>
        <Input name="email" label="Email" type="email" autoComplete="email" required />
        <Input
          name="password"
          label="Password"
          type="password"
          autoComplete="current-password"
          required
        />
        {error ? (
          <p className="error-text" role="alert">
            {error}
          </p>
        ) : null}
        <Button type="submit" variant="primary" className="btn--lg">
          Sign in
        </Button>
      </form>
      <p className="auth-form__footer">
        Don&apos;t have an account? <Link to="/register">Create one</Link>
      </p>
    </AuthLayout>
  );
}
