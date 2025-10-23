import React, { useEffect } from 'react';
import {
  Container,
  CreateButtonContainer,
  FacebookButtonContainer,
  GoogleButtonContainer,
  LoginSubTextContainer,
  LoginTextContainer,
  ScrollContainer,
  SignupTextContainer,
} from './styles';
import LoginHeader from '../../components/organisms/LoginHeader';
import InputSection from '../../components/organisms/InputSection';
import { Icons } from '@/common/constants/Icons';
import Text from '@/common/components/Text';
import { Colors } from '@/common/constants/Colors';
import AuthButton from '../../components/molecules/AuthButton';
import OrSection from '../../components/molecules/OrSection';
import { useAuth } from '../../hooks/useAuth';

const LoginScreen = () => {
  const { onSignupPage, onForgetPasswordPage, onLoginPress } = useAuth();
  useEffect(() => {
    console.log('useAuthPressed21 :: ');
  }, []);
  return (
    <Container>
      <ScrollContainer showsVerticalScrollIndicator={false}>
        <LoginHeader
          title="Login to your account"
          description="It’s great to see you again."
        />
        <InputSection
          marginTop={16}
          title="Email"
          placeholder="Enter your email address"
        />
        <InputSection
          marginTop={16}
          title="Password"
          placeholder="Enter your password"
          icon={Icons.EyeOffIcon}
        />
        <LoginTextContainer>
          <Text
            text="Forgot your password?  "
            color={Colors.MEDIUM_GRAY}
            fontSize={14}
            fontWeight="400"
          />
          <LoginSubTextContainer onPress={onForgetPasswordPage}>
            <Text
              text="Reset your password"
              color={Colors.DARK_GRAY}
              fontSize={14}
              fontWeight="500"
            />
          </LoginSubTextContainer>
        </LoginTextContainer>
        <CreateButtonContainer>
          <AuthButton
            text="Login"
            textColor={Colors.WHITE}
            backgroundColor={Colors.DARK_GRAY}
            onPress={onLoginPress}
          />
        </CreateButtonContainer>
        <OrSection />
        <GoogleButtonContainer>
          <AuthButton
            text="Sign Up with Google"
            textColor={Colors.DARK_GRAY}
            backgroundColor={Colors.WHITE}
            isBorder={true}
            icon={Icons.GoogleIcon}
          />
        </GoogleButtonContainer>
        <FacebookButtonContainer>
          <AuthButton
            text="Sign Up with Facebook"
            textColor={Colors.WHITE}
            backgroundColor={Colors.BLUE}
            isBorder={true}
            icon={Icons.FacebookIcon}
          />
        </FacebookButtonContainer>
      </ScrollContainer>
      <SignupTextContainer>
        <Text
          text="Don’t have an account?  "
          color={Colors.MEDIUM_GRAY}
          fontSize={14}
          fontWeight="400"
        />
        <LoginSubTextContainer onPress={onSignupPage}>
          <Text
            text="Join"
            color={Colors.DARK_GRAY}
            fontSize={14}
            fontWeight="500"
          />
        </LoginSubTextContainer>
      </SignupTextContainer>
    </Container>
  );
};

export default LoginScreen;
