import styled from '@emotion/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../../../common/constants/Colors';

export const Container = styled(SafeAreaView)(() => ({
  flex: 1,
}));

export const TitleText = styled.Text(({}) => ({
  fontSize: 64,
  fontWeight: '600',
  color: Colors.DARK_GRAY,
  paddingLeft: 24,
  fontFamily: 'GeneralSans-Regular',
  lineHeight: 64 * 0.8,
  lineSpacing: -64 * 0.05,
  paddingTop: 24,
}));

export const DescriptionContainer = styled.View(() => ({
  flex: 1,
  position: 'relative',
}));

export const MainImage = styled.Image(() => ({
  width: '100%',
  height: '150%',
  position: 'absolute',
  top: -120,
  right: -50,
  bottom: 0,
}));

export const BackgroundImage = styled.Image(() => ({
  width: '100%',
  height: '100%',
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
}));

export const ButtonContainer = styled.View(() => ({
  position: 'absolute',
  bottom: 0,
  left: 0,
  right: 0,
  backgroundColor: Colors.WHITE,
}));

export const Button = styled.TouchableOpacity(() => ({
  height: 54,
  marginHorizontal: 24,
  backgroundColor: Colors.DARK_GRAY,
  marginBottom: 27,
  marginTop: 22,
  flexDirection: 'row',
  justifyContent: 'center',
  alignItems: 'center',
  borderRadius: 10,
}));

export const ArrowIcon = styled.Image(() => ({
  width: 24,
  height: 24,
  marginLeft: 10,
}));
