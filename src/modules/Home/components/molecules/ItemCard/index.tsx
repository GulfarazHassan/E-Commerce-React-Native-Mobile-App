import React, { FC, memo } from 'react';
import {
  Container,
  DiscountContainer,
  NameContainer,
  PriceContainer,
} from './styles';
import { ItemCardType } from '../../../types';
import CardImage from '../../atoms/CardImage';
import { Colors } from '../../../../../common/constants/Colors';
import Text from '@/common/components/Text';
import { Icons } from '@/common/constants/Icons';
import FavoriteButton from '../../atoms/FavoriteButton';

interface ItemCardProps {
  item: ItemCardType;
  onItemPress: () => void;
}

const ItemCard: FC<ItemCardProps> = memo(({ item, onItemPress }) => {
  return (
    <Container onPress={onItemPress}>
      <CardImage image={item.image} />
      <NameContainer>
        <Text
          text={item.title}
          color={Colors.DARK_GRAY}
          fontSize={16}
          fontWeight="600"
        />
      </NameContainer>
      <PriceContainer>
        <Text
          text={`$${item.price}`}
          color={Colors.MEDIUM_GRAY}
          fontSize={12}
          fontWeight="500"
        />
        {item.discount ? (
          <DiscountContainer>
            <Text
              text={`-$${item.discount}`}
              color={Colors.RED}
              fontSize={12}
              fontWeight="500"
            />
          </DiscountContainer>
        ) : null}
      </PriceContainer>
      <FavoriteButton
        containerSize={34}
        imageSize={18}
        spacing={12}
        onPress={() => {}}
        image={Icons.HeartFilledIcon}
      />
    </Container>
  );
});

export default ItemCard;
