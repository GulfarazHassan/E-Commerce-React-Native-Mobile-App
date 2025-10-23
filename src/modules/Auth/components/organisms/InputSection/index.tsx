import React from 'react';
import { Container } from './styles';
import Text from '@/common/components/Text';
import { Colors } from '@/common/constants/Colors';
import InputContainer from '../../molecules/InputContainer';
import { ImageSourcePropType } from 'react-native';

interface InputSectionProps {
  marginTop: number;
  placeholder: string;
  title: string;
  icon?: ImageSourcePropType;
}

const InputSection = ({
  marginTop,
  placeholder,
  title,
  icon,
}: InputSectionProps) => {
  return (
    <Container marginTop={marginTop}>
      <Text
        text={title}
        color={Colors.DARK_GRAY}
        fontSize={16}
        fontWeight="500"
      />
      <InputContainer placeholder={placeholder} icon={icon} />
    </Container>
  );
};

export default InputSection;
