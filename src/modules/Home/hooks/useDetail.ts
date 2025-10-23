import { REVIEW_SCREEN } from '@/navigation/types/constants';
import { RootStackParamList } from '@/navigation/types/types';
import { NavigationProp, useNavigation } from '@react-navigation/native';

export const useDetail = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  const onBackPress = () => {
    navigation.goBack();
  };

  const onRatingPress = () => {
    navigation.navigate(REVIEW_SCREEN, {});
  };

  return {
    onBackPress,
    onRatingPress,
  };
};
