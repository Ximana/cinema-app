// src/hooks/useUnidades.js
import { useState } from 'react';

export const useUnidades = () => {
  const [unidades, setUnidades] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState(null);

  const carregarUnidades = async () => {
    try {
      setCarregando(true);
      setErro(null);
      
      // Simulação de chamada à API
      // Na implementação real, você faria uma chamada à API aqui
      
      // Dados simulados
      const unidadesSimuladas = [
        {
          id: 1,
          nome: 'CinemaXM Shopping',
          localizacao: 'Shopping Center Luanda',
          provincia: 'Luanda',
          municipio: 'Luanda',
          telefone: '+244 923 456 789',
          endereco: 'Av. 4 de Fevereiro, 1234, Shopping Luanda, Piso 3',
          horario_funcionamento: 'Segunda a Domingo: 10h às 22h',
          quantidade_salas: 6,
          recursos: ['Estacionamento', 'Acessibilidade', 'Bomboniere', 'Lounge VIP'],
          imagens: [
            require('../assets/imagens/unidades/cinema1_1.jpg'),
            require('../assets/imagens/unidades/cinema1_2.jpg'),
          ],
          coordenadas: {
            latitude: -8.838333,
            longitude: 13.234444
          },
          salas: [
            { id: 1, nome: 'Sala 1', capacidade: 120 },
            { id: 2, nome: 'Sala 2', capacidade: 150 },
            { id: 3, nome: 'Sala 3', capacidade: 180 },
          ]
        },
        {
          id: 2,
          nome: 'CinemaXM Centro',
          localizacao: 'Centro Comercial Belas',
          provincia: 'Luanda',
          municipio: 'Belas',
          telefone: '+244 923 789 123',
          endereco: 'Rua Comandante Dangereux, 567, Centro',
          horario_funcionamento: 'Segunda a Domingo: 11h às 23h',
          quantidade_salas: 4,
          recursos: ['Estacionamento', 'Bomboniere', 'Cafeteria'],
          imagens: [
            require('../assets/imagens/unidades/cinema1_1.jpg'),
            require('../assets/imagens/unidades/cinema1_2.jpg'),
          ],
          coordenadas: {
            latitude: -8.914722,
            longitude: 13.203056
          },
          salas: [
            { id: 4, nome: 'Sala 1', capacidade: 100 },
            { id: 5, nome: 'Sala 2', capacidade: 120 },
            { id: 6, nome: 'Sala 3', capacidade: 120 },
            { id: 7, nome: 'Sala 4 - VIP', capacidade: 60 },
          ]
        },
        {
          id: 3,
          nome: 'CinemaXM Talatona',
          localizacao: 'Talatona Shopping',
          provincia: 'Luanda',
          municipio: 'Talatona',
          telefone: '+244 923 222 333',
          endereco: 'Av. Talatona, 789, Shopping Talatona, Piso 2',
          horario_funcionamento: 'Segunda a Domingo: 10h às 00h',
          quantidade_salas: 8,
          recursos: ['Estacionamento', 'Acessibilidade', 'Bomboniere', 'IMAX', 'Sala 4D'],
          imagens: [
            require('../assets/imagens/unidades/cinema1_1.jpg'),
            require('../assets/imagens/unidades/cinema1_2.jpg'),
          ],
          coordenadas: {
            latitude: -8.919722,
            longitude: 13.189444
          },
          salas: [
            { id: 8, nome: 'Sala 1', capacidade: 150 },
            { id: 9, nome: 'Sala 2', capacidade: 150 },
            { id: 10, nome: 'Sala 3', capacidade: 200 },
            { id: 11, nome: 'Sala 4 - IMAX', capacidade: 280 },
            { id: 12, nome: 'Sala 5 - 4D', capacidade: 100 },
          ]
        },
      ];
      
      // Simulação de tempo de resposta da API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setUnidades(unidadesSimuladas);
    } catch (error) {
      setErro('Erro ao carregar unidades. Tente novamente mais tarde.');
      console.log('Erro ao carregar unidades:', error);
    } finally {
      setCarregando(false);
    }
  };

  const buscarUnidadePorId = (id) => {
    return unidades.find(unidade => unidade.id === id) || null;
  };

  // Função para buscar sessões por unidade
  const buscarSessoesPorUnidade = async (unidadeId, data = new Date()) => {
    try {
      setCarregando(true);
      
      // Simulação de sessões (em um cenário real, isto viria da API)
      const sessoesSimuladas = [
        {
          id: 1,
          filme_id: 1,
          filme: {
            id: 1,
            titulo: 'Aventuras Extraordinárias',
            poster: require('../assets/imagens/filmes/filme1.jpg'),
            classificacao: '12 anos',
            duracao_minutos: 136,
          },
          sala_id: 1,
          sala: { 
            id: 1, 
            nome: 'Sala 1', 
            capacidade: 120,
            unidade_id: 1 
          },
          data: new Date(2025, 4, 2, 14, 30), // 2 maio 2025, 14:30
          horario: '14:30',
          preco_base: 32.90,
          tipo: '2D',
          idioma: 'Dublado',
          assentos_disponiveis: 45,
        },
        {
          id: 2,
          filme_id: 2,
          filme: {
            id: 2,
            titulo: 'O Mistério da Montanha',
            poster: require('../assets/imagens/filmes/filme2.jpg'),
            classificacao: 'Livre',
            duracao_minutos: 105,
          },
          sala_id: 2,
          sala: { 
            id: 2, 
            nome: 'Sala 2', 
            capacidade: 150,
            unidade_id: 1 
          },
          data: new Date(2025, 4, 2, 17, 0), // 2 maio 2025, 17:00
          horario: '17:00',
          preco_base: 32.90,
          tipo: '2D',
          idioma: 'Legendado',
          assentos_disponiveis: 60,
        },
        {
          id: 3,
          filme_id: 3,
          filme: {
            id: 3,
            titulo: 'Herói Desconhecido',
            poster: require('../assets/imagens/filmes/filme3.jpg'),
            classificacao: '14 anos',
            duracao_minutos: 135,
          },
          sala_id: 1,
          sala: { 
            id: 1, 
            nome: 'Sala 1', 
            capacidade: 120,
            unidade_id: 1 
          },
          data: new Date(2025, 4, 2, 19, 30), // 2 maio 2025, 19:30
          horario: '19:30',
          preco_base: 42.90,
          tipo: '3D',
          idioma: 'Dublado',
          assentos_disponiveis: 80,
        },
        {
          id: 4,
          filme_id: 4,
          filme: {
            id: 4,
            titulo: 'Amor nas Estrelas',
            poster: require('../assets/imagens/filmes/filme4.jpg'),
            classificacao: '12 anos',
            duracao_minutos: 110,
          },
          sala_id: 4,
          sala: { 
            id: 4, 
            nome: 'Sala 1', 
            capacidade: 100,
            unidade_id: 2 
          },
          data: new Date(2025, 4, 2, 21, 45), // 2 maio 2025, 21:45
          horario: '21:45',
          preco_base: 42.90,
          tipo: '3D',
          idioma: 'Legendado',
          assentos_disponiveis: 92,
        },
        {
          id: 5,
          filme_id: 1,
          filme: {
            id: 1,
            titulo: 'Aventuras Extraordinárias',
            poster: require('../assets/imagens/filmes/filme1.jpg'),
            classificacao: '12 anos',
            duracao_minutos: 136,
          },
          sala_id: 4,
          sala: { 
            id: 4, 
            nome: 'Sala 1', 
            capacidade: 100,
            unidade_id: 2 
          },
          data: new Date(2025, 4, 2, 16, 15), // 2 maio 2025, 16:15
          horario: '16:15',
          preco_base: 32.90,
          tipo: '2D',
          idioma: 'Dublado',
          assentos_disponiveis: 55,
        },
      ];
      
      // Simular delay de rede
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Filtrar sessões pela unidade e data
      const sessoesFiltradas = sessoesSimuladas.filter(sessao => {
        const sessaoData = new Date(sessao.data);
        const dataFiltro = new Date(data);
        
        return (
          sessao.sala.unidade_id === unidadeId &&
          sessaoData.getDate() === dataFiltro.getDate() &&
          sessaoData.getMonth() === dataFiltro.getMonth() &&
          sessaoData.getFullYear() === dataFiltro.getFullYear()
        );
      });
      
      return sessoesFiltradas;
    } catch (error) {
      console.error('Erro ao buscar sessões por unidade:', error);
      return [];
    } finally {
      setCarregando(false);
    }
  };

  return {
    unidades,
    carregando,
    erro,
    carregarUnidades,
    buscarUnidadePorId,
    buscarSessoesPorUnidade,
  };
};