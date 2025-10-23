import { DETAILS_SCREEN } from '@/navigation/types/constants';
import { RootStackParamList } from '@/navigation/types/types';
import { NavigationProp, useNavigation } from '@react-navigation/native';

export const useHome = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  const onItemPress = () => {
    navigation.navigate(DETAILS_SCREEN, {});
  };

  return {
    onItemPress,
  };
};
