import { Login, Paragraph } from '@amangalvedhekar/components';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from './types';

type LoginScreenProps = NativeStackScreenProps<RootStackParamList, 'Login'>;

export const LoginScreen = ({ navigation }: LoginScreenProps) => (
  <Login
    heading="Login"
    subheading="Welcome back"
    forgotPasswordLink={
      <Paragraph onPress={() => navigation.navigate('ForgotPassword')}>
        Forgot password?
      </Paragraph>
    }
    registrationLink={
      <Paragraph onPress={() => navigation.navigate('Registration')}>
        Sign up
      </Paragraph>
    }
  />
);
