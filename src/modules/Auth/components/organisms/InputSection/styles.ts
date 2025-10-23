import styled from '@emotion/native';

interface ContainerProps {
  marginTop: number;
}

export const Container = styled.View<ContainerProps>(({ marginTop }) => ({
  marginTop: marginTop,
}));
