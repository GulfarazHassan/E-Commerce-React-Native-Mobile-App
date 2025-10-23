import { ImageSourcePropType } from 'react-native';

export interface TextContainerProps {
  color: string;
  fontSize: number;
  fontWeight:
    | 'normal'
    | 'bold'
    | '100'
    | '200'
    | '300'
    | '400'
    | '500'
    | '600'
    | '700'
    | '800'
    | '900';
}

export interface TextProps extends TextContainerProps {
  text: string;
  numberOfLines?: number;
}

export interface IconProps {
  width: number;
  height: number;
}

export interface IconContainerProps {
  width?: number;
  height?: number;
  background?: string;
}

export interface ClickableIconProps extends IconProps {
  icon: ImageSourcePropType;
  onPress?: () => void;
  containerWidth?: number;
  containerHeight?: number;
  containerBackground?: string;
  disabled?: boolean;
}

export interface ItemCardType {
  id: number;
  title: string;
  image: ImageSourcePropType;
  price: number;
  discount: number;
}
