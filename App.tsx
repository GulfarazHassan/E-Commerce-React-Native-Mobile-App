import { View, StyleSheet } from 'react-native';
import RootNavigation from './src/navigation';
import { store } from './src/store/store';
import { Provider } from 'react-redux';

function App() {
  return <AppContent />;
}

function AppContent() {
  return (
    <Provider store={store}>
      <View style={styles.container}>{RootNavigation()}</View>
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
