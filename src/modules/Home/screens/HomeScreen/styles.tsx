import { Colors } from '@/common/constants/Colors';
import styled from '@emotion/native';
import { SafeAreaView } from 'react-native-safe-area-context';

export const Container = styled(SafeAreaView)(() => ({
  flex: 1,
  backgroundColor: Colors.WHITE,
}));
