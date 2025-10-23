import React, { FC } from 'react';
import { ImageContainer } from './styles';
import { TextProps } from '../../../types';
import { ImageSourcePropType } from 'react-native';

interface CardImageProps {
  image: ImageSourcePropType;
}

const CardImage: FC<CardImageProps> = ({ image }) => {
  return <ImageContainer source={image} />;
};

export default CardImage;
