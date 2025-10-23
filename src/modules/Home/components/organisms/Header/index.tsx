import React, { FC } from 'react';
import { Container } from './styles';
import ClickableIcon from '../../atoms/ClickableIcon';
import { Icons } from '../../../../../common/constants/Icons';
import { Colors } from '../../../../../common/constants/Colors';
import Text from '@/common/components/Text';

const Header: FC = () => {
  return (
    <Container>
      <Text
        text="Discover"
        color={Colors.DARK_GRAY}
        fontSize={32}
        fontWeight="600"
      />
      <ClickableIcon
        icon={Icons.BellIcon}
        onPress={() => {}}
        width={24}
        height={24}
      />
    </Container>
  );
};

export default Header;
