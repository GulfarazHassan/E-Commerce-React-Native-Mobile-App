import React, { FC } from 'react';
import { Container, ImageContainer } from './styles';
import { ImageSourcePropType } from 'react-native';

interface InputIconProps {
  image: ImageSourcePropType;
  onPress?: () => void;
}

const InputIcon: FC<InputIconProps> = ({ image, onPress }) => {
  return (
    <Container onPress={onPress}>
      <ImageContainer source={image} />
    </Container>
  );
};

export default InputIcon;
