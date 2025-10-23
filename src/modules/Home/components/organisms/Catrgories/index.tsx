import React, { FC, useState } from 'react';
import { Container, ScrollContainer } from './styles';
import CategoryItem from '../../molecules/CategoryItem';
import { categories } from '../../../../../common/constants/data';

const Catrgories: FC = () => {
  const [selectedCategory, setSelectedCategory] = useState(0);
  return (
    <Container>
      <ScrollContainer
        contentContainerStyle={{
          gap: 8,
        }}
        horizontal
        showsHorizontalScrollIndicator={false}
      >
        {categories?.map((category, index) => (
          <CategoryItem
            key={category.title}
            title={category.title}
            isSelected={selectedCategory === category.id}
            onPress={() => setSelectedCategory(index)}
            isLast={index === categories.length - 1}
          />
        ))}
      </ScrollContainer>
    </Container>
  );
};

export default Catrgories;
