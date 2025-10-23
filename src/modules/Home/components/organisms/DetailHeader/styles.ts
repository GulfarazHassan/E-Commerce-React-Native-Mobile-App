import { Colors } from '@/common/constants/Colors';
import styled from '@emotion/native';

export const Container = styled.View(({}) => ({
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  paddingHorizontal: 24,
  height: 32,
  backgroundColor: Colors.WHITE,
}));
