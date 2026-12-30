import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Paragraph, useAuth, YStack } from '@amangalvedhekar/components';
import { ForgotPasswordScreen } from './ForgotPasswordScreen';
import { OneTimePasswordScreen } from './OneTimePasswordScreen';
import { RegistrationScreen } from './RegistrationScreen';
import { LoginScreen } from './LoginScreen';
import { WelcomeScreen } from './WelcomeScreen';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator = () => {
  const { isAuthLoading, isSignedIn } = useAuth();

  if (isAuthLoading) {
    return (
      <YStack flex={1} justifyContent="center" padding="$4">
        <Paragraph textAlign="center">Loading...</Paragraph>
      </YStack>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{headerShown: false}}>
        {isSignedIn ? (
          <Stack.Screen name="Welcome" component={WelcomeScreen} />
        ) : (
          <>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen
              name="ForgotPassword"
              component={ForgotPasswordScreen}
            />
            <Stack.Screen
              name="Registration"
              component={RegistrationScreen}
            />
            <Stack.Screen
              name="OneTimePassword"
              component={OneTimePasswordScreen}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
