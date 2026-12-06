import type { FormTouched, FormUi, FormValues } from './types';

const emailRegex = /\S+@\S+\.\S+/;

export const initialValues: FormValues = { email: '', password: '' };
export const initialTouched: FormTouched = { email: false, password: false };
export const initialUi: FormUi = {
  isSubmitted: false,
  isSubmitting: false,
  serverError: null,
};

export const getErrors = (values: FormValues) => ({
  email: emailRegex.test(values.email) ? null : 'Enter a valid email address',
  password: values.password ? null : 'Enter your password',
});
