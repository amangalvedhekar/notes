import { forgotPasswordIds } from '@amangalvedhekar/test-ids';
import type { LiveValidationItem } from '../LiveValidation';
import type { FormTouched, FormUi, FormValues } from './types';

const passwordRules = {
  hasMinLength: (password: string) => password.length >= 8,
  hasUppercase: (password: string) => /[A-Z]/.test(password),
  hasLowercase: (password: string) => /[a-z]/.test(password),
  hasSpecialCharacter: (password: string) => /[^A-Za-z0-9]/.test(password),
  hasDigit: (password: string) => /\d/.test(password),
};

export const initialValues: FormValues = {
  password: '',
  confirmPassword: '',
};

export const initialTouched: FormTouched = {
  password: false,
  confirmPassword: false,
};

export const initialUi: FormUi = {
  isSubmitted: false,
  isSubmitting: false,
  serverError: null,
};

export const getPasswordChecks = (password: string) => ({
  hasMinLength: passwordRules.hasMinLength(password),
  hasUppercase: passwordRules.hasUppercase(password),
  hasLowercase: passwordRules.hasLowercase(password),
  hasSpecialCharacter: passwordRules.hasSpecialCharacter(password),
  hasDigit: passwordRules.hasDigit(password),
});

export const getPasswordValidationItems = (
  passwordChecks: ReturnType<typeof getPasswordChecks>,
): LiveValidationItem[] => [
  {
    key: 'min-length',
    testID: forgotPasswordIds.passwordRules.minLength,
    message: 'Must be at least 8 characters long',
    isValid: passwordChecks.hasMinLength,
  },
  {
    key: 'uppercase',
    testID: forgotPasswordIds.passwordRules.uppercase,
    message: 'Must contain one uppercase letter',
    isValid: passwordChecks.hasUppercase,
  },
  {
    key: 'lowercase',
    testID: forgotPasswordIds.passwordRules.lowercase,
    message: 'Must contain one lowercase letter',
    isValid: passwordChecks.hasLowercase,
  },
  {
    key: 'special',
    testID: forgotPasswordIds.passwordRules.special,
    message: 'Must contain one special character',
    isValid: passwordChecks.hasSpecialCharacter,
  },
  {
    key: 'digit',
    testID: forgotPasswordIds.passwordRules.digit,
    message: 'Must contain one digit',
    isValid: passwordChecks.hasDigit,
  },
];

export const getErrors = (
  values: FormValues,
  isPasswordValid: boolean,
) => ({
  password: isPasswordValid
    ? null
    : 'Password must be at least 8 characters and include uppercase, lowercase, special character, and digit',
  confirmPassword: !values.confirmPassword
    ? 'Confirm your new password'
    : values.confirmPassword === values.password
      ? null
      : 'Confirm password must match password',
});
