import { MainNavigator } from '../../../navigation';
import {
  FORGET_PASSWORD_SCREEN,
  GET_START_SCREEN,
  LOGIN_SCREEN,
  SIGNUP_SCREEN,
} from '../../../navigation/types/constants';
import ForgetPasswordScreen from '../screens/ForgetPasswordScreen';
import GetStartScreen from '../screens/GetStartScreen';
import LoginScreen from '../screens/LoginScreen';
import SignUpScreen from '../screens/SignUpScreen';

export const AuthNavigation = () => (
  <MainNavigator.Group>
    <MainNavigator.Screen name={GET_START_SCREEN} component={GetStartScreen} />
    <MainNavigator.Screen name={LOGIN_SCREEN} component={LoginScreen} />
    <MainNavigator.Screen name={SIGNUP_SCREEN} component={SignUpScreen} />
    <MainNavigator.Screen
      name={FORGET_PASSWORD_SCREEN}
      component={ForgetPasswordScreen}
    />
  </MainNavigator.Group>
);
