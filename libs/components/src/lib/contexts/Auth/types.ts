import { ReactNode } from 'react';
import {
  ConfirmResetPasswordInput,
  ConfirmSignUpInput,
  ConfirmSignUpOutput,
  ResetPasswordInput,
  ResetPasswordOutput,
  SignInInput,
  SignInOutput,
  SignUpInput,
  SignUpOutput,
} from 'aws-amplify/auth';

export type AuthContextType = {
  children: ReactNode;
};

export type CreateUserProps = SignUpInput;

export type ConfirmUserProps = ConfirmSignUpInput;

export interface AuthProviderProps {
  logIn: (args: SignInInput) => Promise<SignInOutput>;
  register: (args: CreateUserProps) => Promise<SignUpOutput>;
  confirmUser: (args: ConfirmUserProps) => Promise<ConfirmSignUpOutput>;
  completeAutoSignIn: () => Promise<SignInOutput>;
  logout: () => Promise<void>;
  passwordResetRequest: (args: ResetPasswordInput) => Promise<ResetPasswordOutput>;
  passwordResetConfirmation: (args: ConfirmResetPasswordInput) => Promise<void>;
  isAuthLoading: boolean;
  isSignedIn: boolean;
  username: string | null;
  // ab: AuthUser | null | undefined;
}
