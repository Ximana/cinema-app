// src/navegacao/AppNavigator.js
import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// Navigators
import BottomTabNavigator from './BottomTabNavigator';
import AuthNavigator from './AuthNavigator';

// Context
import { AuthContext } from '../contexto/AuthContext';

import DetalhesFilme from '../telas/filmes/DetalhesFilme';
import SelecionarAssentos from '../telas/reservas/SelecionarAssentos';
import ResumoPagamento from '../telas/reservas/ResumoPagamento';
import ConfirmacaoReserva from '../telas/reservas/ConfirmacaoReserva';
import DetalhesIngresso from '../telas/ingressos/DetalhesIngresso';
import EditarPerfil from '../telas/perfil/EditarPerfil';
import DetalhesUnidade from '../telas/unidades/DetalhesUnidade';

const Stack = createStackNavigator();
const AppNavigator = () => {
  const { isAuthenticated } = useContext(AuthContext);
  return (
    <NavigationContainer>
      {isAuthenticated ? (
        
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
            cardStyle: { backgroundColor: 'white' },
            cardStyleInterpolator: ({ current, layouts }) => {
              return {
                cardStyle: {
                  transform: [
                    {
                      translateX: current.progress.interpolate({
                        inputRange: [0, 1],
                        outputRange: [layouts.screen.width, 0],
                      }),
                    },
                  ],
                },
              };
            },
          }}
        >
          <Stack.Screen name="Main" component={BottomTabNavigator} />
          <Stack.Screen name="DetalhesFilme" component={DetalhesFilme} />
          <Stack.Screen name="SelecionarAssentos" component={SelecionarAssentos} />
          <Stack.Screen name="ResumoPagamento" component={ResumoPagamento} />
          <Stack.Screen name="ConfirmacaoReserva" component={ConfirmacaoReserva} />
          <Stack.Screen name="DetalhesIngresso" component={DetalhesIngresso} />
          <Stack.Screen name="EditarPerfil" component={EditarPerfil} />
          <Stack.Screen name="DetalhesUnidade" component={DetalhesUnidade} />
        
        </Stack.Navigator>
      ) : (
        <AuthNavigator />
      )}
    </NavigationContainer>
  );
};

export default AppNavigator;