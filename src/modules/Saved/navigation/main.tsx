import { MainNavigator } from '../../../navigation';
import { SAVED_SCREEN } from '../../../navigation/types/constants';
import SavedScreen from '../screens/SavedScreen';

export const SavedNavigation = () => (
  <MainNavigator.Group>
    <MainNavigator.Screen name={SAVED_SCREEN} component={SavedScreen} />
  </MainNavigator.Group>
);
