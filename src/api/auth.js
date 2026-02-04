import api from './axiosConfig';

// Funções da API relacionadas à autenticação
export const authAPI = {
  // Login com username (pode ser username, email ou telefone) e senha
  login: async (username, password) => {
    try {
      const response = await api.post('/api/usuarios/login/', {
        username,
        password
      });
      return response.data;
    } catch (error) {
      console.error('Erro no login:', error.response?.data || error.message);
      throw error;
    }
  },

  // Registro de um novo usuário
  register: async (userData) => {
    try {
      const response = await api.post('/api/usuarios/registro/', userData);
      return response.data;
    } catch (error) {
      console.error('Erro no registro:', error.response?.data || error.message);
      throw error;
    }
  },

  // Logout do usuário
  logout: async () => {
    try {
      await api.post('/api/usuarios/logout/');
      return true;
    } catch (error) {
      console.error('Erro no logout:', error.response?.data || error.message);
      throw error;
    }
  },

  // Obter perfil do usuário
  getProfile: async () => {
    try {
      const response = await api.get('/api/usuarios/meu-perfil/');
      return response.data;
    } catch (error) {
      console.error('Erro ao obter perfil:', error.response?.data || error.message);
      throw error;
    }
  },

  // Atualizar perfil do usuário
  updateProfile: async (userData) => {
    try {
      const response = await api.patch('/api/usuarios/meu-perfil/', userData);
      return response.data;
    } catch (error) {
      console.error('Erro ao atualizar perfil:', error.response?.data || error.message);
      throw error;
    }
  }
};

export default authAPI;