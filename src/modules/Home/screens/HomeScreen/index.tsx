import { Text } from 'react-native';
import React from 'react';
import { Container } from './styles';
import Header from '../../components/organisms/Header';
import SearchSection from '../../components/organisms/SearchSection';
import Catrgories from '../../components/organisms/Catrgories';
import ItemsSection from '@/modules/Home/components/organisms/ItemsSection';
import { useHome } from '../../hooks/useHome';

const HomeScreen = () => {
  const { onItemPress } = useHome();

  return (
    <Container edges={['top', 'left', 'right']}>
      <Header />
      <SearchSection />
      <Catrgories />

      <ItemsSection onItemPress={onItemPress} />
    </Container>
  );
};

export default HomeScreen;
