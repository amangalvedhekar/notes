import {createContext, useEffect, useState} from 'react';
import {
  AuthContextType,
  AuthProviderProps,
  ConfirmUserProps,
  CreateUserProps,
} from './types';
import {
  autoSignIn,
  confirmResetPassword,
  confirmSignUp,
  getCurrentUser,
  resetPassword,
  signIn,
  signOut,
  signUp,
  type SignInOutput,
} from 'aws-amplify/auth';
import {Amplify} from 'aws-amplify';

const AuthContext = createContext<AuthProviderProps | null>(null);

const AuthProvider = ({children}: AuthContextType) => {
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [username, setUsername] = useState<string | null>(null);

  const clearAuthState = () => {
    setUsername(null);
    setIsSignedIn(false);
  };

  const applySignInResult = async (result: SignInOutput) => {
    if (!result.isSignedIn) {
      clearAuthState();
      return;
    }

    const user = await getCurrentUser();
    setUsername(user.username);
    setIsSignedIn(true);
  };

  const runSignIn = async (operation: () => Promise<SignInOutput>) => {
    try {
      const result = await operation();
      await applySignInResult(result);
      return result;
    } catch (e) {
      clearAuthState();
      console.error(e);
      throw e;
    }
  };

  useEffect(() => {
    let isMounted = true;

    void (async () => {
      try {
        const user = await getCurrentUser();

        if (isMounted) {
          setUsername(user.username);
          setIsSignedIn(true);
        }
      } catch {
        if (isMounted) {
          setUsername(null);
          setIsSignedIn(false);
        }
      } finally {
        if (isMounted) {
          setIsAuthLoading(false);
        }
      }
    })();

    return () => {
      isMounted = false;
    };
  }, []);

  const logIn: AuthProviderProps['logIn'] = (input) =>
    runSignIn(() =>
      signIn({
        ...input,
        options: {
          ...input.options,
          // Keep returning-user login consistent with registration auto sign-in.
          authFlowType: 'USER_PASSWORD_AUTH',
        },
      })
    );

  const register = async ({username, password}: CreateUserProps) => {
    try {
      return await signUp({
        username,
        password,
        options: {
          autoSignIn: {authFlowType: 'USER_PASSWORD_AUTH'},
          userAttributes: {email: username},
        },
      });
    } catch (e) {
      console.error(e);
      throw e;
    }
  };

  const confirmUser = async ({
                               username,
                               confirmationCode,
                             }: ConfirmUserProps) => {
    try {
      return await confirmSignUp({username, confirmationCode});
    } catch (e) {
      console.error(e);
      throw e;
    }
  };

  const completeAutoSignIn = () => runSignIn(autoSignIn);

  const logout = async () => {
    try {
      await signOut();
      clearAuthState();
    } catch (e) {
      console.error('Failed to log out', e);
      throw e;
    }
  };

  const passwordResetRequest: AuthProviderProps['passwordResetRequest'] =
    (input) => resetPassword(input);

  const passwordResetConfirmation: AuthProviderProps['passwordResetConfirmation'] =
    (input) => confirmResetPassword(input);

  return (
    <AuthContext.Provider
      value={{
        logIn,
        register,
        confirmUser,
        completeAutoSignIn,
        logout,
        passwordResetRequest,
        passwordResetConfirmation,
        isAuthLoading,
        isSignedIn,
        username,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export {AuthContext, AuthProvider, Amplify};
