import { Colors } from '@/common/constants/Colors';
import styled from '@emotion/native';

export const Container = styled.View(({}) => ({
  marginTop: 8,
  height: 52,
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: 20,
  borderRadius: 10,
  borderWidth: 1,
  borderColor: Colors.BORDER_GRAY,
}));
