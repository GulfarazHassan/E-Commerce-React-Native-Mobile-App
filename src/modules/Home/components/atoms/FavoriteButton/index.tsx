import React, { FC } from 'react';
import { Container, FavoriteImage } from './styles';
import { ImageSourcePropType } from 'react-native';

interface FavoriteButtonProps {
  containerSize: number;
  imageSize: number;
  spacing: number;
  onPress: () => void;
  image: ImageSourcePropType;
}

const FavoriteButton: FC<FavoriteButtonProps> = ({
  containerSize,
  imageSize,
  onPress,
  image,
  spacing,
}) => {
  return (
    <Container
      containerSize={containerSize}
      spacing={spacing}
      onPress={onPress}
    >
      <FavoriteImage imageSize={imageSize} source={image} />
    </Container>
  );
};

export default FavoriteButton;
