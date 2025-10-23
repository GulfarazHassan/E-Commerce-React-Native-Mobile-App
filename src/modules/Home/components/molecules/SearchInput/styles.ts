import styled from '@emotion/native';
import { Colors } from '../../../../../common/constants/Colors';

export const Container = styled.View(({}) => ({
  height: 52,
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: 20,
  borderRadius: 10,
  borderWidth: 1,
  borderColor: Colors.BORDER_GRAY,
  flex: 1,
  marginRight: 8,
}));
