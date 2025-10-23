import React from 'react';
import { Container } from './styles';
import Divider from '../../atoms/Divider';
import Text from '@/common/components/Text';
import { Colors } from '@/common/constants/Colors';

interface OrSectionProps {}

const OrSection = ({}: OrSectionProps) => {
  return (
    <Container>
      <Divider />
      <Text
        text="Or"
        color={Colors.MEDIUM_GRAY}
        fontSize={14}
        fontWeight="400"
      />
      <Divider />
    </Container>
  );
};

export default OrSection;
