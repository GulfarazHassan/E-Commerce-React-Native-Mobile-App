import React, { FC } from 'react';
import { Container } from './styles';
import SizeButton from '../../atoms/SizeButton';
import { Colors } from '@/common/constants/Colors';
import Text from '@/common/components/Text';

interface DetailPriceProps {}

const DetailPrice: FC<DetailPriceProps> = ({}) => {
  return (
    <Container>
      <Text
        text="Price"
        color={Colors.MEDIUM_GRAY}
        fontSize={16}
        fontWeight="400"
      />
      <Text
        text="$ 1,190"
        color={Colors.DARK_GRAY}
        fontSize={24}
        fontWeight="600"
      />
    </Container>
  );
};

export default DetailPrice;
