import { MainNavigator } from '../../../navigation';
import { SEARCH_SCREEN } from '../../../navigation/types/constants';
import SearchScreen from '../screens/SearchScreen';

export const SearchNavigation = () => (
  <MainNavigator.Group>
    <MainNavigator.Screen name={SEARCH_SCREEN} component={SearchScreen} />
  </MainNavigator.Group>
);
