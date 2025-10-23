import { Colors } from '@/common/constants/Colors';
import styled from '@emotion/native';

interface ContainerProps {
  backgroundColor: string;
  isBorder: boolean;
}

export const Container = styled.TouchableOpacity<ContainerProps>(
  ({ backgroundColor, isBorder }) => ({
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 54,
    borderRadius: 10,
    backgroundColor: backgroundColor,
    ...(isBorder && {
      borderWidth: 1,
      borderColor: Colors.BORDER_GRAY,
    }),
  }),
);

export const IconContainer = styled.Image(({}) => ({
  width: 24,
  height: 24,
  marginRight: 10,
}));
