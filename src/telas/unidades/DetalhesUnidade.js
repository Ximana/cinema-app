// src/telas/unidades/DetalhesUnidade.js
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
  Linking,
  Platform,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// Componentes 
import Header from '../../componentes/common/Header';
import Loading from '../../componentes/common/Loading';

// Hooks personalizados
import { useUnidades } from '../../hooks/useUnidades';

// Constantes
import { colors } from '../../constantes/colors';

// Estilos
import { styles } from './stylesDetalhesUnidades';


const DetalhesUnidade = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { id } = route.params;
  const { buscarUnidadePorId, buscarSessoesPorUnidade, carregarUnidades, carregando } = useUnidades();
  
  const [unidade, setUnidade] = useState(null);
  const [imagemAtual, setImagemAtual] = useState(0);
  const [dataSelecao, setDataSelecao] = useState(new Date());
  const [sessoes, setSessoes] = useState([]);
  const [carregandoSessoes, setCarregandoSessoes] = useState(false);
  const [filmesFiltrados, setFilmesFiltrados] = useState([]);
  
  useEffect(() => {
    const carregarDados = async () => {
      await carregarUnidades();
      const unidadeEncontrada = buscarUnidadePorId(id);
      setUnidade(unidadeEncontrada);
      
      if (unidadeEncontrada) {
        carregarSessoesDoDia(unidadeEncontrada.id, dataSelecao);
      }
    };
    
    carregarDados();
  }, [id]);
  
  const carregarSessoesDoDia = async (unidadeId, data) => {
    setCarregandoSessoes(true);
    const sessoesUnidade = await buscarSessoesPorUnidade(unidadeId, data);
    setSessoes(sessoesUnidade);
    
    // Agrupar filmes únicos das sessões
    const filmesUnicos = [];
    const idsFilmesAdicionados = new Set();
    
    sessoesUnidade.forEach(sessao => {
      if (!idsFilmesAdicionados.has(sessao.filme_id)) {
        filmesUnicos.push({
          ...sessao.filme,
          sessoes: sessoesUnidade.filter(s => s.filme_id === sessao.filme_id)
        });
        idsFilmesAdicionados.add(sessao.filme_id);
      }
    });
    
    setFilmesFiltrados(filmesUnicos);
    setCarregandoSessoes(false);
  };
  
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
  
  const navegarParaDetalhesFilme = (filmeId) => {
    navigation.navigate('DetalhesFilme', { id: filmeId });
  };
  
  const abrirLocalizacaoNoMapa = () => {
    if (!unidade || !unidade.coordenadas) return;
    
    const { latitude, longitude } = unidade.coordenadas;
    const label = unidade.nome;
    const url = Platform.select({
      ios: `maps:0,0?q=${label}@${latitude},${longitude}`,
      android: `geo:0,0?q=${latitude},${longitude}(${label})`
    });
    
    Linking.openURL(url);
  };
  
  const ligarParaUnidade = () => {
    if (!unidade || !unidade.telefone) return;
    
    const telefone = unidade.telefone.replace(/\D/g, ''); // Remove caracteres não numéricos
    Linking.openURL(`tel:${telefone}`);
  };
  
  if (carregando || !unidade) {
    return <Loading message="Carregando informações da unidade..." />;
  }
  
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor={colors.primaryDark} barStyle="light-content" />
      <Header title={unidade.nome} showBackButton />
      
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Imagens da Unidade (carrossel) */}
        <View style={styles.bannerContainer}>
          <Image
            source={unidade.imagens[imagemAtual]}
            style={styles.bannerImage}
            resizeMode="cover"
          />
          
          {unidade.imagens.length > 1 && (
            <View style={styles.carouselControls}>
              {unidade.imagens.map((_, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.carouselDot,
                    imagemAtual === index && styles.carouselDotActive
                  ]}
                  onPress={() => setImagemAtual(index)}
                />
              ))}
            </View>
          )}
        </View>
        
        <View style={styles.infoContainer}>
          {/* Título e Localização */}
          <View style={styles.headerContainer}>
            <View style={styles.tituloContainer}>
              <Text style={styles.titulo}>{unidade.nome}</Text>
              <View style={styles.localizacaoContainer}>
                <Icon name="map-marker" size={16} color={colors.primary} />
                <Text style={styles.localizacaoText}>{unidade.localizacao}</Text>
              </View>
            </View>
          </View>
          
          {/* Ações Rápidas */}
          <View style={styles.quickActions}>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={ligarParaUnidade}
            >
              <View style={styles.actionIconContainer}>
                <Icon name="phone" size={24} color={colors.primary} />
              </View>
              <Text style={styles.actionText}>Ligar</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={abrirLocalizacaoNoMapa}
            >
              <View style={styles.actionIconContainer}>
                <Icon name="map-marker" size={24} color={colors.primary} />
              </View>
              <Text style={styles.actionText}>Mapa</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => {}}
            >
              <View style={styles.actionIconContainer}>
                <Icon name="share-variant" size={24} color={colors.primary} />
              </View>
              <Text style={styles.actionText}>Compartilhar</Text>
            </TouchableOpacity>
          </View>
          
          {/* Endereço e Contato */}
          <View style={styles.secaoContainer}>
            <Text style={styles.secaoTitulo}>Endereço</Text>
            <Text style={styles.secaoConteudo}>{unidade.endereco}</Text>
            <Text style={styles.secaoConteudo}>
              {unidade.municipio}, {unidade.provincia}
            </Text>
            
            <View style={styles.infoLine}>
              <Icon name="phone" size={16} color={colors.textSecondary} />
              <Text style={styles.infoText}>{unidade.telefone}</Text>
            </View>
          </View>
          
          {/* Horário de Funcionamento */}
          <View style={styles.secaoContainer}>
            <Text style={styles.secaoTitulo}>Horário de Funcionamento</Text>
            <Text style={styles.secaoConteudo}>{unidade.horario_funcionamento}</Text>
          </View>
          
          {/* Recursos e Comodidades */}
          <View style={styles.secaoContainer}>
            <Text style={styles.secaoTitulo}>Recursos e Comodidades</Text>
            <View style={styles.recursosContainer}>
              {unidade.recursos.map((recurso, index) => (
                <View style={styles.recursoItem} key={index}>
                  <Icon 
                    name={
                      recurso === 'Estacionamento' ? 'car' :
                      recurso === 'Acessibilidade' ? 'wheelchair-accessibility' :
                      recurso === 'Bomboniere' ? 'food-popcorn' :
                      recurso === 'Lounge VIP' ? 'sofa' :
                      recurso === 'IMAX' ? 'movie-roll' :
                      recurso === 'Sala 4D' ? '3d-rotation' : 
                      recurso === 'Cafeteria' ? 'coffee' : 'check-circle'
                    } 
                    size={20} 
                    color={colors.primary} 
                  />
                  <Text style={styles.recursoText}>{recurso}</Text>
                </View>
              ))}
            </View>
          </View>
          
          {/* Salas */}
          <View style={styles.secaoContainer}>
            <Text style={styles.secaoTitulo}>Salas disponíveis</Text>
            <View style={styles.salasContainer}>
              {unidade.salas.map((sala) => (
                <View style={styles.salaItem} key={sala.id}>
                  <Text style={styles.salaNome}>{sala.nome}</Text>
                  <Text style={styles.salaCapacidade}>{sala.capacidade} lugares</Text>
                </View>
              ))}
            </View>
          </View>
          
          {/* Filmes em Cartaz */}
          <View style={styles.secaoContainer}>
            <Text style={styles.secaoTitulo}>Filmes em Cartaz</Text>
            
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
                  onPress={() => {
                    setDataSelecao(data);
                    carregarSessoesDoDia(unidade.id, data);
                  }}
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
            
            {/* Lista de Filmes com Sessões */}
            {carregandoSessoes ? (
              <Loading message="Carregando sessões..." />
            ) : filmesFiltrados.length > 0 ? (
              filmesFiltrados.map((filme) => (
                <View key={filme.id} style={styles.filmeCard}>
                  <TouchableOpacity 
                    style={styles.filmeHeader}
                    onPress={() => navegarParaDetalhesFilme(filme.id)}
                  >
                    <Image 
                      source={filme.poster} 
                      style={styles.filmePoster} 
                      resizeMode="cover"
                    />
                    
                    <View style={styles.filmeInfo}>
                      <Text style={styles.filmeTitulo}>{filme.titulo}</Text>
                      
                      <View style={styles.filmeMetaInfo}>
                        <View style={styles.filmeClassificacao}>
                          <Text style={styles.filmeClassificacaoText}>
                            {filme.classificacao}
                          </Text>
                        </View>
                        
                        <View style={styles.filmeDuracao}>
                          <Icon name="clock-outline" size={14} color={colors.textSecondary} />
                          <Text style={styles.filmeDuracaoText}>
                            {filme.duracao_minutos} min
                          </Text>
                        </View>
                      </View>
                    </View>
                    
                    <Icon name="chevron-right" size={24} color={colors.primary} />
                  </TouchableOpacity>
                  
                  <View style={styles.filmeSessoes}>
                    <Text style={styles.sessoesLabel}>Sessões:</Text>
                    <ScrollView 
                      horizontal 
                      showsHorizontalScrollIndicator={false}
                      style={styles.sessoesList}
                    >
                      {filme.sessoes.map((sessao) => (
                        <TouchableOpacity 
                          key={sessao.id}
                          style={styles.sessaoChip}
                          onPress={() => navigation.navigate('SelecionarAssentos', { 
                            filme_id: filme.id,
                            sessao_id: sessao.id,
                          })}
                        >
                          <Text style={styles.sessaoHorario}>{sessao.horario}</Text>
                          <View style={styles.sessaoTags}>
                            <Text style={styles.sessaoTag}>{sessao.tipo}</Text>
                            <Text style={styles.sessaoTag}>{sessao.idioma}</Text>
                          </View>
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                  </View>
                </View>
              ))
            ) : (
              <View style={styles.semFilmes}>
                <Icon name="calendar-remove" size={48} color={colors.gray} />
                <Text style={styles.semFilmesText}>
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

export default DetalhesUnidade;