import React, { FC } from 'react';
import { Container } from './styles';
import Text from '@/common/components/Text';
import { Colors } from '@/common/constants/Colors';

interface SizeButtonProps {
  onPress: () => void;
  text: string;
}

const SizeButton: FC<SizeButtonProps> = ({ onPress, text }) => {
  return (
    <Container onPress={onPress}>
      <Text
        text={text}
        color={Colors.DARK_GRAY}
        fontSize={20}
        fontWeight="500"
      />
    </Container>
  );
};

export default SizeButton;
