import React, { FC } from 'react';
import { Container } from './styles';
import { Colors } from '../../../../../common/constants/Colors';
import Text from '@/common/components/Text';

interface CategoryItemProps {
  title: string;
  isSelected: boolean;
  onPress: () => void;
  isLast?: boolean;
}

const CategoryItem: FC<CategoryItemProps> = ({
  title,
  isSelected,
  onPress,
  isLast = false,
}) => {
  return (
    <Container isSelected={isSelected} onPress={onPress} isLast={isLast}>
      <Text
        text={title}
        color={isSelected ? Colors.WHITE : Colors.DARK_GRAY}
        fontSize={16}
        fontWeight="500"
      />
    </Container>
  );
};

export default CategoryItem;
