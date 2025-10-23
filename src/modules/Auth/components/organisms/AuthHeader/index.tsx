import React, { FC } from 'react';
import { Container } from './styles';
import Text from '@/common/components/Text';
import { Colors } from '@/common/constants/Colors';
import InputIcon from '../../atoms/InputIcon';
import { Icons } from '@/common/constants/Icons';

interface AuthHeaderProps {
  onPress: () => void;
}

const AuthHeader: FC<AuthHeaderProps> = ({ onPress }) => {
  return (
    <Container>
      <InputIcon image={Icons.BackArrowIcon} onPress={onPress} />
    </Container>
  );
};

export default AuthHeader;
