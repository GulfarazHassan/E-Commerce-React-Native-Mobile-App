import { Colors } from '@/common/constants/Colors';
import styled from '@emotion/native';

export const Container = styled.TouchableOpacity(({}) => ({
  height: 50,
  width: 50,
  borderRadius: 10,
  backgroundColor: Colors.WHITE,
  borderWidth: 1.35,
  borderColor: Colors.BORDER_GRAY,
  alignItems: 'center',
  justifyContent: 'center',
}));
