import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { Provider } from 'react-redux';
import { store } from './src/store';
import RootNavigator from './src/navigation/RootNavigator';
import GlobalModal from './src/components/GlobalModal';

export default function App() {
  return (
    <Provider store={store}>
      <RootNavigator />
      <GlobalModal />
      <StatusBar style="auto" />
    </Provider>
  );
}
