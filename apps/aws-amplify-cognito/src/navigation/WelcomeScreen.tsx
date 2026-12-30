import { Button, Paragraph, useAuth, YStack } from '@amangalvedhekar/components';
import { useState } from 'react';

export const WelcomeScreen = () => {
  const { logout, username } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState<string | null>(null);

  const handleLogout = async () => {
    if (isLoggingOut) return;

    setIsLoggingOut(true);
    setLogoutError(null);

    try {
      await logout();
    } catch {
      setLogoutError('Unable to log out. Please try again.');
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <YStack flex={1} justifyContent="center" gap="$4" padding="$4">
      <Paragraph fontSize="$9" fontWeight="700" textAlign="center">
        Welcome, {username}
      </Paragraph>
      {logoutError && (
        <Paragraph color="$red10" textAlign="center">
          {logoutError}
        </Paragraph>
      )}
      <Button
        alignSelf="center"
        disabled={isLoggingOut}
        isLoading={isLoggingOut}
        onPress={handleLogout}
      >
        Log out
      </Button>
    </YStack>
  );
};
