import React from 'react';
import {
  ArrowIcon,
  BackgroundImage,
  Button,
  ButtonContainer,
  Container,
  DescriptionContainer,
  MainImage,
  TitleText,
} from './styles';
import { Icons } from '@/common/constants/Icons';
import Text from '@/common/components/Text';
import { Colors } from '@/common/constants/Colors';

const GetStartScreen = () => {
  return (
    <Container>
      <TitleText>
        Define {'\n'}yourself in{'\n'}your unique{'\n'}way.
      </TitleText>
      <DescriptionContainer>
        <BackgroundImage source={Icons.MainBackgroundImage} />
        <MainImage source={Icons.MainPageImage} />
      </DescriptionContainer>
      <ButtonContainer>
        <Button>
          <Text
            text="Next"
            color={Colors.WHITE}
            fontSize={16}
            fontWeight="600"
          />
          <ArrowIcon source={Icons.RightArrowIcon} />
        </Button>
      </ButtonContainer>
    </Container>
  );
};

export default GetStartScreen;
