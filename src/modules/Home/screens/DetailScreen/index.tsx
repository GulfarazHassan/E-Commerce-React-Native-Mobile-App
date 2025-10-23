import React from 'react';
import { Container } from './styles';
import DetailHeader from '../../components/organisms/DetailHeader';
import { useDetail } from '../../hooks/useDetail';
import ProductDetailCard from '../../components/organisms/ProductDetailCard';

const DetailScreen = () => {
  const { onBackPress, onRatingPress } = useDetail();

  return (
    <Container>
      <DetailHeader onBackPress={onBackPress} title="Details" />
      <ProductDetailCard onRatingPress={onRatingPress} />
    </Container>
  );
};

export default DetailScreen;
