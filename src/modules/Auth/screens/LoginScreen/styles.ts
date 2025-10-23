import { Colors } from '@/common/constants/Colors';
import styled from '@emotion/native';
import { SafeAreaView } from 'react-native-safe-area-context';

export const Container = styled(SafeAreaView)(() => ({
  flex: 1,
  paddingHorizontal: 24,
  backgroundColor: Colors.WHITE,
}));

export const ScrollContainer = styled.ScrollView(() => ({
  flex: 1,
}));

export const LoginTextContainer = styled.View(() => ({
  flexDirection: 'row',
  marginTop: 12,
}));

export const LoginSubTextContainer = styled.TouchableOpacity(() => ({}));

export const CreateButtonContainer = styled.View(() => ({
  marginTop: 24,
}));

export const GoogleButtonContainer = styled.View(() => ({
  marginTop: 24,
}));

export const FacebookButtonContainer = styled.View(() => ({
  marginTop: 16,
}));

export const SignupTextContainer = styled.View(() => ({
  flexDirection: 'row',
  marginTop: 12,
  justifyContent: 'center',
}));
