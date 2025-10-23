import React from 'react';
import { Container } from './styles';
import DetailHeader from '../../components/organisms/DetailHeader';
import { useDetail } from '../../hooks/useDetail';

const ReviewScreen = () => {
  const { onBackPress } = useDetail();

  return (
    <Container>
      <DetailHeader onBackPress={onBackPress} title="Reviews" />
    </Container>
  );
};

export default ReviewScreen;
