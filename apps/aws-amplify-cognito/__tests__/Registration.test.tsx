import * as React from 'react';
import { fireEvent, render, screen } from '@testing-library/react-native';
import {
  AuthContext,
  Registration,
  ThemeProvider,
} from '@amangalvedhekar/components';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const authContextValue = {
  register: jest.fn(),
  logIn: jest.fn(),
  confirmUser: jest.fn(),
  completeAutoSignIn: jest.fn(),
  logout: jest.fn(),
  passwordResetRequest: jest.fn(),
  passwordResetConfirmation: jest.fn(),
  isAuthLoading: false,
  isSignedIn: false,
  username: null,
};

const renderRegistration = () =>
  render(
    <SafeAreaProvider
      initialMetrics={{
        frame: { x: 0, y: 0, width: 390, height: 844 },
        insets: { top: 0, right: 0, bottom: 0, left: 0 },
      }}
    >
      <ThemeProvider defaultTheme="light">
        <AuthContext.Provider value={authContextValue}>
          <Registration heading="Registration" subheading="Create an account" />
        </AuthContext.Provider>
      </ThemeProvider>
    </SafeAreaProvider>
  );

describe('Registration password validation', () => {
  it('shows all password requirements including minimum length and digit', async () => {
    renderRegistration();

    fireEvent.changeText(await screen.findByPlaceholderText('password'), 'Pass!');

    expect(screen.getByTestId('password-min-length-msg')).toHaveTextContent(
      'Must be at least 8 characters long'
    );
    expect(screen.getByTestId('password-uppercase-msg')).toHaveTextContent(
      'Must contain one uppercase letter'
    );
    expect(screen.getByTestId('password-lowercase-msg')).toHaveTextContent(
      'Must contain one lowercase letter'
    );
    expect(screen.getByTestId('password-special-msg')).toHaveTextContent(
      'Must contain one special character'
    );
    expect(screen.getByTestId('password-digit-msg')).toHaveTextContent(
      'Must contain one digit'
    );
  });

  it('rejects a password that is missing a digit', async () => {
    renderRegistration();

    const passwordInput = await screen.findByPlaceholderText('password');

    fireEvent.changeText(passwordInput, 'Password!');
    fireEvent(passwordInput, 'blur');

    expect(
      screen.getByText(
        'Password must be at least 8 characters and include uppercase, lowercase, special character, and digit'
      )
    ).toBeVisible();
  });
});
