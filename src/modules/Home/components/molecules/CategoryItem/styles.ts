import styled from '@emotion/native';
import { Colors } from '../../../../../common/constants/Colors';

interface ContainerProps {
  isSelected: boolean;
  isLast: boolean;
}

export const Container = styled.TouchableOpacity<ContainerProps>(
  ({ isSelected, isLast }) => ({
    paddingVertical: 7,
    paddingHorizontal: 20,
    ...(isSelected
      ? { backgroundColor: Colors.DARK_GRAY }
      : { borderWidth: 1, borderColor: Colors.BORDER_GRAY }),
    borderRadius: 10,
    ...(isLast && { marginRight: 24 }),
    height: 36,
  }),
);
