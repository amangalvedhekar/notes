import { ThemedIcon } from '../../atoms/ThemedIcon';
//#region Imports
import { useState } from 'react';
import { ScrollView } from 'react-native';
import { H2, H1 } from 'tamagui';
import { Button, Checkbox, Paragraph, YStack, } from '../../atoms';
import { Hide, Lock, Profile, Show, Unlock } from '../../icons';
import { InputWithLabel } from '../../molecules';
import { LiveValidation } from '../LiveValidation';
import type { FormTouched, FormUi, FormValues, RegistrationProps } from './types';
import { registrationIds } from '@amangalvedhekar/test-ids';
import {
  getErrors,
  getPasswordChecks,
  getPasswordValidationItems,
  initialTouched,
  initialUi,
  initialValues,
} from './utility';
import { useAuth } from '../../../hooks';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
//#endregion

export const Registration = ({
  heading,
  subheading,
  onConfirmationRequired,
  loginLink,
}: RegistrationProps) => {
  //#region State
  const [values, setValues] = useState<FormValues>(initialValues);
  const [touched, setTouched] = useState<FormTouched>(initialTouched);
  const [ui, setUi] = useState<FormUi>(initialUi);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const {register} = useAuth();
  //#endregion

  //#region Hooks
  const {top} = useSafeAreaInsets();
  //#endregion

  //#region Field Helpers
  const setField = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues(prev => ({ ...prev, [key]: value }));
    setUi(prev => ({ ...prev, serverError: null }));
  };

  const touchField = (key: keyof FormTouched) => {
    setTouched(prev => ({ ...prev, [key]: true }));
  };
  //#endregion

  //#region Derived State
  const passwordChecks = getPasswordChecks(values.password);
  const passwordValidationItems = getPasswordValidationItems(passwordChecks);
  const isPasswordValid = Object.values(passwordChecks).every(Boolean);
  const errors = getErrors(values, isPasswordValid);

  const showError = (field: keyof typeof errors) =>
    (touched[field] || ui.isSubmitted) && !!errors[field];

  const canSubmit =
    !errors.email &&
    !errors.password &&
    !errors.confirmPassword &&
    !errors.acceptedLegal &&
    !ui.isSubmitting;
  //#endregion

  //#region Actions
  const onSubmit = async () => {
    try {
      setUi((prev) => ({ ...prev, isSubmitted: true, serverError: null }));

      if (!canSubmit) {
        return;
      }

      setUi((prev) => ({ ...prev, isSubmitting: true }));
      const result = await register({
        username: values.email,
        password: values.password,
      });

      if (result.nextStep.signUpStep === 'CONFIRM_SIGN_UP') {
        onConfirmationRequired?.(values.email);
      }
    } catch (error: unknown) {
      // ToDo: Danger file to detect console
      console.error(error);
      // ToDo: map error from AWS for user friendly messages
      setUi((prev) => ({ ...prev, serverError:"Something went wrong. Try again later" }));
    } finally {
      setUi(prev => ({ ...prev, isSubmitting: false }));
    }

  };
  //#endregion

  //#region Render
  return (
    <ScrollView
      testID={registrationIds.screen}
      contentInsetAdjustmentBehavior="automatic"
      automaticallyAdjustKeyboardInsets
      contentContainerStyle={{ margin: 8, paddingBottom: 24, paddingTop: top }}
      style={{ width: '100%' }}
    >
      <YStack flexGrow={1} justifyContent="space-between">
        <YStack gap="$1">
          {typeof heading === 'string' ? (
            <H1 testID={registrationIds.title} color="purple">
              {heading}
            </H1>
          ) : (
            heading
          )}
          {typeof subheading === 'string' ? (
            <H2 testID={registrationIds.subtitle} fontWeight="bold">
              {subheading}
            </H2>
          ) : (
            subheading
          )}
          <InputWithLabel
            labelText="Email"
            size="$6"
            placeholder="test@example.com"
            enablesReturnKeyAutomatically
            id={registrationIds.emailInput}
            testID={registrationIds.emailInput}
            leftIcon={<ThemedIcon icon={Profile} />}
            value={values.email}
            onChangeText={(value) => setField('email', value)}
            onBlur={() => touchField('email')}
            isInvalid={showError('email')}
            errorTestID={registrationIds.emailError}
            errorMessage={errors.email ?? undefined}
            autoCapitalize="none"
            keyboardType="email-address"
          />
          <InputWithLabel
            labelText="Password"
            id={registrationIds.passwordInput}
            testID={registrationIds.passwordInput}
            size="$6"
            placeholder="password"
            leftIcon={showPassword ? <ThemedIcon icon={Unlock} /> : <ThemedIcon icon={Lock} />}
            rightIcon={showPassword ? <ThemedIcon icon={Show} /> : <ThemedIcon icon={Hide} />}
            onRightIconPress={() => setShowPassword((prev) => !prev)}
            value={values.password}
            onChangeText={(value) => setField('password', value)}
            onBlur={() => touchField('password')}
            isInvalid={showError('password')}
            errorTestID={registrationIds.passwordError}
            errorMessage={errors.password ?? undefined}
            secureTextEntry={!showPassword}
          />
          <LiveValidation
            items={passwordValidationItems}
            visible={values.password.length > 0}
          />
          <InputWithLabel
            labelText="Confirm Password"
            id={registrationIds.confirmPasswordInput}
            testID={registrationIds.confirmPasswordInput}
            placeholder="confirm password"
            size="$6"
            leftIcon={showConfirmPassword ? <ThemedIcon icon={Unlock} /> : <ThemedIcon icon={Lock} />}
            rightIcon={showConfirmPassword ? <ThemedIcon icon={Show} /> : <ThemedIcon icon={Hide} />}
            onRightIconPress={() => setShowConfirmPassword((prev) => !prev)}
            value={values.confirmPassword}
            onChangeText={(value) => setField('confirmPassword', value)}
            onBlur={() => touchField('confirmPassword')}
            isInvalid={showError('confirmPassword')}
            errorTestID={registrationIds.confirmPasswordError}
            errorMessage={errors.confirmPassword ?? undefined}
            secureTextEntry={!showConfirmPassword}
          />
          <YStack margin="$2">
            <Checkbox
              id={registrationIds.legalAgreementCheckbox}
              testID={registrationIds.legalAgreementCheckbox}
              size="$6"
              labelText="Terms of Service"
              checked={values.acceptedLegal}
              onCheckedChange={(checked) => {
                setField('acceptedLegal', checked === true);
                touchField('acceptedLegal');
              }}
            />
            <Paragraph>
              I accept the terms and condition as well as the privacy policy
            </Paragraph>
            {showError('acceptedLegal') ? (
              <Paragraph testID={registrationIds.acceptedLegalError} color="red">
                {errors.acceptedLegal}
              </Paragraph>
            ) : null}
          </YStack>
          {ui.serverError ? (
            <YStack margin="$2">
              <Paragraph testID={registrationIds.serverError} color="red">
                {ui.serverError}
              </Paragraph>
            </YStack>
          ) : null}
          <Button
            testID={registrationIds.submitButton}
            marginHorizontal="$2"
            borderRadius="$8"
            size="$6"
            onPress={onSubmit}
            isLoading={ui.isSubmitting}
          >
            Register
          </Button>
          {loginLink ? (
            <Paragraph
              testID={registrationIds.loginPrompt}
              marginHorizontal="$2"
              textAlign="center"
            >
              Already have an account? {loginLink}
            </Paragraph>
          ) : null}
        </YStack>
      </YStack>
    </ScrollView>
  );
  //#endregion
};
