import { Colors } from '@/common/constants/Colors';
import styled from '@emotion/native';

export const Container = styled.TouchableOpacity(({}) => ({
  width: '47%',
}));

export const NameContainer = styled.View(({}) => ({
  marginTop: 8,
}));

export const PriceContainer = styled.View(({}) => ({
  marginTop: 3,
  flexDirection: 'row',
}));

export const DiscountContainer = styled.View(({}) => ({
  marginLeft: 8,
}));
