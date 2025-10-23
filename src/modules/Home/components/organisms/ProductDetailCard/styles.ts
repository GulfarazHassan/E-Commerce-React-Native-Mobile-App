import { Colors } from '@/common/constants/Colors';
import styled from '@emotion/native';

export const Container = styled.View(({}) => ({
  flex: 1,
  paddingHorizontal: 24,
  marginTop: 20,
}));

export const ScrollContainer = styled.ScrollView(({}) => ({
  flex: 1,
}));

export const EmptyContainer = styled.View(({}) => ({
  height: 20,
}));

export const ButtonContainer = styled.View(({}) => ({
  paddingTop: 20,
  borderTopWidth: 1,
  borderTopColor: Colors.BORDER_GRAY,
  flexDirection: 'row',
}));

export const CartContainer = styled.View(({}) => ({
  flex: 1,
}));
