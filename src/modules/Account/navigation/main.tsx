import { MainNavigator } from '../../../navigation';
import { ACCOUNT_SCREEN } from '../../../navigation/types/constants';
import AccountScreen from '../screens/AccountScreen';

export const AccountNavigation = () => (
  <MainNavigator.Group>
    <MainNavigator.Screen name={ACCOUNT_SCREEN} component={AccountScreen} />
  </MainNavigator.Group>
);
