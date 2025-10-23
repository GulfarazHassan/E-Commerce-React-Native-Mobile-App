import React, { FC } from 'react';
import { Container, RatingContainer, RatingImage } from './styles';
import { Colors } from '@/common/constants/Colors';
import Text from '@/common/components/Text';
import { Icons } from '@/common/constants/Icons';

interface DetailDescriptionProps {
  name: string;
  rating: number;
  reviews: number;
  description: string;
  onRatingPress: () => void;
}

const DetailDescription: FC<DetailDescriptionProps> = ({
  name,
  rating,
  reviews,
  description,
  onRatingPress,
}) => {
  return (
    <Container>
      <Text
        text={name}
        color={Colors.DARK_GRAY}
        fontSize={24}
        fontWeight="600"
      />
      <RatingContainer onPress={onRatingPress}>
        <RatingImage source={Icons.StarFillIcon} />
        <Text
          text={`${rating}/5`}
          color={Colors.DARK_GRAY}
          fontSize={16}
          fontWeight="500"
        />
        <Text
          text={` (${reviews} reviews)`}
          color={Colors.MEDIUM_GRAY}
          fontSize={16}
          fontWeight="500"
        />
      </RatingContainer>
      <Text
        text={description}
        color={Colors.MEDIUM_GRAY}
        fontSize={16}
        fontWeight="400"
        numberOfLines={3}
      />
    </Container>
  );
};

export default DetailDescription;
