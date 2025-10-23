import React from 'react';
import { Container } from './styles';
import InputValueText from '../../atoms/InputValueText';
import InputIcon from '../../atoms/InputIcon';
import { ImageSourcePropType } from 'react-native';

interface InputContainerProps {
  placeholder: string;
  icon?: ImageSourcePropType;
}

const InputContainer = ({ placeholder, icon }: InputContainerProps) => {
  return (
    <Container>
      <InputValueText placeholder={placeholder} />
      {icon && <InputIcon image={icon} />}
    </Container>
  );
};

export default InputContainer;
