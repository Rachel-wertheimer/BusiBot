import { Logo } from '../brand/Logo';

type Props = {
  label?: string;
};

export function LoadingState({ label = 'Loading...' }: Props) {
  return (
    <div className="loading-brand text-center" role="status" aria-live="polite">
      <Logo size="md" variant="default" />
      <p className="muted">{label}</p>
    </div>
  );
}
