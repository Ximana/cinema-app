// src/telas/filmes/ListaFimes.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Image,
  ScrollView,
  ActivityIndicator,
} from 'react-native';

// Importe as imagens locais, Depois essa parte vai sair para pegar as imagens da api
import filme1 from '../../assets/imagens/filmes/filme1.jpg';
import filme2 from '../../assets/imagens/filmes/filme2.jpg';
import filme3 from '../../assets/imagens/filmes/filme3.jpg';
import filme4 from '../../assets/imagens/filmes/filme4.jpg';
import destaque1 from '../../assets/imagens/destaques/destaque1.jpg';


import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';

// Componentes
import FilmeCard from '../../componentes/filme/FilmeCard';
import Header from '../../componentes/common/Header';
import Loading from '../../componentes/common/Loading';

// Hooks personalizados
import { useFilmes } from '../../hooks/useFilmes';

// Constantes
import { colors } from '../../constantes/colors';

const CATEGORIAS = [
  { id: 'emcartaz', nome: 'Em Cartaz' },
  { id: 'breve', nome: 'Em Breve' },
  { id: 'destaques', nome: 'Destaques' },
  { id: 'populares', nome: 'Populares' },
];

const ListaFilmes = () => {
  const navigation = useNavigation();
  const { filmes, carregando, erro, carregarFilmes } = useFilmes();
  const [categoriaAtiva, setCategoriaAtiva] = useState('emcartaz');
  const [filmeDestaque, setFilmeDestaque] = useState(null);

  useEffect(() => {
    carregarFilmes();
    // Simulação de filme destaque (na implementação real seria baseado em algum critério)
    if (filmes && filmes.length > 0) {
      setFilmeDestaque(filmes[0]);
    }
  }, []);

  if (carregando && !filmes) {
    return <Loading />;
  }

  // Filmes simulados para o exemplo
  const filmesSimulados = [
    {
      id: 1,
      titulo: 'Aventuras Extraordinárias',
      poster: filme1,
      classificacao: '12 anos',
      duracao_minutos: 120,
      genero: 'Aventura',
    },
    {
      id: 2,
      titulo: 'O Mistério da Montanha',
      poster: filme2,
      classificacao: 'Livre',
      duracao_minutos: 105,
      genero: 'Mistério',
    },
    {
      id: 3,
      titulo: 'Herói Desconhecido',
      poster: filme3,
      classificacao: '14 anos',
      duracao_minutos: 135,
      genero: 'Ação',
    },
    {
      id: 4,
      titulo: 'Amor nas Estrelas',
      poster: filme4,
      classificacao: '12 anos',
      duracao_minutos: 110,
      genero: 'Romance',
    },
  ];

  const destaqueSimulado = {
    id: 0,
    titulo: 'Os Vingadores: Ultimato',
    poster: destaque1,
    classificacao: '12 anos',
    duracao_minutos: 182,
    genero: 'Ação',
    sinopse: 'Após os eventos devastadores, o universo está em ruínas. Com a ajuda dos aliados restantes, os Vingadores se reúnem mais uma vez para reverter as ações de Thanos e restaurar o equilíbrio.',
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor={colors.primaryDark} barStyle="light-content" />
      
      <Header
        title="CinemaXM"
        rightComponent={
          <TouchableOpacity 
            style={styles.searchButton}
            onPress={() => navigation.navigate('BuscarFilmes')}
          >
            <Icon name="magnify" size={24} color={colors.white} />
          </TouchableOpacity>
        }
      />

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Seção de Destaque */}
        <View style={styles.destaqueContainer}>
          <Image
            source={destaqueSimulado.poster}
            style={styles.destaqueImagem}
          />
          <View style={styles.destaqueOverlay}>
            <Text style={styles.destaqueTitulo}>{destaqueSimulado.titulo}</Text>
            <View style={styles.destaqueInfo}>
              <Text style={styles.destaqueGenero}>{destaqueSimulado.genero}</Text>
              <Text style={styles.destaqueDuracao}>{destaqueSimulado.duracao_minutos} min</Text>
              <View style={styles.destaqueClassificacao}>
                <Text style={styles.destaqueClassificacaoTexto}>
                  {destaqueSimulado.classificacao}
                </Text>
              </View>
            </View>
            <TouchableOpacity 
              style={styles.destaqueButton}
              onPress={() => navigation.navigate('DetalhesFilme', { id: destaqueSimulado.id })}
            >
              <Text style={styles.destaqueButtonText}>Comprar</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Categorias */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.categoriasContainer}
          contentContainerStyle={styles.categoriasContent}
        >
          {CATEGORIAS.map((categoria) => (
            <TouchableOpacity
              key={categoria.id}
              style={[
                styles.categoriaItem,
                categoriaAtiva === categoria.id && styles.categoriaItemAtiva,
              ]}
              onPress={() => setCategoriaAtiva(categoria.id)}
            >
              <Text
                style={[
                  styles.categoriaTexto,
                  categoriaAtiva === categoria.id && styles.categoriaTextoAtiva,
                ]}
              >
                {categoria.nome}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Lista de Filmes */}
        <Text style={styles.sectionTitle}>
          {CATEGORIAS.find(cat => cat.id === categoriaAtiva)?.nome || 'Filmes'}
        </Text>
        
        <FlatList
          data={filmesSimulados}
          keyExtractor={(item) => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filmesLista}
          contentContainerStyle={styles.filmesListaContent}
          renderItem={({ item }) => (
            <FilmeCard
              filme={item}
              onPress={() => navigation.navigate('DetalhesFilme', { id: item.id })}
            />
          )}
        />

        {/* Unidades de Cinema */}
        <Text style={styles.sectionTitle}>Unidades Próximas</Text>
        <View style={styles.unidadesContainer}>
          <TouchableOpacity 
            style={styles.unidadeCard}
            onPress={() => navigation.navigate('DetalhesUnidade', { id: 1 })}
          >
            <Icon name="theater" size={32} color={colors.primary} />
            <Text style={styles.unidadeNome}>CinemaXM Shopping</Text>
            <Text style={styles.unidadeDistancia}>2,5 km</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.unidadeCard}
            onPress={() => navigation.navigate('DetalhesUnidade', { id: 2 })}
          >
            <Icon name="theater" size={32} color={colors.primary} />
            <Text style={styles.unidadeNome}>CinemaXM Centro</Text>
            <Text style={styles.unidadeDistancia}>4,8 km</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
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
  },
  searchButton: {
    padding: 8,
  },
  destaqueContainer: {
    height: 220,
    position: 'relative',
  },
  destaqueImagem: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  destaqueOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    padding: 16,
  },
  destaqueTitulo: {
    color: colors.white,
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  destaqueInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  destaqueGenero: {
    color: colors.white,
    marginRight: 10,
  },
  destaqueDuracao: {
    color: colors.white,
    marginRight: 10,
  },
  destaqueClassificacao: {
    backgroundColor: colors.warning,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  destaqueClassificacaoTexto: {
    color: colors.textDark,
    fontWeight: 'bold',
    fontSize: 12,
  },
  destaqueButton: {
    backgroundColor: colors.primary,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  destaqueButtonText: {
    color: colors.white,
    fontWeight: 'bold',
  },
  categoriasContainer: {
    marginTop: 16,
  },
  categoriasContent: {
    paddingHorizontal: 16,
  },
  categoriaItem: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    backgroundColor: colors.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.lightGray,
  },
  categoriaItemAtiva: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  categoriaTexto: {
    color: colors.textPrimary,
    fontWeight: '500',
  },
  categoriaTextoAtiva: {
    color: colors.white,
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginHorizontal: 16,
    marginTop: 24,
    marginBottom: 12,
    color: colors.textPrimary,
  },
  filmesLista: {
    paddingLeft: 16,
  },
  filmesListaContent: {
    paddingRight: 16,
  },
  unidadesContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  unidadeCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 8,
    padding: 16,
    marginRight: 8,
    alignItems: 'center',
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  unidadeNome: {
    fontWeight: 'bold',
    marginTop: 8,
    textAlign: 'center',
  },
  unidadeDistancia: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 4,
  },
});

export default ListaFilmes;