import React, { FC } from 'react';
import { Container, DetailImage } from './styles';
import FavoriteButton from '../../atoms/FavoriteButton';
import { Icons } from '@/common/constants/Icons';

interface DeatilImageProps {
  image: string;
  onFavoritPress: () => void;
}

const DeatilImage: FC<DeatilImageProps> = ({ image, onFavoritPress }) => {
  return (
    <Container>
      <DetailImage source={{ uri: image }} />
      <FavoriteButton
        containerSize={48}
        imageSize={24}
        spacing={16}
        onPress={() => {}}
        image={Icons.HeartFilledIcon}
      />
    </Container>
  );
};

export default DeatilImage;
