import { TextContainerProps } from '@/common/types';
import styled from '@emotion/native';

export const TextContainer = styled.Text<TextContainerProps>(
  ({ color, fontSize, fontWeight }) => ({
    color: color,
    fontSize: fontSize,
    fontWeight: fontWeight,
    fontFamily: 'GeneralSans-Regular',
  }),
);
