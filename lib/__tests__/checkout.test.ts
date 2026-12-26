import { describe, expect, it } from 'vitest';
import { formatZipCode, validateCheckout } from '@/lib/checkout';

const VALID = {
  name: 'Ana Souza',
  email: 'ana@exemplo.com',
  zipCode: '01001-000',
};

describe('formatZipCode', () => {
  it.each([
    ['01001', '01001'],
    ['01001000', '01001-000'],
    ['01001-0009', '01001-000'],
    ['cep 01001000', '01001-000'],
  ])('formats %s as %s', (value, expected) => {
    expect(formatZipCode(value)).toBe(expected);
  });
});

describe('validateCheckout', () => {
  it('accepts complete data', () => {
    expect(validateCheckout(VALID)).toEqual({});
  });

  it('points out each field with a problem', () => {
    const errors = validateCheckout({ name: ' ', email: 'ana@', zipCode: '1' });
    expect(Object.keys(errors)).toEqual(['name', 'email', 'zipCode']);
  });
});
