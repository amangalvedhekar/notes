import type { ReactNode } from 'react';

export type ForgotPasswordProps = {
  heading: string | ReactNode;
  subheading: string | ReactNode;
  onUpdatePassword: (password: string) => void | Promise<void>;
};

export type FormValues = {
  password: string;
  confirmPassword: string;
};

export type FormTouched = {
  password: boolean;
  confirmPassword: boolean;
};

export type FormUi = {
  isSubmitted: boolean;
  isSubmitting: boolean;
  serverError: string | null;
};
