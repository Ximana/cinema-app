// src/navegacao/BottomTabNavigator.js
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// Screens(telas)
import HomeScreen from '../telas/filmes/ListaFilmes';
import IngressosScreen from '../telas/ingressos/MeusIngressos';
import PerfilScreen from '../telas/perfil/Perfil';

// Constantes de cor
import { colors } from '../constantes/colors';

const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {

  // Para Certificar de que os ícones estão carregados
  Icon.loadFont(); // Isso pode ajudar a carregar corretamente as fontes de ícone

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.gray,
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarStyle: styles.tabBar,
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Icon name="home" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Ingressos"
        component={IngressosScreen}
        options={{
          tabBarLabel: 'Ingressos',
          tabBarIcon: ({ color, size }) => (
            <Icon name="ticket-confirmation" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Perfil"
        component={PerfilScreen}
        options={{
          tabBarLabel: 'Perfil',
          tabBarIcon: ({ color, size }) => (
            <Icon name="account" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    height: 60,
    paddingBottom: 5,
    paddingTop: 5,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.lightGray,
    elevation: 8,
    shadowOpacity: 0.1,
    shadowRadius: 2,
    shadowOffset: {
      width: 0,
      height: -3,
    },
  },
  tabBarLabel: {
    fontSize: 12,
    fontWeight: '500',
  },
});

export default BottomTabNavigator;