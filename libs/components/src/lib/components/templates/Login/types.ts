import type { ReactNode } from 'react';

export type LoginProps = {
  heading: string | ReactNode;
  subheading: string | ReactNode;
  forgotPasswordLink?: ReactNode;
  registrationLink?: ReactNode;
};

export type FormValues = { email: string; password: string };
export type FormTouched = { email: boolean; password: boolean };
export type FormUi = {
  isSubmitted: boolean;
  isSubmitting: boolean;
  serverError: string | null;
};
