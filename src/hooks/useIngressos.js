// src/hooks/useIngressos.js
import { useState } from 'react';

export const useIngressos = () => {
  const [ingressos, setIngressos] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState(null);

  const carregarIngressos = async () => {
    try {
      setCarregando(true);
      setErro(null);
      
      // Simulação de chamada à API
      // Na implementação real, você faria uma chamada à API aqui
      
      // Dados simulados
      const ingressosSimulados = [
        {
          id: 1,
          filme: {
            titulo: 'Aventuras Extraordinárias',
            poster: 'https://via.placeholder.com/150',
          },
          sessao: {
            data: new Date(2025, 4, 5, 19, 30), // 5 de maio de 2025, 19:30
            sala: 'Sala 3',
          },
          reserva: {
            assentos: ['D12', 'D13'],
            status: 'confirmado',
          },
          unidade: {
            nome: 'CinemaXM Shopping',
          },
          numero: 'INGR-1234567',
          status: 'ativo',
        },
        {
          id: 2,
          filme: {
            titulo: 'O Mistério da Montanha',
            poster: 'https://via.placeholder.com/150',
          },
          sessao: {
            data: new Date(2025, 5, 12, 20, 0), // 12 de junho de 2025, 20:00
            sala: 'Sala 1',
          },
          reserva: {
            assentos: ['F8'],
            status: 'confirmado',
          },
          unidade: {
            nome: 'CinemaXM Centro',
          },
          numero: 'INGR-7654321',
          status: 'ativo',
        },
        {
          id: 3,
          filme: {
            titulo: 'Herói Desconhecido',
            poster: 'https://via.placeholder.com/150',
          },
          sessao: {
            data: new Date(2025, 3, 20, 15, 0), // 20 de abril de 2025, 15:00 (passado)
            sala: 'Sala 5',
          },
          reserva: {
            assentos: ['H10', 'H11', 'H12'],
            status: 'usado',
          },
          unidade: {
            nome: 'CinemaXM Shopping',
          },
          numero: 'INGR-9876543',
          status: 'usado',
        },
      ];
      
      // Simulação de tempo de resposta da API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setIngressos(ingressosSimulados);
    } catch (error) {
      setErro('Erro ao carregar ingressos. Tente novamente mais tarde.');
      console.log('Erro ao carregar ingressos:', error);
    } finally {
      setCarregando(false);
    }
  };

  const buscarIngressoPorId = (id) => {
    return ingressos.find(ingresso => ingresso.id === id) || null;
  };

  return {
    ingressos,
    carregando,
    erro,
    carregarIngressos,
    buscarIngressoPorId,
  };
};
