// src/telas/ingressos/MeusIngressos.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// Importe as imagens locais, Depois essa parte vai sair para pegar as imagens da api
import filme1 from '../../assets/imagens/filmes/filme1.jpg';
import filme2 from '../../assets/imagens/filmes/filme2.jpg';
import filme3 from '../../assets/imagens/filmes/filme3.jpg';

// Componentes
import Header from '../../componentes/common/Header';
import IngressoCard from '../../componentes/ingresso/IngressoCard';
import Loading from '../../componentes/common/Loading';

// Hooks personalizados
import { useIngressos } from '../../hooks/useIngressos';

// Constantes
import { colors } from '../../constantes/colors';

const MeusIngressos = () => {
  const navigation = useNavigation();
  const { ingressos, carregando, carregarIngressos } = useIngressos();
  const [filtroAtivo, setFiltroAtivo] = useState('proximos');

  useEffect(() => {
    carregarIngressos();
  }, []);

  if (carregando && !ingressos) {
    return <Loading />;
  }

  // Ingressos simulados para o exemplo
  const ingressosSimulados = [
    {
      id: 1,
      filme: {
        titulo: 'Aventuras Extraordinárias',
        poster: filme1,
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
        poster: filme2,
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
        poster: filme3,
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

  const filtrarIngressos = () => {
    if (filtroAtivo === 'proximos') {
      return ingressosSimulados.filter(ingresso => 
        ingresso.status === 'ativo' && new Date(ingresso.sessao.data) > new Date()
      );
    } else if (filtroAtivo === 'historico') {
      return ingressosSimulados.filter(ingresso => 
        ingresso.status === 'usado' || new Date(ingresso.sessao.data) < new Date()
      );
    }
    return ingressosSimulados;
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor={colors.primaryDark} barStyle="light-content" />
      
      <Header title="Meus Ingressos" />
      
      <View style={styles.container}>
        {/* Filtros */}
        <View style={styles.filtrosContainer}>
          <TouchableOpacity
            style={[
              styles.filtroBtn,
              filtroAtivo === 'proximos' && styles.filtroBtnAtivo,
            ]}
            onPress={() => setFiltroAtivo('proximos')}
          >
            <Text
              style={[
                styles.filtroText,
                filtroAtivo === 'proximos' && styles.filtroTextAtivo,
              ]}
            >
              Próximos
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[
              styles.filtroBtn,
              filtroAtivo === 'historico' && styles.filtroBtnAtivo,
            ]}
            onPress={() => setFiltroAtivo('historico')}
          >
            <Text
              style={[
                styles.filtroText,
                filtroAtivo === 'historico' && styles.filtroTextAtivo,
              ]}
            >
              Histórico
            </Text>
          </TouchableOpacity>
        </View>

        {/* Lista de Ingressos */}
        {filtrarIngressos().length > 0 ? (
          <FlatList
            data={filtrarIngressos()}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <IngressoCard
                ingresso={item}
                onPress={() => navigation.navigate('DetalhesIngresso', { id: item.id })}
              />
            )}
            contentContainerStyle={styles.ingressosList}
            showsVerticalScrollIndicator={false}
          />
        ) : (
          <View style={styles.emptyContainer}>
            <Icon name="ticket-outline" size={80} color={colors.gray} />
            <Text style={styles.emptyText}>
              {filtroAtivo === 'proximos'
                ? 'Você não possui ingressos para sessões futuras'
                : 'Seu histórico de ingressos está vazio'}
            </Text>
            <TouchableOpacity
              style={styles.buyButton}
              onPress={() => navigation.navigate('Home')}
            >
              <Text style={styles.buyButtonText}>
                Comprar Ingressos
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.backgroundLight,
  },
  container: {
    flex: 1,
    paddingTop: 16,
  },
  filtrosContainer: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginBottom: 16,
    backgroundColor: colors.white,
    borderRadius: 8,
    padding: 4,
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  filtroBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  filtroBtnAtivo: {
    backgroundColor: colors.primary,
  },
  filtroText: {
    fontWeight: '600',
    color: colors.textPrimary,
  },
  filtroTextAtivo: {
    color: colors.white,
  },
  ingressosList: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyText: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 24,
  },
  buyButton: {
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  buyButtonText: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default MeusIngressos;