// src/telas/ingressos/DetalhesIngresso.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Share,
  Alert,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import QRCode from 'react-native-qrcode-svg';

// Componentes
import Header from '../../componentes/common/Header';
import Loading from '../../componentes/common/Loading';

// Hooks personalizados
import { useIngressos } from '../../hooks/useIngressos';

// Utilidades
import { formatDate, isPastDate, formatRelativeDate } from '../../utils/dateUtils';

// Constantes
import { colors } from '../../constantes/colors';

// Estilos
import { styles } from './stylesDetalhesIngresso';


const DetalhesIngresso = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { id } = route.params;
  const { buscarIngressoPorId, carregando } = useIngressos();

  const [ingresso, setIngresso] = useState(null);
  const [expirado, setExpirado] = useState(false);
  
  // Dados simulados para desenvolvimento
  const dadosSimulados = {
    id: id,
    numero: 'ING' + Math.floor(1000000 + Math.random() * 9000000),
    status: 'ativo', // ativo, usado, cancelado
    
    filme: {
      id: 1,
      titulo: 'Aventuras Extraordinárias',
      poster: require('../../assets/imagens/filmes/filme1.jpg'),
      classificacao: '12 anos',
      duracao_minutos: 120,
    },
    
    sessao: {
      id: 3,
      data: new Date(2025, 5, 15, 19, 30), // 15 de junho de 2025, 19:30
      sala: 'Sala VIP 3',
      tipo: '3D',
      idioma: 'Dublado',
    },
    
    unidade: {
      id: 1,
      nome: 'CinemaXM Shopping',
      endereco: 'Av. Principal, 1000',
      localizacao: 'Shopping Center Plaza',
      telefone: '(11) 3333-4444',
    },
    
    reserva: {
      id: 2,
      usuario_id: 10,
      sessao_id: 3,
      data_hora_reserva: new Date(2025, 5, 10, 14, 25), // 10 de junho de 2025, 14:25
      valor: 85.80,
      status: 'Confirmada',
      assentos: ['F5', 'F6', 'F7'],
    },
    
    pagamento: {
      id: 2,
      metodo_pagamento_id: 1,
      valor: 85.80,
      status: 'Aprovado',
      codigo_transacao: 'PAG' + Math.floor(100000 + Math.random() * 900000),
      data_confirmacao: new Date(2025, 5, 10, 14, 27), // 10 de junho de 2025, 14:27
    },
    
    metodo_pagamento: {
      tipo: 'Transferência IBAN',
      bandeira: 'MasterCard',
      ultimos_digitos: '1234',
    }
  };
  
  useEffect(() => {
    const carregarIngresso = async () => {
      // Em um cenário real, você buscaria os dados do ingresso da API
      // const ingressoEncontrado = buscarIngressoPorId(id);
      
      // Simulando um tempo de carregamento
      setTimeout(() => {
        setIngresso(dadosSimulados);
        
        // Verificar se o ingresso expirou
        setExpirado(isPastDate(dadosSimulados.sessao.data) || dadosSimulados.status === 'usado');
      }, 1000);
    };
    
    carregarIngresso();
  }, [id]);

  if (carregando || !ingresso) {
    return <Loading message="Carregando detalhes do ingresso..." />;
  }

  // Gerar dados para o QRCode
  const qrData = JSON.stringify({
    numero: ingresso.numero,
    id: ingresso.id,
    filme_id: ingresso.filme.id,
    sessao_data: ingresso.sessao.data,
    assentos: ingresso.reserva.assentos,
    unidade: ingresso.unidade.nome,
    timestamp: new Date().getTime(),
  });

  // Compartilhar detalhes do ingresso
  const compartilharIngresso = async () => {
    try {
      const mensagem = `🎬 Meu ingresso para ${ingresso.filme.titulo}\n\nData: ${formatDate(ingresso.sessao.data)}\nLocal: ${ingresso.unidade.nome}, ${ingresso.sessao.sala}\nAssentos: ${ingresso.reserva.assentos.join(', ')}\nCódigo: ${ingresso.numero}`;
      
      await Share.share({
        message: mensagem,
        title: 'Meu ingresso para o cinema',
      });
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível compartilhar seu ingresso.');
    }
  };

  // Adicionar ao calendário (simulação)
  const adicionarAoCalendario = () => {
    if (expirado) {
      Alert.alert('Indisponível', 'Não é possível adicionar ao calendário um evento que já passou.');
      return;
    }
    
    Alert.alert(
      'Adicionar ao Calendário',
      'Evento adicionado ao calendário com sucesso!',
      [{ text: 'OK' }]
    );
  };

  // Solicitar reembolso (simulação)
  const solicitarReembolso = () => {
    if (expirado) {
      Alert.alert('Indisponível', 'Não é possível solicitar reembolso para ingressos de sessões que já passaram.');
      return;
    }
    
    Alert.alert(
      'Solicitar Reembolso',
      'Tem certeza que deseja solicitar o reembolso deste ingresso?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Sim, solicitar', 
          style: 'destructive',
          onPress: () => {
            Alert.alert(
              'Solicitação Enviada',
              'Sua solicitação de reembolso foi enviada e será analisada em até 48 horas.'
            );
          }
        }
      ]
    );
  };

  // Determinar a cor do status
  let statusColor = colors.primary;
  let statusText = 'Ativo';
  
  if (ingresso.status === 'usado' || expirado) {
    statusColor = colors.gray;
    statusText = 'Usado';
  } else if (ingresso.status === 'cancelado') {
    statusColor = colors.danger;
    statusText = 'Cancelado';
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor={colors.primaryDark} barStyle="light-content" />
      <Header title="Detalhes do Ingresso" showBackButton />
      
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Cabeçalho com Status */}
        <View style={styles.headerContainer}>
          <View style={styles.statusContainer}>
            <View style={[styles.statusDot, { backgroundColor: statusColor }]} />
            <Text style={[styles.statusText, { color: statusColor }]}>
              {statusText}
            </Text>
          </View>
          <Text style={styles.codigoIngresso}>{ingresso.numero}</Text>
        </View>
        
        {/* Informações do Filme */}
        <View style={styles.filmeContainer}>
          <Image
            source={ingresso.filme.poster}
            style={styles.poster}
            resizeMode="cover"
          />
          
          <View style={styles.filmeDados}>
            <Text style={styles.tituloFilme}>{ingresso.filme.titulo}</Text>
            
            <View style={styles.dadoSessao}>
              <Icon name="calendar" size={16} color={colors.primary} />
              <Text style={styles.dadoTexto}>
                {formatRelativeDate(ingresso.sessao.data)} - {formatDate(ingresso.sessao.data, { hour: '2-digit', minute: '2-digit' })}
              </Text>
            </View>
            
            <View style={styles.dadoSessao}>
              <Icon name="movie-outline" size={16} color={colors.primary} />
              <Text style={styles.dadoTexto}>
                {ingresso.sessao.sala} - {ingresso.sessao.tipo} {ingresso.sessao.idioma}
              </Text>
            </View>
            
            <View style={styles.dadoSessao}>
              <Icon name="map-marker" size={16} color={colors.primary} />
              <Text style={styles.dadoTexto}>
                {ingresso.unidade.nome}
              </Text>
            </View>
          </View>
        </View>
        
        {/* QR Code */}
        {!expirado && ingresso.status === 'ativo' ? (
          <View style={styles.qrContainer}>
            <Text style={styles.qrTitulo}>Apresente na entrada</Text>
            <View style={styles.qrCodeContainer}>
              <QRCode
                value={qrData}
                size={200}
                color={colors.textPrimary}
                backgroundColor={colors.white}
              />
            </View>
            <Text style={styles.qrSubtitulo}>
              Apresente este QR Code para validar sua entrada
            </Text>
          </View>
        ) : (
          <View style={styles.ingressoExpiradoContainer}>
            <Icon name="ticket-confirmation" size={70} color={colors.gray} />
            <Text style={styles.ingressoExpiradoTexto}>
              {ingresso.status === 'cancelado'
                ? 'Este ingresso foi cancelado'
                : 'Este ingresso já foi utilizado ou expirou'}
            </Text>
          </View>
        )}
        
        {/* Detalhes da Reserva */}
        <View style={styles.secaoContainer}>
          <Text style={styles.secaoTitulo}>Detalhes da Reserva</Text>
          
          <View style={styles.infoGrupo}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Assentos</Text>
              <Text style={styles.infoValor}>{ingresso.reserva.assentos.join(', ')}</Text>
            </View>
            
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Data da Compra</Text>
              <Text style={styles.infoValor}>
                {formatDate(ingresso.reserva.data_hora_reserva, { 
                  day: '2-digit', 
                  month: '2-digit', 
                  year: 'numeric', 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </Text>
            </View>
            
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Valor Total</Text>
              <Text style={styles.infoValor}>kz {ingresso.reserva.valor.toFixed(2).replace('.', ',')}</Text>
            </View>
            
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Status da Reserva</Text>
              <Text style={[styles.infoValor, { color: statusColor }]}>
                {ingresso.reserva.status}
              </Text>
            </View>
            
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Código do Ingresso</Text>
              <Text style={styles.infoValor}>{ingresso.numero}</Text>
            </View>
          </View>
        </View>
        
        {/* Detalhes do Pagamento */}
        <View style={styles.secaoContainer}>
          <Text style={styles.secaoTitulo}>Detalhes do Pagamento</Text>
          
          <View style={styles.infoGrupo}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Forma de Pagamento</Text>
              <Text style={styles.infoValor}>
                {ingresso.metodo_pagamento.tipo}
              </Text>
            </View>
            
            {ingresso.metodo_pagamento.tipo.includes('Cartão') && (
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Cartão</Text>
                <Text style={styles.infoValor}>
                  {ingresso.metodo_pagamento.bandeira} •••• {ingresso.metodo_pagamento.ultimos_digitos}
                </Text>
              </View>
            )}
            
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Status</Text>
              <Text style={[styles.infoValor, { color: colors.success }]}>
                {ingresso.pagamento.status}
              </Text>
            </View>
            
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Data da Confirmação</Text>
              <Text style={styles.infoValor}>
                {formatDate(ingresso.pagamento.data_confirmacao, { 
                  day: '2-digit', 
                  month: '2-digit', 
                  year: 'numeric', 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </Text>
            </View>
            
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Cód. Transação</Text>
              <Text style={styles.infoValor}>{ingresso.pagamento.codigo_transacao}</Text>
            </View>
          </View>
        </View>
        
        {/* Informações Adicionais */}
        <View style={styles.secaoContainer}>
          <Text style={styles.secaoTitulo}>Informações Adicionais</Text>
          
          <View style={styles.infoAdicionais}>
            <View style={styles.infoCard}>
              <Icon name="clock-time-four-outline" size={24} color={colors.primary} />
              <Text style={styles.infoCardTitulo}>Chegue Cedo</Text>
              <Text style={styles.infoCardTexto}>
                Recomendamos chegar com 30 minutos de antecedência
              </Text>
            </View>
            
            <View style={styles.infoCard}>
              <Icon name="food-popcorn" size={24} color={colors.primary} />
              <Text style={styles.infoCardTitulo}>Bomboniere</Text>
              <Text style={styles.infoCardTexto}>
                Garanta seu combo com desconto comprando antecipadamente
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
      
      {/* Botões de Ação */}
      <View style={styles.botoesContainer}>
        <TouchableOpacity 
          style={styles.botaoAdicionar}
          onPress={adicionarAoCalendario}
          disabled={expirado}
        >
          <Icon 
            name="calendar-plus" 
            size={22} 
            color={expirado ? colors.gray : colors.primary} 
          />
          <Text style={[
            styles.botaoTexto, 
            { color: expirado ? colors.gray : colors.primary }
          ]}>
            Adicionar ao Calendário
          </Text>
        </TouchableOpacity>
        
        <View style={styles.botoesPrincipais}>
          <TouchableOpacity 
            style={[
              styles.botaoAcao, 
              styles.botaoCompartilhar
            ]}
            onPress={compartilharIngresso}
          >
            <Icon name="share-variant" size={20} color={colors.primary} />
          </TouchableOpacity>
          
          {!expirado && ingresso.status === 'ativo' && (
            <TouchableOpacity 
              style={[
                styles.botaoAcao, 
                styles.botaoCancelar
              ]}
              onPress={solicitarReembolso}
            >
              <Text style={styles.botaoCancelarTexto}>Solicitar Reembolso</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

export default DetalhesIngresso;