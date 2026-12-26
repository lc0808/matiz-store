'use client';

import { useRef, useState, type FormEvent } from 'react';
import { TextField } from '@/components/checkout/TextField';
import { ActionButton } from '@/components/ui/ActionButton';
import { CHECKOUT } from '@/content/site';
import {
  formatZipCode,
  validateCheckout,
  type CheckoutErrors,
  type CheckoutValues,
} from '@/lib/checkout';

const EMPTY: CheckoutValues = { name: '', email: '', zipCode: '' };

export function CheckoutForm({ onConfirm }: { onConfirm: () => void }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<CheckoutErrors>({});

  function updateField(field: keyof CheckoutValues, value: string) {
    setValues(current => ({ ...current, [field]: value }));
    setErrors(current => ({ ...current, [field]: undefined }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateCheckout(values);
    const [firstInvalid] = Object.keys(found);

    if (firstInvalid === undefined) {
      onConfirm();
      return;
    }
    setErrors(found);
    formRef.current
      ?.querySelector<HTMLInputElement>(`#checkout-${firstInvalid}`)
      ?.focus();
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className='grid gap-12'
    >
      <fieldset className='grid gap-5'>
        <legend className='text-heading mb-5 font-semibold'>
          {CHECKOUT.deliveryTitle}
        </legend>
        <TextField
          id='checkout-name'
          label={CHECKOUT.nameLabel}
          autoComplete='name'
          value={values.name}
          error={errors.name}
          onChange={event => updateField('name', event.target.value)}
        />
        <TextField
          id='checkout-email'
          label={CHECKOUT.emailLabel}
          type='email'
          autoComplete='email'
          value={values.email}
          error={errors.email}
          onChange={event => updateField('email', event.target.value)}
        />
        <TextField
          id='checkout-zipCode'
          label={CHECKOUT.zipCodeLabel}
          inputMode='numeric'
          autoComplete='postal-code'
          value={values.zipCode}
          error={errors.zipCode}
          onChange={event =>
            updateField('zipCode', formatZipCode(event.target.value))
          }
        />
      </fieldset>
      <fieldset>
        <legend className='text-heading mb-5 font-semibold'>
          {CHECKOUT.paymentTitle}
        </legend>
        <div className='grid grid-cols-3 gap-1.5'>
          {CHECKOUT.paymentOptions.map((option, index) => (
            <label key={option} className='relative cursor-pointer'>
              <input
                type='radio'
                name='payment'
                value={option}
                defaultChecked={index === 0}
                className='peer absolute inset-0 cursor-pointer opacity-0'
              />
              <span className='border-ink peer-checked:bg-ink peer-checked:text-paper press grid h-13 place-items-center rounded-full border-[1.5px] font-semibold peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 hover:shadow-[inset_0_0_0_1px_currentColor]'>
                {option}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <ActionButton type='submit'>{CHECKOUT.submit}</ActionButton>
    </form>
  );
}
