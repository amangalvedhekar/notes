import { ThemedIcon } from '../../atoms/ThemedIcon';
import { useState } from 'react';
import { ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { H1, H2 } from 'tamagui';
import { forgotPasswordIds } from '@amangalvedhekar/test-ids';
import { Button, Paragraph, YStack } from '../../atoms';
import { Hide, Lock, Show, Unlock } from '../../icons';
import { InputWithLabel } from '../../molecules';
import { LiveValidation } from '../LiveValidation';
import type {
  ForgotPasswordProps,
  FormTouched,
  FormUi,
  FormValues,
} from './types';
import {
  getErrors,
  getPasswordChecks,
  getPasswordValidationItems,
  initialTouched,
  initialUi,
  initialValues,
} from './utility';

export const ForgotPassword = ({
  heading,
  subheading,
  onUpdatePassword,
}: ForgotPasswordProps) => {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [touched, setTouched] = useState<FormTouched>(initialTouched);
  const [ui, setUi] = useState<FormUi>(initialUi);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { top } = useSafeAreaInsets();

  const setField = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((previous) => ({ ...previous, [key]: value }));
    setUi((previous) => ({ ...previous, serverError: null }));
  };

  const touchField = (key: keyof FormTouched) => {
    setTouched((previous) => ({ ...previous, [key]: true }));
  };

  const passwordChecks = getPasswordChecks(values.password);
  const passwordValidationItems = getPasswordValidationItems(passwordChecks);
  const isPasswordValid = Object.values(passwordChecks).every(Boolean);
  const errors = getErrors(values, isPasswordValid);
  const showError = (field: keyof typeof errors) =>
    (touched[field] || ui.isSubmitted) && !!errors[field];
  const canSubmit =
    !errors.password && !errors.confirmPassword && !ui.isSubmitting;

  const onSubmit = async () => {
    try {
      setUi((previous) => ({
        ...previous,
        isSubmitted: true,
        serverError: null,
      }));

      if (!canSubmit) return;

      setUi((previous) => ({ ...previous, isSubmitting: true }));
      await onUpdatePassword(values.password);
    } catch (error: unknown) {
      console.error(error);
      setUi((previous) => ({
        ...previous,
        serverError: 'Unable to update your password. Try again.',
      }));
    } finally {
      setUi((previous) => ({ ...previous, isSubmitting: false }));
    }
  };

  return (
    <ScrollView
      testID={forgotPasswordIds.screen}
      contentInsetAdjustmentBehavior="automatic"
      automaticallyAdjustKeyboardInsets
      contentContainerStyle={{ margin: 8, paddingBottom: 24, paddingTop: top }}
      style={{ width: '100%' }}
    >
      <YStack flex={1} justifyContent="space-between">
        <YStack gap="$1">
          {typeof heading === 'string' ? (
            <H1 testID={forgotPasswordIds.title} color="purple">
              {heading}
            </H1>
          ) : (
            heading
          )}
          {typeof subheading === 'string' ? (
            <H2 testID={forgotPasswordIds.subtitle} fontWeight="bold">
              {subheading}
            </H2>
          ) : (
            subheading
          )}
          <InputWithLabel
            labelText="New Password"
            id={forgotPasswordIds.passwordInput}
            testID={forgotPasswordIds.passwordInput}
            size="$6"
            placeholder="new password"
            leftIcon={showPassword ? <ThemedIcon icon={Unlock} /> : <ThemedIcon icon={Lock} />}
            rightIcon={showPassword ? <ThemedIcon icon={Show} /> : <ThemedIcon icon={Hide} />}
            onRightIconPress={() => setShowPassword((previous) => !previous)}
            value={values.password}
            onChangeText={(value) => setField('password', value)}
            onBlur={() => touchField('password')}
            isInvalid={showError('password')}
            errorTestID={forgotPasswordIds.passwordError}
            errorMessage={errors.password ?? undefined}
            secureTextEntry={!showPassword}
          />
          <LiveValidation
            items={passwordValidationItems}
            visible={values.password.length > 0}
          />
          <InputWithLabel
            labelText="Confirm Password"
            id={forgotPasswordIds.confirmPasswordInput}
            testID={forgotPasswordIds.confirmPasswordInput}
            size="$6"
            placeholder="confirm password"
            leftIcon={showConfirmPassword ? <ThemedIcon icon={Unlock} /> : <ThemedIcon icon={Lock} />}
            rightIcon={showConfirmPassword ? <ThemedIcon icon={Show} /> : <ThemedIcon icon={Hide} />}
            onRightIconPress={() =>
              setShowConfirmPassword((previous) => !previous)
            }
            value={values.confirmPassword}
            onChangeText={(value) => setField('confirmPassword', value)}
            onBlur={() => touchField('confirmPassword')}
            isInvalid={showError('confirmPassword')}
            errorTestID={forgotPasswordIds.confirmPasswordError}
            errorMessage={errors.confirmPassword ?? undefined}
            secureTextEntry={!showConfirmPassword}
          />
          {ui.serverError ? (
            <YStack margin="$2">
              <Paragraph testID={forgotPasswordIds.serverError} color="red">
                {ui.serverError}
              </Paragraph>
            </YStack>
          ) : null}
          <Button
            testID={forgotPasswordIds.submitButton}
            marginTop="$3"
            marginHorizontal="$2"
            borderRadius="$8"
            size="$6"
            onPress={onSubmit}
            isLoading={ui.isSubmitting}
          >
            Update Password
          </Button>
        </YStack>
      </YStack>
    </ScrollView>
  );
};

export type { ForgotPasswordProps } from './types';
