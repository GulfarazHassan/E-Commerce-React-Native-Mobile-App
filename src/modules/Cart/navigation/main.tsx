import { MainNavigator } from '../../../navigation';
import { CART_SCREEN } from '../../../navigation/types/constants';
import CartScreen from '../screens/CartScreen';

export const CartNavigation = () => (
  <MainNavigator.Group>
    <MainNavigator.Screen name={CART_SCREEN} component={CartScreen} />
  </MainNavigator.Group>
);
