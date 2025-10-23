import React, { FC } from 'react';
import { Container, SubHeadingContainer } from './styles';
import Text from '@/common/components/Text';
import { Colors } from '@/common/constants/Colors';

interface LoginHeaderProps {
  title: string;
  description: string;
}

const LoginHeader: FC<LoginHeaderProps> = ({ title, description }) => {
  return (
    <Container>
      <Text
        text={title}
        color={Colors.DARK_GRAY}
        fontSize={32}
        fontWeight="600"
      />
      <SubHeadingContainer>
        <Text
          text={description}
          color={Colors.MEDIUM_GRAY}
          fontSize={16}
          fontWeight="400"
          numberOfLines={3}
        />
      </SubHeadingContainer>
    </Container>
  );
};

export default LoginHeader;
