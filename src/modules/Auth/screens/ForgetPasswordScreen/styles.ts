import { Colors } from '@/common/constants/Colors';
import styled from '@emotion/native';
import { SafeAreaView } from 'react-native-safe-area-context';

export const Container = styled(SafeAreaView)(() => ({
  flex: 1,
  paddingHorizontal: 24,
  backgroundColor: Colors.WHITE,
}));

export const EmailContainer = styled(SafeAreaView)(() => ({
  flex: 1,
}));

export const CreateButtonContainer = styled.TouchableOpacity(() => ({
  marginTop: 24,
}));
