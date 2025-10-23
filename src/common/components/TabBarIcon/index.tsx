import { StyleSheet } from 'react-native';
import React, { FC } from 'react';
import { TabBarIconProps } from '../../types';
import { Container, TabIcon, TabTextContainer } from './styles';
import { Colors } from '../../constants/Colors';
import Text from '../Text';

const TabBarIcon: FC<TabBarIconProps> = ({
  focused,
  title,
  activeImage,
  inactiveImage,
}) => {
  return (
    <Container>
      <TabIcon source={focused ? activeImage : inactiveImage} />
      <TabTextContainer>
        <Text
          text={title}
          color={focused ? Colors.DARK_GRAY : Colors.LIGHT_GRAY}
          fontSize={12}
          fontWeight="500"
        />
      </TabTextContainer>
    </Container>
  );
};

export default TabBarIcon;

const styles = StyleSheet.create({});
