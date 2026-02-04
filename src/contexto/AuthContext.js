// src/contexto/AuthoContext.js
import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);

  // Verificar se o usuário já está autenticado ao iniciar o app
  useEffect(() => {
    const verificarToken = async () => {
      try {
        const token = await AsyncStorage.getItem('userToken');
        const userData = await AsyncStorage.getItem('userData');
        
        if (token && userData) {
          setUsuario(JSON.parse(userData));
          setIsAuthenticated(true);
        }
      } catch (error) {
        console.log('Erro ao verificar autenticação:', error);
      } finally {
        setCarregando(false);
      }
    };

    verificarToken();
  }, []);

  // Função de login
  const login = async (email, senha) => {
    // Simulação de autenticação bem-sucedida
    try {
      setCarregando(true);
      
      // Simulação de chamada à API
      // Na implementação real, você faria uma chamada à API de autenticação aqui
      
      // Dados simulados do usuário
      const usuarioSimulado = {
        id: 1,
        nome: 'Maria Silva',
        email: email,
        telefone: '(11) 98765-4321',
        foto_perfil: 'https://via.placeholder.com/150',
        tipo: 'cliente',
      };
      
      // Salvando os dados do usuário e token
      await AsyncStorage.setItem('userToken', 'token-simulado-123456');
      await AsyncStorage.setItem('userData', JSON.stringify(usuarioSimulado));
      
      setUsuario(usuarioSimulado);
      setIsAuthenticated(true);
      return true;
    } catch (error) {
      console.log('Erro no login:', error);
      return false;
    } finally {
      setCarregando(false);
    }
  };

  // Função de logout
  const logout = async () => {
    try {
      setCarregando(true);
      // Remover dados do AsyncStorage
      await AsyncStorage.removeItem('userToken');
      await AsyncStorage.removeItem('userData');
      
      setUsuario(null);
      setIsAuthenticated(false);
    } catch (error) {
      console.log('Erro no logout:', error);
    } finally {
      setCarregando(false);
    }
  };

  // Função de registro
  const registro = async (nome, email, senha) => {
    try {
      setCarregando(true);
      
      // Simulação de chamada à API para registro
      // Na implementação real, você faria uma chamada à API de registro aqui
      
      // Após o registro bem-sucedido, faça login automaticamente
      return await login(email, senha);
    } catch (error) {
      console.log('Erro no registro:', error);
      return false;
    } finally {
      setCarregando(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        usuario,
        carregando,
        login,
        logout,
        registro,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};