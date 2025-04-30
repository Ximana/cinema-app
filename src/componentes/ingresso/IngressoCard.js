// src/componentes/ingresso/IngressoCard.js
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

// Utilitários
import { formatDate } from '../../utils/dateUtils';

const IngressoCard = ({ ingresso, onPress }) => {
  // Função mock para formatação de data já que não temos o módulo dateUtils
  const formatarData = (data) => {
    const opcoes = { 
      day: '2-digit',
      month: '2-digit', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    };
    return new Date(data).toLocaleDateString('pt-BR', opcoes);
  };

  // Verificar se a sessão já passou
  const sessaoPassada = new Date(ingresso.sessao.data) < new Date();
  
  // Determinar o statusColor
  let statusColor = colors.primary;
  let statusText = 'Ativo';
  
  if (ingresso.status === 'usado' || sessaoPassada) {
    statusColor = colors.gray;
    statusText = 'Usado';
  } else if (ingresso.status === 'cancelado') {
    statusColor = colors.danger;
    statusText = 'Cancelado';
  }

  return (
    <TouchableOpacity
      style={[
        styles.container,
        { borderLeftColor: statusColor }
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.header}>
        <View style={styles.statusContainer}>
          <View style={[styles.statusDot, { backgroundColor: statusColor }]} />
          <Text style={[styles.statusText, { color: statusColor }]}>
            {statusText}
          </Text>
        </View>
        <Text style={styles.codigo}>{ingresso.numero}</Text>
      </View>

      <View style={styles.content}>
        <Image
          source={ingresso.filme.poster}
          style={styles.poster}
          resizeMode="cover"
        />
        
        <View style={styles.infoContainer}>
          <Text style={styles.titulo} numberOfLines={2}>
            {ingresso.filme.titulo}
          </Text>
          
          <View style={styles.infoLine}>
            <Icon name="calendar" size={14} color={colors.primary} style={styles.infoIcon} />
            <Text style={styles.infoText}>
              {formatarData(ingresso.sessao.data)}
            </Text>
          </View>
          
          <View style={styles.infoLine}>
            <Icon name="seat" size={14} color={colors.primary} style={styles.infoIcon} />
            <Text style={styles.infoText}>
              {ingresso.reserva.assentos.join(', ')} - {ingresso.sessao.sala}
            </Text>
          </View>
          
          <View style={styles.infoLine}>
            <Icon name="movie" size={14} color={colors.primary} style={styles.infoIcon} />
            <Text style={styles.infoText}>
              {ingresso.unidade.nome}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.instructions}>
          {sessaoPassada ? 'Sessão encerrada' : 'Apresente este QR Code na entrada'}
        </Text>
        
        {!sessaoPassada && ingresso.status === 'ativo' && (
          <View style={styles.qrButton}>
            <Icon name="qrcode" size={18} color={colors.white} />
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    borderRadius: 8,
    marginBottom: 16,
    borderLeftWidth: 4,
    overflow: 'hidden',
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
  },
  codigo: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  content: {
    flexDirection: 'row',
    padding: 16,
  },
  poster: {
    width: 70,
    height: 100,
    borderRadius: 4,
    backgroundColor: colors.lightGray,
  },
  infoContainer: {
    flex: 1,
    marginLeft: 12,
  },
  titulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: 8,
  },
  infoLine: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  infoIcon: {
    marginRight: 6,
  },
  infoText: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.backgroundLight,
  },
  instructions: {
    fontSize: 12,
    color: colors.textSecondary,
    flex: 1,
  },
  qrButton: {
    backgroundColor: colors.primary,
    padding: 8,
    borderRadius: 4,
  },
});

export default IngressoCard;