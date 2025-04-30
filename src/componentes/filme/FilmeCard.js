// src/componentes/filme/FilmeCard.js
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// Constantes
import { colors } from '../../constantes/colors';

const FilmeCard = ({ filme, onPress, showRating = true }) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Image
        source={filme.poster}
        style={styles.poster}
        resizeMode="cover"
      />
      
      <View style={styles.infoContainer}>
        <Text style={styles.titulo} numberOfLines={2}>
          {filme.titulo}
        </Text>
        
        <View style={styles.detalhesContainer}>
          {showRating && (
            <View style={styles.ratingContainer}>
              <Icon name="star" size={16} color={colors.warning} />
              <Text style={styles.rating}>4.8</Text>
            </View>
          )}
          
          <View style={styles.classificacaoContainer}>
            <Text style={styles.classificacao}>
              {filme.classificacao}
            </Text>
          </View>
        </View>
        
        <View style={styles.rodapeContainer}>
          <Text style={styles.duracao}>
            {filme.duracao_minutos} min
          </Text>
          <Text style={styles.genero}>
            {filme.genero}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 150,
    borderRadius: 8,
    backgroundColor: colors.white,
    marginRight: 12,
    marginBottom: 8,
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  poster: {
    width: '100%',
    height: 200,
    backgroundColor: colors.lightGray,
  },
  infoContainer: {
    padding: 10,
  },
  titulo: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: 6,
    height: 40,
  },
  detalhesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    marginLeft: 4,
    fontSize: 12,
    color: colors.textSecondary,
  },
  classificacaoContainer: {
    backgroundColor: colors.secondaryLight,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  classificacao: {
    fontSize: 10,
    color: colors.white,
    fontWeight: 'bold',
  },
  rodapeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  duracao: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  genero: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: '500',
  },
});

export default FilmeCard;