import React, { FC } from 'react';
import { Container, IconContainer } from './styles';
import Text from '@/common/components/Text';
import { Colors } from '@/common/constants/Colors';
import { ImageSourcePropType } from 'react-native';

interface AuthButtonProps {
  text: string;
  textColor: string;
  backgroundColor: string;
  isBorder?: boolean;
  icon?: ImageSourcePropType;
  onPress?: () => void;
}

const AuthButton: FC<AuthButtonProps> = ({
  text,
  textColor,
  backgroundColor,
  isBorder = false,
  icon,
  onPress,
}) => {
  return (
    <Container
      backgroundColor={backgroundColor}
      isBorder={isBorder}
      onPress={onPress}
    >
      {icon && <IconContainer source={icon} />}
      <Text text={text} color={textColor} fontSize={16} fontWeight="500" />
    </Container>
  );
};

export default AuthButton;
