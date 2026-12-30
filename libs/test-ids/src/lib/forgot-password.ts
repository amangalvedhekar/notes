export const forgotPasswordIds = {
  screen: 'forgot-password-screen',
  title: 'forgot-password-title',
  subtitle: 'forgot-password-subtitle',
  passwordInput: 'forgot-password-password',
  passwordError: 'forgot-password-password-error',
  confirmPasswordInput: 'forgot-password-confirm-password',
  confirmPasswordError: 'forgot-password-confirm-password-error',
  serverError: 'forgot-password-server-error',
  submitButton: 'forgot-password-submit-button',
  passwordRules: {
    minLength: 'forgot-password-min-length',
    uppercase: 'forgot-password-uppercase',
    lowercase: 'forgot-password-lowercase',
    special: 'forgot-password-special',
    digit: 'forgot-password-digit',
  },
} as const;
