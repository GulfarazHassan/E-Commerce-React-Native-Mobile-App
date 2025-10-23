import React, { FC } from 'react';
import { Container } from './styles';
import SizeButton from '../../atoms/SizeButton';

interface DetailSizeProps {}

const DetailSize: FC<DetailSizeProps> = ({}) => {
  return (
    <Container>
      <SizeButton text="S" onPress={() => {}} />
      <SizeButton text="M" onPress={() => {}} />
      <SizeButton text="L" onPress={() => {}} />
      <SizeButton text="XL" onPress={() => {}} />
    </Container>
  );
};

export default DetailSize;
