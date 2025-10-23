import {
  FORGET_PASSWORD_SCREEN,
  LOGIN_SCREEN,
  MAIN_SCREEN,
  SIGNUP_SCREEN,
} from '@/navigation/types/constants';
import { RootStackParamList } from '@/navigation/types/types';
import { NavigationProp, useNavigation } from '@react-navigation/native';

export const useAuth = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  const onSignupPage = () => {
    navigation.navigate(SIGNUP_SCREEN, {});
  };

  const onLoginPage = () => {
    navigation.navigate(LOGIN_SCREEN, {});
  };

  const onForgetPasswordPage = () => {
    navigation.navigate(FORGET_PASSWORD_SCREEN, {});
  };

  const onBackPress = () => {
    navigation.goBack();
  };

  const onLoginPress = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: MAIN_SCREEN }],
    });
  };

  return {
    onSignupPage,
    onLoginPage,
    onForgetPasswordPage,
    onBackPress,
    onLoginPress,
  };
};
