import { MainNavigator } from '../../../navigation';
import {
  DETAILS_SCREEN,
  HOME_SCREEN,
  REVIEW_SCREEN,
} from '../../../navigation/types/constants';
import DetailScreen from '../screens/DetailScreen';
import HomeScreen from '../screens/HomeScreen';
import ReviewScreen from '../screens/ReviewScreen';

export const HomeNavigation = () => (
  <MainNavigator.Group>
    <MainNavigator.Screen name={HOME_SCREEN} component={HomeScreen} />
    <MainNavigator.Screen name={DETAILS_SCREEN} component={DetailScreen} />
    <MainNavigator.Screen name={REVIEW_SCREEN} component={ReviewScreen} />
  </MainNavigator.Group>
);
