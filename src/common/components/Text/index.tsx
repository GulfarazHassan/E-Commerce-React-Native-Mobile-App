import React, { FC } from 'react';
import { TextContainer } from './styles';
import { TextProps } from '@/common/types';

const Text: FC<TextProps> = ({
  color,
  fontSize,
  fontWeight,
  text,
  numberOfLines = 1,
}) => {
  return (
    <TextContainer
      color={color}
      fontSize={fontSize}
      fontWeight={fontWeight}
      numberOfLines={numberOfLines}
    >
      {text}
    </TextContainer>
  );
};

export default Text;
