import React, { FC } from 'react';
import {
  ButtonContainer,
  CartContainer,
  Container,
  EmptyContainer,
  ScrollContainer,
} from './styles';
import DeatilImage from '../../molecules/DeatilImage';
import DetailDescription from '../../molecules/DetailDescription';
import DetailSize from '../../molecules/DetailSize';
import ButtonWithIcon from '../../atoms/ButtonWithIcon';
import { Colors } from '@/common/constants/Colors';
import { Icons } from '@/common/constants/Icons';
import DetailPrice from '../../molecules/DetailPrice';

interface ProductDetailCardProps {
  onRatingPress: () => void;
}

const ProductDetailCard: FC<ProductDetailCardProps> = ({ onRatingPress }) => {
  return (
    <Container>
      <ScrollContainer showsVerticalScrollIndicator={false}>
        <DeatilImage
          image="https://images.rawpixel.com/image_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTEyL3M4MC1wYWktMTYyMC5qcGc.jpg"
          onFavoritPress={() => {}}
        />
        <DetailDescription
          name="Regular Fit Slogan"
          rating={4.5}
          reviews={100}
          description={
            'The name says it all, the right size slightly snugs the body leaving enough room for comfort in the sleeves and waist.'
          }
          onRatingPress={onRatingPress}
        />
        <DetailSize />
        <EmptyContainer />
      </ScrollContainer>
      <ButtonContainer>
        <DetailPrice />
        <CartContainer>
          <ButtonWithIcon
            text="Add to Cart"
            textColor={Colors.WHITE}
            backgroundColor={Colors.DARK_GRAY}
            icon={Icons.BagIcon}
            onPress={() => {}}
          />
        </CartContainer>
      </ButtonContainer>
    </Container>
  );
};

export default ProductDetailCard;
