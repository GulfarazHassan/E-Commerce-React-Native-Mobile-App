import { css } from '@emotion/native';
import { StyleSheet } from 'react-native';

export const getTabBarStyle = () =>
  css({
    elevation: 0,
    alignItems: 'flex-end',
    height: 82,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: '#E6E6E6',
    backgroundColor: '#ffffff',
  });

export const tabBarItemStyle = css({
  justifyContent: 'center',
  height: 50,
  borderRadius: 15,
});
