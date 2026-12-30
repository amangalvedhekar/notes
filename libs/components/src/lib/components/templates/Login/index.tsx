import { ThemedIcon } from '../../atoms/ThemedIcon';
import { useState } from 'react';
import { ScrollView } from 'react-native';
import { H1, H2 } from 'tamagui';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { loginIds } from '@amangalvedhekar/test-ids';
import { useAuth } from '../../../hooks';
import { Button, Paragraph,YStack,XStack } from '../../atoms';
import { Hide, Lock, Profile, Show, Unlock } from '../../icons';
import { InputWithLabel } from '../../molecules';
import type { FormTouched, FormUi, FormValues, LoginProps } from './types';
import { getErrors, initialTouched, initialUi, initialValues } from './utility';

export const Login = ({
  heading,
  subheading,
  forgotPasswordLink,
  registrationLink,
}: LoginProps) => {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [touched, setTouched] = useState<FormTouched>(initialTouched);
  const [ui, setUi] = useState<FormUi>(initialUi);
  const [showPassword, setShowPassword] = useState(false);
  const { logIn } = useAuth();
  const { top } = useSafeAreaInsets();

  const setField = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((previous) => ({ ...previous, [key]: value }));
    setUi((previous) => ({ ...previous, serverError: null }));
  };

  const touchField = (key: keyof FormTouched) => {
    setTouched((previous) => ({ ...previous, [key]: true }));
  };

  const errors = getErrors(values);
  const showError = (field: keyof typeof errors) =>
    (touched[field] || ui.isSubmitted) && !!errors[field];
  const canSubmit = !errors.email && !errors.password && !ui.isSubmitting;

  const onSubmit = async () => {
    try {
      setUi((previous) => ({
        ...previous,
        isSubmitted: true,
        serverError: null,
      }));

      if (!canSubmit) return;

      setUi((previous) => ({ ...previous, isSubmitting: true }));
      await logIn({ username: values.email, password: values.password });
    } catch (error: unknown) {
      console.error(error);
      setUi((previous) => ({
        ...previous,
        serverError: 'Unable to log in. Check your details and try again.',
      }));
    } finally {
      setUi((previous) => ({ ...previous, isSubmitting: false }));
    }
  };

  return (
    <ScrollView
      testID={loginIds.screen}
      contentInsetAdjustmentBehavior="automatic"
      automaticallyAdjustKeyboardInsets
      contentContainerStyle={{ margin: 8, paddingBottom: 24, paddingTop: top }}
      style={{ width: '100%' }}
    >
      <YStack flex={1} justifyContent="space-between">
        <YStack gap="$1">
          {typeof heading === 'string' ? (
            <H1 testID={loginIds.title} color="purple">{heading}</H1>
          ) : heading}
          {typeof subheading === 'string' ? (
            <H2 testID={loginIds.subtitle} fontWeight="bold">{subheading}</H2>
          ) : subheading}
          <InputWithLabel
            labelText="Email"
            size="$6"
            placeholder="you@example.com"
            enablesReturnKeyAutomatically
            id={loginIds.emailInput}
            testID={loginIds.emailInput}
            leftIcon={<ThemedIcon icon={Profile} />}
            value={values.email}
            onChangeText={(value) => setField('email', value)}
            onBlur={() => touchField('email')}
            isInvalid={showError('email')}
            errorTestID={loginIds.emailError}
            errorMessage={errors.email ?? undefined}
            autoCapitalize="none"
            keyboardType="email-address"
          />
          <InputWithLabel
            labelText="Password"
            id={loginIds.passwordInput}
            testID={loginIds.passwordInput}
            size="$6"
            placeholder="password"
            leftIcon={showPassword ? <ThemedIcon icon={Unlock} /> : <ThemedIcon icon={Lock} />}
            rightIcon={showPassword ? <ThemedIcon icon={Show} /> : <ThemedIcon icon={Hide} />}
            onRightIconPress={() => setShowPassword((previous) => !previous)}
            value={values.password}
            onChangeText={(value) => setField('password', value)}
            onBlur={() => touchField('password')}
            isInvalid={showError('password')}
            errorTestID={loginIds.passwordError}
            errorMessage={errors.password ?? undefined}
            secureTextEntry={!showPassword}
          />
          {forgotPasswordLink ? (
            <XStack testID={loginIds.forgotPasswordPrompt} justifyContent="flex-end" marginHorizontal="$2">
              {forgotPasswordLink}
            </XStack>
          ) : null}
          {ui.serverError ? (
            <YStack margin="$2">
              <Paragraph testID={loginIds.serverError} color="red">{ui.serverError}</Paragraph>
            </YStack>
          ) : null}
          <Button
            testID={loginIds.submitButton}
            margin="$2"
            borderRadius="$8"
            size="$6"
            onPress={onSubmit}
            isLoading={ui.isSubmitting}
          >
            Log in
          </Button>
          {registrationLink ? (
            <Paragraph testID={loginIds.registrationPrompt} marginHorizontal="$2" textAlign="center">
              Don&apos;t have an account? {registrationLink}
            </Paragraph>
          ) : null}
        </YStack>
      </YStack>
    </ScrollView>
  );
};
