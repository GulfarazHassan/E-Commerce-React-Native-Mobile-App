import styled from '@emotion/native';

interface TabTextProps {
  color: string;
}

export const Container = styled.View(() => ({
  width: 54,
  alignItems: 'center',
  marginTop: 16,
}));

export const TabIcon = styled.Image(() => ({
  width: 24,
  height: 24,
}));

export const TabTextContainer = styled.View(({}) => ({
  marginTop: 4,
}));
