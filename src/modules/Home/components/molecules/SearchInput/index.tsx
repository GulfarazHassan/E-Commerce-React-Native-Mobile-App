import React, { FC } from 'react';
import { Container } from './styles';
import ClickableIcon from '../../atoms/ClickableIcon';
import { Icons } from '../../../../../common/constants/Icons';
import InputSearchText from '../../atoms/InputSearchText';

const SearchInput: FC = ({}) => {
  return (
    <Container>
      <ClickableIcon icon={Icons.SearchIcon} width={24} height={24} />
      <InputSearchText placeholder="Search for clothes..." />
    </Container>
  );
};

export default SearchInput;
