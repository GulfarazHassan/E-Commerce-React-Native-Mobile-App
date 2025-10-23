import { Colors } from '@/common/constants/Colors';
import styled from '@emotion/native';

interface ContainerProps {
  containerSize: number;
  spacing: number;
}

interface FavoriteImageProps {
  imageSize: number;
}

export const Container = styled.TouchableOpacity<ContainerProps>(
  ({ containerSize, spacing }) => ({
    height: containerSize,
    width: containerSize,
    borderRadius: 8,
    backgroundColor: Colors.WHITE,
    position: 'absolute',
    top: spacing,
    right: spacing,
    alignItems: 'center',
    justifyContent: 'center',
  }),
);

export const FavoriteImage = styled.Image<FavoriteImageProps>(
  ({ imageSize }) => ({
    height: imageSize,
    width: imageSize,
  }),
);
