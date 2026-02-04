import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Defina a URL base da API
const BASE_URL = 'http://192.168.52.187:8000'; // Ajuste conforme necessário para da API

// Crie uma instância do axios com a URL base
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Adiciona um interceptor para incluir o token de autenticação em todas as requisições
api.interceptors.request.use(
  async (config) => {
    // Busca o token do AsyncStorage
    const token = await AsyncStorage.getItem('userToken');
    
    // Se o token existir, adiciona ao cabeçalho das requisições
    if (token) {
      config.headers['Authorization'] = `Token ${token}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Adicione um interceptor para lidar com erros de resposta
api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    // Se o erro for de autenticação (401), podemos fazer logout automático
    if (error.response && error.response.status === 401) {
      await AsyncStorage.removeItem('userToken');
      await AsyncStorage.removeItem('userData');
      // Aqui você pode adicionar lógica para redirecionar para a tela de login se necessário
    }
    
    return Promise.reject(error);
  }
);

export default api;