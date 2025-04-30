// src/hooks/useFilmes.js
import { useState } from 'react';

export const useFilmes = () => {
  const [filmes, setFilmes] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState(null);

  const carregarFilmes = async () => {
    try {
      setCarregando(true);
      setErro(null);
      
      // Simulação de chamada à API
      // Na implementação real, você faria uma chamada à API aqui
      
      // Dados simulados
      const filmesSimulados = [
        {
          id: 1,
          titulo: 'Aventuras Extraordinárias',
          poster: 'https://via.placeholder.com/150',
          classificacao: '12 anos',
          duracao_minutos: 120,
          genero: 'Aventura',
        },
        {
          id: 2,
          titulo: 'O Mistério da Montanha',
          poster: 'https://via.placeholder.com/150',
          classificacao: 'Livre',
          duracao_minutos: 105,
          genero: 'Mistério',
        },
        {
          id: 3,
          titulo: 'Herói Desconhecido',
          poster: 'https://via.placeholder.com/150',
          classificacao: '14 anos',
          duracao_minutos: 135,
          genero: 'Ação',
        },
        {
          id: 4,
          titulo: 'Amor nas Estrelas',
          poster: 'https://via.placeholder.com/150',
          classificacao: '12 anos',
          duracao_minutos: 110,
          genero: 'Romance',
        },
      ];
      
      // Simulação de tempo de resposta da API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setFilmes(filmesSimulados);
    } catch (error) {
      setErro('Erro ao carregar filmes. Tente novamente mais tarde.');
      console.log('Erro ao carregar filmes:', error);
    } finally {
      setCarregando(false);
    }
  };

  const buscarFilmePorId = (id) => {
    return filmes.find(filme => filme.id === id) || null;
  };

  return {
    filmes,
    carregando,
    erro,
    carregarFilmes,
    buscarFilmePorId,
  };
};
