import { ImageSourcePropType } from 'react-native';

export interface TabBarIconProps {
  focused: boolean;
  title: string;
  activeImage: ImageSourcePropType;
  inactiveImage: ImageSourcePropType;
  badgeCount?: number;
  shouldShowBadge?: boolean;
  headerShow?: boolean;
}

export interface BottomTabTypes {
  name: string;
  component: React.ComponentType<any>;
  activeImage: ImageSourcePropType;
  inactiveImage: ImageSourcePropType;
}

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
