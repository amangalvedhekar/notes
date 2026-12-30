import { Paragraph, Registration } from '@amangalvedhekar/components';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from './types';

type RegistrationScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Registration'
>;

export const RegistrationScreen = ({
  navigation,
}: RegistrationScreenProps) => (
  <Registration
    heading="Registration"
    subheading="Create an account"
    loginLink={
      <Paragraph onPress={() => navigation.navigate('Login')}>Log in</Paragraph>
    }
    onConfirmationRequired={(username) =>
      navigation.navigate('OneTimePassword', { username })
    }
  />
);
