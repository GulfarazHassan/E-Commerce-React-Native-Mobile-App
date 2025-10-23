import React from 'react';
import {
  Container,
  CreateButtonContainer,
  FacebookButtonContainer,
  GoogleButtonContainer,
  LoginSubTextContainer,
  LoginTextContainer,
  ScrollContainer,
} from './styles';
import LoginHeader from '../../components/organisms/LoginHeader';
import InputSection from '../../components/organisms/InputSection';
import { Icons } from '@/common/constants/Icons';
import Text from '@/common/components/Text';
import { Colors } from '@/common/constants/Colors';
import AuthButton from '../../components/molecules/AuthButton';
import OrSection from '../../components/molecules/OrSection';
import { useAuth } from '../../hooks/useAuth';

const SignUpScreen = () => {
  const { onBackPress, onLoginPress } = useAuth();

  return (
    <Container>
      <ScrollContainer showsVerticalScrollIndicator={false}>
        <LoginHeader
          title="Create an account"
          description="Let’s create your account."
        />
        <InputSection
          marginTop={24}
          title="Full Name"
          placeholder="Enter your full name"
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
            text="Already have an account? "
            color={Colors.MEDIUM_GRAY}
            fontSize={14}
            fontWeight="400"
          />
          <LoginSubTextContainer onPress={onBackPress}>
            <Text
              text="Login"
              color={Colors.DARK_GRAY}
              fontSize={14}
              fontWeight="500"
            />
          </LoginSubTextContainer>
        </LoginTextContainer>
        <CreateButtonContainer onPress={onLoginPress}>
          <AuthButton
            text="Create an Account"
            textColor={Colors.WHITE}
            backgroundColor={Colors.DARK_GRAY}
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
    </Container>
  );
};

export default SignUpScreen;
