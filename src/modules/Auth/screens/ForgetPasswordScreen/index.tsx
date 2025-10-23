import React from 'react';
import { Container, CreateButtonContainer, EmailContainer } from './styles';
import LoginHeader from '../../components/organisms/LoginHeader';
import InputSection from '../../components/organisms/InputSection';
import { Colors } from '@/common/constants/Colors';
import AuthButton from '../../components/molecules/AuthButton';
import AuthHeader from '../../components/organisms/AuthHeader';
import { useAuth } from '../../hooks/useAuth';

const ForgetPasswordScreen = () => {
  const { onBackPress, onLoginPress } = useAuth();

  return (
    <Container>
      <AuthHeader onPress={onBackPress} />
      <LoginHeader
        title="Forgot password"
        description="Enter your email address below, and we’ll send you a temporary password to access your account."
      />

      <InputSection
        marginTop={24}
        title="Email"
        placeholder="Enter your email address"
      />
      <EmailContainer />

      <CreateButtonContainer onPress={onLoginPress}>
        <AuthButton
          text="Get Password"
          textColor={Colors.WHITE}
          backgroundColor={Colors.DARK_GRAY}
        />
      </CreateButtonContainer>
    </Container>
  );
};

export default ForgetPasswordScreen;
