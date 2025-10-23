import styled from '@emotion/native';

export const Container = styled.View(({}) => ({
  marginTop: 12,
}));

export const RatingContainer = styled.TouchableOpacity(({}) => ({
  marginVertical: 13,
  flexDirection: 'row',
}));

export const RatingImage = styled.Image(({}) => ({
  height: 18,
  width: 18,
  marginRight: 6,
}));
