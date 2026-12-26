import type { ComponentProps } from 'react';

type TextFieldProps = ComponentProps<'input'> & {
  id: string;
  label: string;
  error?: string;
};

export function TextField({ id, label, error, ...props }: TextFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div>
      <label htmlFor={id} className='mb-1.5 block font-semibold'>
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error !== undefined}
        aria-describedby={error ? errorId : undefined}
        className={`bg-paper rounded-field h-13 w-full border-[1.5px] px-4 ${error ? 'border-error' : 'border-ink'}`}
        {...props}
      />
      {error && (
        <p id={errorId} className='text-small text-error mt-1.5'>
          {error}
        </p>
      )}
    </div>
  );
}
