import styled from '@emotion/native';
import { IconContainerProps, IconProps } from '../../../types';

export const IconContainer = styled.TouchableOpacity<IconContainerProps>(
  ({ width, height, background }) => ({
    ...(background && { backgroundColor: background }),
    ...(width && height ? { width: width, height: height } : {}),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  }),
);

export const Icon = styled.Image<IconProps>(({ width, height }) => ({
  width: width,
  height: height,
}));
