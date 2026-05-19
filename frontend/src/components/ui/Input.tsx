import { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  pill?: boolean;
};

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  error?: string;
};

export function Input({ label, error, pill, id, className = '', ...props }: InputProps) {
  const inputId = id || props.name;
  return (
    <div className="form-field">
      <label htmlFor={inputId}>{label}</label>
      <input
        id={inputId}
        className={['input', pill && 'input--pill', className].filter(Boolean).join(' ')}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${inputId}-error` : undefined}
        {...props}
      />
      {error ? (
        <span id={`${inputId}-error`} className="error-text" role="alert">
          {error}
        </span>
      ) : null}
    </div>
  );
}

export function Textarea({ label, error, id, className = '', ...props }: TextareaProps) {
  const inputId = id || props.name;
  return (
    <div className="form-field">
      <label htmlFor={inputId}>{label}</label>
      <textarea
        id={inputId}
        className={['textarea', className].filter(Boolean).join(' ')}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${inputId}-error` : undefined}
        {...props}
      />
      {error ? (
        <span id={`${inputId}-error`} className="error-text" role="alert">
          {error}
        </span>
      ) : null}
    </div>
  );
}

