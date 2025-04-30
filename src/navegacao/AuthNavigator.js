// src/navegacao/AuthNavigator.js
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

// Telas de autenticação
import Login from '../telas/auth/Login';
import Registro from '../telas/auth/Registro';
import RecuperarSenha from '../telas/auth/RecuperarSenha';

const Stack = createStackNavigator();

const AuthNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
      initialRouteName="Login"
    >
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Registro" component={Registro} />
      <Stack.Screen name="RecuperarSenha" component={RecuperarSenha} />
    </Stack.Navigator>
  );
};

export default AuthNavigator;