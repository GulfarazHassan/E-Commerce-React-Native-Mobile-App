import React, { FC } from 'react';
import { Container } from './styles';
import { FlatList } from 'react-native';
import { itemsList } from '../../../../../common/constants/data';
import ItemCard from '../../molecules/ItemCard';

interface ItemsSectionProps {
  onItemPress: () => void;
}
const ItemsSection: FC<ItemsSectionProps> = ({ onItemPress }) => {
  return (
    <Container>
      <FlatList
        data={itemsList}
        renderItem={({ item }) => (
          <ItemCard item={item} onItemPress={onItemPress} />
        )}
        numColumns={2}
        keyExtractor={item => item.id.toString()}
        columnWrapperStyle={{
          justifyContent: 'space-between',
          marginBottom: 20,
        }}
        showsVerticalScrollIndicator={false}
      />
    </Container>
  );
};

export default ItemsSection;
