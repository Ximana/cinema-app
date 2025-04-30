import React from 'react';
import {StatusBar} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {colors} from './src/constantes/colors';
import AppNavigator from './src/navegacao/AppNavigator';
import {AuthProvider} from './src/contexto/AuthContext';

const App = () => {
  return (
    <SafeAreaProvider>
      <StatusBar backgroundColor={colors.primaryDark} barStyle="light-content" />
      <AuthProvider>
        <AppNavigator />
      </AuthProvider>
    </SafeAreaProvider>
  );
};

export default App;