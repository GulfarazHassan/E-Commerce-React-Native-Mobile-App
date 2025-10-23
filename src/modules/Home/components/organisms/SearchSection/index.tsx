import React, { FC } from 'react';
import { Container } from './styles';
import SearchInput from '../../molecules/SearchInput';
import ClickableIcon from '../../atoms/ClickableIcon';
import { Icons } from '../../../../../common/constants/Icons';
import { Colors } from '../../../../../common/constants/Colors';

const SearchSection: FC = () => {
  return (
    <Container>
      <SearchInput />
      <ClickableIcon
        icon={Icons.FilterIcon}
        width={24}
        height={24}
        containerBackground={Colors.DARK_GRAY}
        containerWidth={52}
        containerHeight={52}
      />
    </Container>
  );
};

export default SearchSection;
