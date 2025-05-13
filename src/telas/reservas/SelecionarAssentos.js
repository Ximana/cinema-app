// src/telas/reservas/SelecionarAssentos.js
import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  FlatList,
  Alert,
  StatusBar,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// Componentes | R$
import Header from '../../componentes/common/Header';
import Loading from '../../componentes/common/Loading';

// Contexto
import { AuthContext } from '../../contexto/AuthContext';

// Utilidades
import { formatDate } from '../../utils/dateUtils';

// Constantes
import { colors } from '../../constantes/colors';

// Estilos
import { styles } from './stylesSelecionarAssentos';


const SelecionarAssentos = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { filme_id, sessao_id } = route.params;
  const { usuario } = useContext(AuthContext);

  const [carregando, setCarregando] = useState(true);
  const [filme, setFilme] = useState(null);
  const [sessao, setSessao] = useState(null);
  const [sala, setSala] = useState(null);
  const [assentosDisponiveis, setAssentosDisponiveis] = useState([]);
  const [assentosSelecionados, setAssentosSelecionados] = useState([]);
  const [precoTotal, setPrecoTotal] = useState(0);

  // Configuração da sala e disposição dos assentos
  const FILEIRAS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
  const ASSENTOS_POR_FILEIRA = 16;
  
  // Simulação de dados para desenvolvimento
  useEffect(() => {
    const carregarDados = async () => {
      // Em um cenário real, buscaria os dados da API
      setTimeout(() => {
        // Dados simulados do filme
        const filmeSimulado = {
          id: filme_id,
          titulo: 'Aventuras Extraordinárias',
          classificacao: '12 anos',
          duracao_minutos: 136,
          poster: require('../../assets/imagens/filmes/filme1.jpg'),
        };
        
        // Dados simulados da sessão
        const sessaoSimulada = {
          id: sessao_id,
          filme_id: filme_id,
          sala_id: 3,
          horario: new Date(2025, 4, 1, 19, 30), // 1º maio 2025, 19:30
          preco_base: 32.90,
          tipo: '3D',
          idioma: 'Dublado',
        };
        
        // Dados simulados da sala
        const salaSimulada = {
          id: 3,
          nome: 'Sala 3',
          capacidade: 160,
          unidade: {
            id: 1,
            nome: 'CinemaXM Shopping',
            localizacao: 'Av. Principal, 1000',
          },
          layout: {
            fileiras: FILEIRAS,
            assentos_por_fileira: ASSENTOS_POR_FILEIRA,
          },
        };
        
        // Simulação de assentos já ocupados
        const assentosOcupadosSimulados = [
          'A3', 'A4', 'B5', 'B6', 'B7', 'C10', 'C11', 'C12',
          'D8', 'D9', 'E14', 'E15', 'F2', 'F3', 'G5', 'G6',
          'H12', 'H13', 'I7', 'I8', 'I9', 'J1', 'J2'
        ];
        
        // Gerar todos os assentos com status
        const todosAssentos = [];
        
        FILEIRAS.forEach(fileira => {
          for (let i = 1; i <= ASSENTOS_POR_FILEIRA; i++) {
            const codigoAssento = `${fileira}${i}`;
            const estado = assentosOcupadosSimulados.includes(codigoAssento) ? 'ocupado' : 'disponivel';
            
            // Adicionar assentos especiais (acessibilidade) para alguns assentos específicos
            let tipo = 'normal';
            if ((fileira === 'A' && (i === 1 || i === 2)) || 
                (fileira === 'A' && (i === 15 || i === 16))) {
              tipo = 'acessibilidade';
            }
            
            // Adicionar assentos premium para a fileira central
            if (fileira === 'E' || fileira === 'F') {
              tipo = 'premium';
            }
            
            todosAssentos.push({
              id: codigoAssento,
              fileira,
              numero: i,
              estado,
              tipo
            });
          }
        });
        
        setFilme(filmeSimulado);
        setSessao(sessaoSimulada);
        setSala(salaSimulada);
        setAssentosDisponiveis(todosAssentos);
        setCarregando(false);
      }, 1000);
    };
    
    carregarDados();
  }, [filme_id, sessao_id]);
  
  // Função para calcular o preço total com base nos assentos selecionados
  useEffect(() => {
    if (sessao) {
      let total = 0;
      assentosSelecionados.forEach(codigo => {
        const assento = assentosDisponiveis.find(a => a.id === codigo);
        
        // Preço base para todos os assentos
        let precoAssento = sessao.preco_base;
        
        // Adicionar valor extra para assentos premium
        if (assento && assento.tipo === 'premium') {
          precoAssento += 5.00; // kz 5,00 adicionais para assentos premium
        }
        
        total += precoAssento;
      });
      
      setPrecoTotal(total);
    }
  }, [assentosSelecionados, sessao, assentosDisponiveis]);
  
  // Função para selecionar/desselecionar um assento
  const toggleAssento = (codigoAssento) => {
    const assento = assentosDisponiveis.find(a => a.id === codigoAssento);
    
    if (assento.estado === 'ocupado') {
      return; // Não permite selecionar assentos ocupados
    }
    
    if (assentosSelecionados.includes(codigoAssento)) {
      // Se já está selecionado, remove da seleção
      setAssentosSelecionados(assentosSelecionados.filter(id => id !== codigoAssento));
    } else {
      // Limita a seleção a 8 assentos
      if (assentosSelecionados.length >= 8) {
        Alert.alert(
          'Limite de assentos',
          'Você pode selecionar no máximo 8 assentos por reserva.'
        );
        return;
      }
      // Adiciona à seleção
      setAssentosSelecionados([...assentosSelecionados, codigoAssento]);
    }
  };
  
  // Função para renderizar um assento individual
  const renderAssento = (assento) => {
    let backgroundColor, borderColor, textColor;
    
    const selecionado = assentosSelecionados.includes(assento.id);
    
    if (assento.estado === 'ocupado') {
      backgroundColor = colors.lightGray;
      borderColor = colors.gray;
      textColor = colors.darkGray;
    } else if (selecionado) {
      backgroundColor = colors.primary;
      borderColor = colors.primaryDark;
      textColor = colors.white;
    } else if (assento.tipo === 'premium') {
      backgroundColor = colors.white;
      borderColor = colors.secondary;
      textColor = colors.secondary;
    } else if (assento.tipo === 'acessibilidade') {
      backgroundColor = colors.white;
      borderColor = colors.info;
      textColor = colors.info;
    } else {
      backgroundColor = colors.white;
      borderColor = colors.primary;
      textColor = colors.textPrimary;
    }
    
    return (
      <TouchableOpacity
        key={assento.id}
        style={[
          styles.assento,
          { backgroundColor, borderColor },
          assento.estado === 'ocupado' && styles.assentoOcupado,
          selecionado && styles.assentoSelecionado,
          assento.tipo === 'acessibilidade' && styles.assentoAcessibilidade
        ]}
        onPress={() => toggleAssento(assento.id)}
        disabled={assento.estado === 'ocupado'}
      >
        <Text style={[styles.assentoTexto, { color: textColor }]}>
          {assento.numero}
        </Text>
      </TouchableOpacity>
    );
  };
  
  // Função para renderizar o título de uma fileira
  const renderFileiraLabel = (fileira) => {
    return (
      <View style={styles.fileiraLabel}>
        <Text style={styles.fileiraTexto}>{fileira}</Text>
      </View>
    );
  };
  
  // Função para renderizar o mapa de assentos por fileira
  const renderFileira = (fileira) => {
    const assentosFileira = assentosDisponiveis.filter(
      assento => assento.fileira === fileira
    );
    
    return (
      <View style={styles.fileira} key={fileira}>
        {renderFileiraLabel(fileira)}
        <View style={styles.assentosFileira}>
          {assentosFileira.map(assento => renderAssento(assento))}
        </View>
      </View>
    );
  };
  
  // Função para continuar com a compra
  const continuarCompra = () => {
    if (assentosSelecionados.length === 0) {
      Alert.alert(
        'Selecione assentos',
        'Por favor, selecione pelo menos um assento para continuar.'
      );
      return;
    }
    
    navigation.navigate('ResumoPagamento', {
      filme_id: filme.id,
      sessao_id: sessao.id,
      assentos: assentosSelecionados,
      preco_total: precoTotal,
    });
  };
  
  if (carregando || !filme || !sessao || !sala) {
    return <Loading message="Carregando mapa de assentos..." />;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor={colors.primaryDark} barStyle="light-content" />
      <Header 
        title="Selecionar Assentos" 
        showBackButton
      />
      
      <ScrollView style={styles.container}>
        {/* Informações do filme e sessão */}
        <View style={styles.resumoContainer}>
          <Text style={styles.tituloFilme}>{filme.titulo}</Text>
          <View style={styles.detalhesFilme}>
            <View style={styles.detalheItem}>
              <Icon name="calendar-clock" size={16} color={colors.textSecondary} />
              <Text style={styles.detalheTexto}>
                {formatDate(sessao.horario, { hour: '2-digit', minute: '2-digit' })}
              </Text>
            </View>
            <View style={styles.detalheItem}>
              <Icon name="theater" size={16} color={colors.textSecondary} />
              <Text style={styles.detalheTexto}>
                {sala.nome} • {sessao.tipo} • {sessao.idioma}
              </Text>
            </View>
            <View style={styles.detalheItem}>
              <Icon name="map-marker" size={16} color={colors.textSecondary} />
              <Text style={styles.detalheTexto}>
                {sala.unidade.nome}
              </Text>
            </View>
          </View>
        </View>
        
        {/* Legenda */}
        <View style={styles.legendaContainer}>
          <View style={styles.legendaItem}>
            <View style={[styles.legendaIcone, styles.legendaDisponivel]} />
            <Text style={styles.legendaTexto}>Disponível</Text>
          </View>
          <View style={styles.legendaItem}>
            <View style={[styles.legendaIcone, styles.legendaSelecionado]} />
            <Text style={styles.legendaTexto}>Selecionado</Text>
          </View>
          <View style={styles.legendaItem}>
            <View style={[styles.legendaIcone, styles.legendaOcupado]} />
            <Text style={styles.legendaTexto}>Ocupado</Text>
          </View>
          <View style={styles.legendaItem}>
            <View style={[styles.legendaIcone, styles.legendaPremium]} />
            <Text style={styles.legendaTexto}>Premium</Text>
          </View>
          <View style={styles.legendaItem}>
            <View style={[styles.legendaIcone, styles.legendaAcessibilidade]} />
            <Text style={styles.legendaTexto}>Acessibilidade</Text>
          </View>
        </View>
        
        {/* Tela de cinema */}
        <View style={styles.telaContainer}>
          <View style={styles.tela} />
          <Text style={styles.telaTexto}>TELA</Text>
        </View>
        
        {/* Mapa de assentos */}
        <View style={styles.mapaContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.mapaAssentos}>
              {FILEIRAS.map(fileira => renderFileira(fileira))}
            </View>
          </ScrollView>
        </View>
        
        {/* Resumo da seleção */}
        <View style={styles.resumoSelecaoContainer}>
          <Text style={styles.resumoTitulo}>
            Assentos selecionados ({assentosSelecionados.length})
          </Text>
          
          <View style={styles.assentosSelecionadosContainer}>
            {assentosSelecionados.length > 0 ? (
              <FlatList
                data={assentosSelecionados.sort()}
                keyExtractor={(item) => item}
                horizontal
                showsHorizontalScrollIndicator={false}
                renderItem={({item}) => (
                  <View style={styles.assentoTag}>
                    <Text style={styles.assentoTagTexto}>{item}</Text>
                    <TouchableOpacity
                      onPress={() => toggleAssento(item)}
                      hitSlop={{ top: 10, right: 10, bottom: 10, left: 10 }}
                    >
                      <Icon name="close-circle" size={16} color={colors.white} />
                    </TouchableOpacity>
                  </View>
                )}
              />
            ) : (
              <Text style={styles.semAssentosTexto}>
                Nenhum assento selecionado
              </Text>
            )}
          </View>
          
          <View style={styles.precosContainer}>
            <View style={styles.precoItem}>
              <Text style={styles.precoLabel}>Preço por assento:</Text>
              <Text style={styles.precoValor}>
                kz {sessao.preco_base.toFixed(2).replace('.', ',')}
              </Text>
            </View>
            
            {assentosSelecionados.some(codigo => {
              const assento = assentosDisponiveis.find(a => a.id === codigo);
              return assento && assento.tipo === 'premium';
            }) && (
              <View style={styles.precoItem}>
                <Text style={styles.precoLabel}>Premium (adicional):</Text>
                <Text style={styles.precoValor}>
                  kz 5,00 por assento
                </Text>
              </View>
            )}
            
            <View style={styles.precoItemTotal}>
              <Text style={styles.precoLabelTotal}>Total:</Text>
              <Text style={styles.precoValorTotal}>
                kz {precoTotal.toFixed(2).replace('.', ',')}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
      
      {/* Botões de ação */}
      <View style={styles.botoesContainer}>
        <TouchableOpacity
          style={styles.botaoContinuar}
          onPress={continuarCompra}
          disabled={assentosSelecionados.length === 0}
        >
          <Text style={styles.botaoContinuarTexto}>
            Continuar
          </Text>
          <Icon name="arrow-right" size={20} color={colors.white} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default SelecionarAssentos;