import styled from '@emotion/native';
import { Colors } from '../../../../../common/constants/Colors';

export const TextInputContainer = styled.TextInput(({}) => ({
  flex: 1,
  fontSize: 16,
  fontWeight: '400',
  color: Colors.DARK_GRAY,
  marginLeft: 12,
}));
