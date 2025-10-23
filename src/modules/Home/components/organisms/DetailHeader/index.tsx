import React, { FC } from 'react';
import { Container } from './styles';
import ClickableIcon from '../../atoms/ClickableIcon';
import { Icons } from '../../../../../common/constants/Icons';
import { Colors } from '../../../../../common/constants/Colors';
import Text from '@/common/components/Text';

interface DetailHeaderProps {
  onBackPress: () => void;
  title: string;
}

const DetailHeader: FC<DetailHeaderProps> = ({ onBackPress, title }) => {
  return (
    <Container>
      <ClickableIcon
        icon={Icons.BackArrowIcon}
        onPress={onBackPress}
        width={24}
        height={24}
      />
      <Text
        text={title}
        color={Colors.DARK_GRAY}
        fontSize={24}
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

export default DetailHeader;
