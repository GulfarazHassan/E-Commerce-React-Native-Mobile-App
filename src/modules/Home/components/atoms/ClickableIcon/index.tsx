import React, { FC } from 'react';
import { ClickableIconProps } from '../../../types';
import { Icon, IconContainer } from './styles';

const ClickableIcon: FC<ClickableIconProps> = ({
  icon,
  onPress,
  width,
  height,
  containerWidth,
  containerHeight,
  disabled = false,
  containerBackground,
}) => {
  return (
    <IconContainer
      onPress={onPress}
      width={containerWidth}
      height={containerHeight}
      background={containerBackground}
      disabled={disabled}
    >
      <Icon source={icon} width={width} height={height} />
    </IconContainer>
  );
};

export default ClickableIcon;
