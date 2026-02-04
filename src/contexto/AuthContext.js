import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { authAPI } from '../api/auth';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  // Verificar se o usuário já está autenticado ao iniciar o app
  useEffect(() => {
    const verificarToken = async () => {
      try {
        const token = await AsyncStorage.getItem('userToken');
        const userData = await AsyncStorage.getItem('userData');
        
        if (token && userData) {
          setUsuario(JSON.parse(userData));
          setIsAuthenticated(true);
          
          // Opcionalmente, você pode validar o token com o backend
          try {
            const perfil = await authAPI.getProfile();
            // Atualizar os dados locais com os dados mais recentes do servidor
            await AsyncStorage.setItem('userData', JSON.stringify(perfil));
            setUsuario(perfil);
          } catch (error) {
            // Se houver erro na validação do token, fazer logout
            await logout();
          }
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
  const login = async (username, senha) => {
    try {
      setCarregando(true);
      setErro(null);
      
      // Chamada à API real de login
      const response = await authAPI.login(username, senha);
      
      // Salvando os dados do usuário e token
      const userData = {
        id: response.user_id,
        nome: response.nome,
        email: response.email,
        username: response.username,
        tipo: response.tipo
        // Outros dados que você deseja armazenar localmente
      };
      
      await AsyncStorage.setItem('userToken', response.token);
      await AsyncStorage.setItem('userData', JSON.stringify(userData));
      
      setUsuario(userData);
      setIsAuthenticated(true);
      return true;
    } catch (error) {
      console.log('Erro no login:', error);
      setErro(error.response?.data?.message || 'Falha no login. Verifique suas credenciais.');
      return false;
    } finally {
      setCarregando(false);
    }
  };

  // Função de logout
  const logout = async () => {
    try {
      setCarregando(true);
      
      // Chamada à API real de logout
      try {
        await authAPI.logout();
      } catch (error) {
        console.log('Erro ao fazer logout no servidor:', error);
        // Continuamos com o logout local mesmo se houver erro no servidor
      }
      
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
  const register = async (userData) => {
    try {
      setCarregando(true);
      setErro(null);
      
      // Formatar os dados conforme esperado pela API
      const formattedData = {
        username: userData.username,
        email: userData.email,
        password: userData.password,
        password_confirm: userData.password_confirm,
        first_name: userData.first_name,
        last_name: userData.last_name,
        telefone: userData.telefone,
        numero_bi: userData.numero_bi || "",
        data_nascimento: userData.data_nascimento || "",
        tipo: "cliente" // Definido como cliente por padrão
      };
      
      // Chamada à API real de registro
      const response = await authAPI.register(formattedData);
      
      // Login automático após registro bem-sucedido
      return await login(userData.username, userData.password);
    } catch (error) {
      console.log('Erro no registro:', error);
      setErro(error.response?.data?.message || 'Falha no registro. Tente novamente.');
      return false;
    } finally {
      setCarregando(false);
    }
  };

  // Função para atualizar o perfil do usuário
  const updateProfile = async (userData) => {
    try {
      setCarregando(true);
      setErro(null);
      
      // Chamada à API real para atualizar o perfil
      const response = await authAPI.updateProfile(userData);
      
      // Atualizar os dados do usuário no AsyncStorage
      const updatedUserData = {
        ...usuario,
        ...response
      };
      
      await AsyncStorage.setItem('userData', JSON.stringify(updatedUserData));
      
      setUsuario(updatedUserData);
      return true;
    } catch (error) {
      console.log('Erro ao atualizar perfil:', error);
      setErro(error.response?.data?.message || 'Falha ao atualizar perfil. Tente novamente.');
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
        erro,
        login,
        logout,
        register,
        updateProfile,
        setErro
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;