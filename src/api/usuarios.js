import api from './axiosConfig';

// Funções da API relacionadas ao usuário
export const userAPI = {
  // Obter dados do usuário
  getUserData: async () => {
    try {
      const response = await api.get('/api/usuarios/meu-perfil/');
      return response.data;
    } catch (error) {
      console.error('Erro ao obter dados do usuário:', error.response?.data || error.message);
      throw error;
    }
  },

  // Atualizar dados do usuário
  updateUserData: async (userData) => {
    try {
      const response = await api.patch('/api/usuarios/meu-perfil/', userData);
      return response.data;
    } catch (error) {
      console.error('Erro ao atualizar dados do usuário:', error.response?.data || error.message);
      throw error;
    }
  },

  // Atualizar senha do usuário
  updatePassword: async (passwordData) => {
    try {
      const response = await api.post('/api/usuarios/alterar-senha/', passwordData);
      return response.data;
    } catch (error) {
      console.error('Erro ao atualizar senha:', error.response?.data || error.message);
      throw error;
    }
  }
};

export default userAPI;