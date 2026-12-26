export type CheckoutValues = { name: string; email: string; zipCode: string };

export type CheckoutErrors = Partial<Record<keyof CheckoutValues, string>>;

/**
 * Formata um CEP enquanto a pessoa digita.
 */
export function formatZipCode(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 8);
  return digits.length > 5
    ? `${digits.slice(0, 5)}-${digits.slice(5)}`
    : digits;
}

/**
 * Valida os dados de entrega e devolve uma mensagem por campo com problema.
 */
export function validateCheckout({ name, email, zipCode }: CheckoutValues) {
  const errors: CheckoutErrors = {};

  if (!name.trim()) errors.name = 'Digite o nome de quem vai receber.';
  if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
    errors.email = 'Digite um e-mail completo, como nome@exemplo.com.';
  }
  if (!/^\d{5}-\d{3}$/.test(zipCode)) {
    errors.zipCode = 'Digite os 8 números do CEP.';
  }

  return errors;
}
