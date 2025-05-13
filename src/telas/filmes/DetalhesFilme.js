// src/telas/filmes/DetalhesFilme.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  FlatList,
  ActivityIndicator,
  Share,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// Componentes 
import Header from '../../componentes/common/Header';
import Loading from '../../componentes/common/Loading';

// Hooks personalizados
import { useFilmes } from '../../hooks/useFilmes';

// Utilidades
import { formatDate, formatRelativeDate } from '../../utils/dateUtils';

// Constantes
import { colors } from '../../constantes/colors';

// Estilos
import { styles } from './stylesDetalhesFilme';

const DetalhesFilme = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { id } = route.params;
  const { buscarFilmePorId, carregando } = useFilmes();
  
  const [filme, setFilme] = useState(null);
  const [sessoesDisponiveis, setSessoesDisponiveis] = useState([]);
  const [dataSelecao, setDataSelecao] = useState(new Date());
  const [expandirSinopse, setExpandirSinopse] = useState(false);
  
  // Simulação de dados para desenvolvimento
  const elencoSimulado = [
    { id: 1, nome: 'Ator Principal', personagem: 'Herói' },
    { id: 2, nome: 'Atriz Principal', personagem: 'Heroína' },
    { id: 3, nome: 'Ator Coadjuvante', personagem: 'Aliado' },
    { id: 4, nome: 'Atriz Coadjuvante', personagem: 'Aliada' },
  ];
  
  const agora = new Date(); // Varuavel criada apenas para pegar a data atual. depois vou descartar
  const sessoesSimuladas = [
    {
      id: 1,
      data: new Date(agora.getFullYear(), agora.getMonth(), agora.getDate(), 22, 30), // ano atual, mes atual e dia atual, 14:30
      sala_id: 1,
      sala: { 
        id: 1, 
        nome: 'Sala 1', 
        capacidade: 120,
        unidade: { id: 1, nome: 'CinemaXM Shopping' } 
      },
      preco_base: 32.90,
      tipo: '2D',
      idioma: 'Dublado',
      assentos_disponiveis: 45,
    },
    {
      id: 2,
      data: new Date(agora.getFullYear(), agora.getMonth(), agora.getDate(), 23, 0), // ano atual, mes atual e dia atual, 14:30
      sala_id: 2,
      sala: { 
        id: 2, 
        nome: 'Sala 2', 
        capacidade: 150,
        unidade: { id: 1, nome: 'CinemaXM Shopping' } 
      },
      preco_base: 32.90,
      tipo: '2D',
      idioma: 'Legendado',
      assentos_disponiveis: 60,
    },
    {
      id: 3,
      data: new Date(agora.getFullYear(), agora.getMonth(), agora.getDate() + 1, 12, 30), // ano atual, mes atual e dia atual, 14:30
      sala_id: 3,
      sala: { 
        id: 3, 
        nome: 'Sala 3', 
        capacidade: 180,
        unidade: { id: 1, nome: 'CinemaXM Shopping' } 
      },
      preco_base: 42.90,
      tipo: '3D',
      idioma: 'Dublado',
      assentos_disponiveis: 80,
    },
    {
      id: 4,
      data: new Date(agora.getFullYear(), agora.getMonth(), agora.getDate() + 2, 18, 30), // ano atual, mes atual, dia atual, hora 14:30
      sala_id: 4,
      sala: { 
        id: 4, 
        nome: 'Sala 4', 
        capacidade: 180,
        unidade: { id: 2, nome: 'CinemaXM Centro' } 
      },
      preco_base: 42.90,
      tipo: '3D',
      idioma: 'Legendado',
      assentos_disponiveis: 92,
    },
  ];
  
  useEffect(() => {
    // Em um cenário real, você buscaria os dados do filme e sessões da API
    const filmeEncontrado = buscarFilmePorId(id);
    
    // Dados simulados para o filme, combinando com a estrutura do modelo entidade-relacionamento
    const filmeSimulado = {
      id: id,
      titulo: 'Aventuras Extraordinárias',
      sinopse: 'Em um mundo onde a magia e a tecnologia coexistem, um jovem aventureiro descobre um artefato antigo que pode mudar o destino da humanidade. Agora, ele precisa embarcar em uma jornada perigosa para impedir que o objeto caia em mãos erradas, enquanto descobre segredos sobre seu próprio passado e destino. Uma aventura épica cheia de ação, mistério e descobertas que vai transformar para sempre o mundo como conhecemos.',
      duracao_minutos: 136,
      classificacao: '12 anos',
      diretor: 'Diretora Famosa',
      genero: 'Aventura, Fantasia',
      data_lancamento: new Date(2025, 3, 15), // 15 de abril de 2025
      site_oficial: 'www.aventurasextraordinarias.com',
      trailer_oficial_url: 'https://www.youtube.com/watch?v=q6Yi3Gb69vY',
      poster: require('../../assets/imagens/filmes/filme1.jpg'),
      avaliacao: 4.8, // Avaliação dos usuários (1-5)
      elenco: elencoSimulado,
    };
    
    setFilme(filmeSimulado);
    
    // Simulando carregamento de sessões disponíveis
    // Em um cenário real, estas seriam filtradas por data e filme_id
    setSessoesDisponiveis(sessoesSimuladas);
  }, [id]);
  
  if (carregando || !filme) {
    return <Loading message="Carregando detalhes do filme..." />;
  }
  
  // Função para gerar datas dos próximos 7 dias
  const gerarDatasDisponiveis = () => {
    const datas = [];
    const hoje = new Date();
    
    for (let i = 0; i < 7; i++) {
      const data = new Date();
      data.setDate(hoje.getDate() + i);
      datas.push(data);
    }
    
    return datas;
  };
  
  // Função para filtrar sessões pela data selecionada
  const filtrarSessoesPorData = (data) => {
    return sessoesDisponiveis.filter(sessao => {
      const sessaoData = new Date(sessao.data);
      return (
        sessaoData.getDate() === data.getDate() &&
        sessaoData.getMonth() === data.getMonth() &&
        sessaoData.getFullYear() === data.getFullYear()
      );
    });
  };
  
  // Função para compartilhar o filme
  const compartilharFilme = async () => {
    try {
      await Share.share({
        message: `Confira o filme ${filme.titulo} no CinemaXM! ${filme.sinopse.substring(0, 100)}...`,
        title: filme.titulo,
      });
    } catch (error) {
      console.error('Erro ao compartilhar:', error);
    }
  };
  
  // Função para selecionar uma sessão
  const selecionarSessao = (sessao) => {
    navigation.navigate('SelecionarAssentos', { 
      filme_id: filme.id,
      sessao_id: sessao.id,
    });
  };
  
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor={colors.primaryDark} barStyle="light-content" />
      <Header title={filme.titulo} showBackButton />
      
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Seção de Informações Principais */}
        <View style={styles.bannerContainer}>
          <Image
            source={filme.poster}
            style={styles.bannerImage}
            resizeMode="cover"
          />
          <View style={styles.bannerOverlay}>
            <View style={styles.ratingContainer}>
              <Icon name="star" size={18} color={colors.warning} />
              <Text style={styles.ratingText}>{filme.avaliacao}</Text>
            </View>
          </View>
        </View>
        
        <View style={styles.infoContainer}>
          <View style={styles.headerContainer}>
            <View style={styles.tituloContainer}>
              <Text style={styles.titulo}>{filme.titulo}</Text>
              <View style={styles.classificacaoContainer}>
                <Text style={styles.classificacaoText}>{filme.classificacao}</Text>
              </View>
            </View>
            
            <TouchableOpacity 
              style={styles.shareButton}
              onPress={compartilharFilme}
            >
              <Icon name="share-variant" size={24} color={colors.primary} />
            </TouchableOpacity>
          </View>
          
          <View style={styles.metaInfoContainer}>
            <View style={styles.metaInfo}>
              <Icon name="clock-outline" size={16} color={colors.textSecondary} />
              <Text style={styles.metaInfoText}>{filme.duracao_minutos} min</Text>
            </View>
            
            <View style={styles.metaInfo}>
              <Icon name="movie-open-outline" size={16} color={colors.textSecondary} />
              <Text style={styles.metaInfoText}>{filme.genero}</Text>
            </View>
            
            <View style={styles.metaInfo}>
              <Icon name="calendar-range" size={16} color={colors.textSecondary} />
              <Text style={styles.metaInfoText}>
                {new Date(filme.data_lancamento).toLocaleDateString('pt-BR')}
              </Text>
            </View>
          </View>
          
          {/* Sinopse */}
          <View style={styles.secaoContainer}>
            <Text style={styles.secaoTitulo}>Sinopse</Text>
            <Text 
              style={styles.sinopse}
              numberOfLines={expandirSinopse ? undefined : 3}
            >
              {filme.sinopse}
            </Text>
            <TouchableOpacity 
              style={styles.expandirButton}
              onPress={() => setExpandirSinopse(!expandirSinopse)}
            >
              <Text style={styles.expandirText}>
                {expandirSinopse ? 'Ler menos' : 'Ler mais'}
              </Text>
            </TouchableOpacity>
          </View>
          
          {/* Elenco */}
          <View style={styles.secaoContainer}>
            <Text style={styles.secaoTitulo}>Elenco</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {filme.elenco.map((ator) => (
                <View key={ator.id} style={styles.atorCard}>
                  <View style={styles.atorImageContainer}>
                    <Icon name="account" size={40} color={colors.lightGray} />
                  </View>
                  <Text style={styles.atorNome}>{ator.nome}</Text>
                  <Text style={styles.atorPersonagem}>{ator.personagem}</Text>
                </View>
              ))}
            </ScrollView>
          </View>
          
          {/* Direção */}
          <View style={styles.secaoContainer}>
            <Text style={styles.secaoTitulo}>Direção</Text>
            <Text style={styles.diretorText}>{filme.diretor}</Text>
          </View>
          
          {/* Trailer */}
          <View style={styles.secaoContainer}>
            <Text style={styles.secaoTitulo}>Trailer</Text>
            <TouchableOpacity style={styles.trailerContainer}>
              <View style={styles.trailerPlaceholder}>
                <Icon name="play-circle-outline" size={60} color={colors.white} />
              </View>
            </TouchableOpacity>
          </View>
          
          {/* Sessões Disponíveis */}
          <View style={styles.secaoContainer}>
            <Text style={styles.secaoTitulo}>Sessões Disponíveis</Text>
            
            {/* Seletor de Data */}
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              style={styles.dateSelector}
            >
              {gerarDatasDisponiveis().map((data, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.dateButton,
                    dataSelecao.getDate() === data.getDate() && styles.dateButtonActive,
                  ]}
                  onPress={() => setDataSelecao(data)}
                >
                  <Text 
                    style={[
                      styles.dateDayName,
                      dataSelecao.getDate() === data.getDate() && styles.dateTextActive,
                    ]}
                  >
                    {data.toLocaleDateString('pt-BR', { weekday: 'short' }).charAt(0).toUpperCase() + 
                     data.toLocaleDateString('pt-BR', { weekday: 'short' }).slice(1, 3)}
                  </Text>
                  <Text 
                    style={[
                      styles.dateDay,
                      dataSelecao.getDate() === data.getDate() && styles.dateTextActive,
                    ]}
                  >
                    {data.getDate()}
                  </Text>
                  <Text 
                    style={[
                      styles.dateMonth,
                      dataSelecao.getDate() === data.getDate() && styles.dateTextActive,
                    ]}
                  >
                    {data.toLocaleDateString('pt-BR', { month: 'short' }).charAt(0).toUpperCase() + 
                     data.toLocaleDateString('pt-BR', { month: 'short' }).slice(1, 3)}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            
            {/* Lista de Sessões */}
            {filtrarSessoesPorData(dataSelecao).length > 0 ? (
              filtrarSessoesPorData(dataSelecao).map((sessao) => (
                <TouchableOpacity
                  key={sessao.id}
                  style={styles.sessaoCard}
                  onPress={() => selecionarSessao(sessao)}
                >
                  <View style={styles.sessaoInfo}>
                    <View style={styles.sessaoHorario}>
                      <Icon name="clock-outline" size={20} color={colors.primary} />
                      <Text style={styles.sessaoHorarioText}>
                        {sessao.data.toLocaleTimeString('pt-BR', { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </Text>
                    </View>
                    
                    <View style={styles.sessaoDetalhes}>
                      <Text style={styles.sessaoLocal}>
                        {sessao.sala.unidade.nome} • {sessao.sala.nome}
                      </Text>
                      <View style={styles.sessaoTipoContainer}>
                        <View style={styles.tag}>
                          <Text style={styles.tagText}>{sessao.tipo}</Text>
                        </View>
                        <View style={[styles.tag, styles.tagSecondary]}>
                          <Text style={styles.tagText}>{sessao.idioma}</Text>
                        </View>
                      </View>
                    </View>
                  </View>
                  
                  <View style={styles.sessaoPreco}>
                    <Text style={styles.sessaoPrecoText}>
                      kz {sessao.preco_base.toFixed(2).replace('.', ',')}
                    </Text>
                    <Text style={styles.sessaoDisponibilidade}>
                      {sessao.assentos_disponiveis} lugares
                    </Text>
                  </View>
                </TouchableOpacity>
              ))
            ) : (
              <View style={styles.semSessoes}>
                <Icon name="calendar-remove" size={48} color={colors.gray} />
                <Text style={styles.semSessoesText}>
                  Não há sessões disponíveis para esta data
                </Text>
              </View>
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default DetalhesFilme;