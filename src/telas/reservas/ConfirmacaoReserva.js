// src/telas/reservas/ConfirmacaoReserva.js
import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
  SafeAreaView,
  StatusBar,
  Share,
  Animated,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import QRCode from 'react-native-qrcode-svg';

// Componentes
import Header from '../../componentes/common/Header';
import Loading from '../../componentes/common/Loading';

// Contexto
import { AuthContext } from '../../contexto/AuthContext';

// Utilidades
import { formatDate } from '../../utils/dateUtils';

// Constantes
import { colors } from '../../constantes/colors';

// Estilos
import { styles } from './stylesConfirmarReserva';

const ConfirmacaoReserva = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { 
    filme_id, 
    sessao_id, 
    assentos, 
    preco_total, 
    metodo_pagamento, 
    comprovante, 
    referencia, 
    numero_transferencia 
  } = route.params;
  
  const { usuario } = useContext(AuthContext);
  
  const [carregando, setCarregando] = useState(true);
  const [filme, setFilme] = useState(null);
  const [sessao, setSessao] = useState(null);
  const [sala, setSala] = useState(null);
  const [codigoReserva, setCodigoReserva] = useState("");
  const [reservaData, setReservaData] = useState(null);
  const [animacaoSucesso] = useState(new Animated.Value(0));
  
  // Gerar código de reserva aleatório
  const gerarCodigoReserva = () => {
    const caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let codigo = '';
    for (let i = 0; i < 8; i++) {
      codigo += caracteres.charAt(Math.floor(Math.random() * caracteres.length));
    }
    return codigo;
  };
  
  // Simular API para buscar detalhes do filme e sessão
  useEffect(() => {
    const carregarDados = async () => {
      try {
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
          };
          
          // Gerar código de reserva
          const codigo = gerarCodigoReserva();
          
          // Dados da reserva
          const dataReserva = {
            id: Math.floor(Math.random() * 10000),
            usuario_id: usuario.id,
            sessao_id: sessao_id,
            data_hora_reserva: new Date(),
            valor: preco_total,
            status: 'confirmado',
            codigo_reserva: codigo,
            metodo_pagamento: metodo_pagamento,
            assentos: assentos
          };
          
          setFilme(filmeSimulado);
          setSessao(sessaoSimulada);
          setSala(salaSimulada);
          setCodigoReserva(codigo);
          setReservaData(dataReserva);
          setCarregando(false);
          
          // Iniciar animação de sucesso
          Animated.sequence([
            Animated.timing(animacaoSucesso, {
              toValue: 1,
              duration: 500,
              useNativeDriver: true,
            }),
            Animated.timing(animacaoSucesso, {
              toValue: 0.8,
              duration: 200,
              useNativeDriver: true,
            }),
            Animated.timing(animacaoSucesso, {
              toValue: 1,
              duration: 200,
              useNativeDriver: true,
            }),
          ]).start();
          
        }, 1500);
      } catch (error) {
        console.error('Erro ao carregar dados:', error);
        Alert.alert('Erro', 'Houve um erro ao processar sua reserva. Tente novamente.');
        setCarregando(false);
      }
    };
    
    carregarDados();
  }, [filme_id, sessao_id, usuario.id, metodo_pagamento, assentos, preco_total]);
  
  // Função para compartilhar detalhes da reserva
  const compartilharReserva = async () => {
    try {
      const mensagem = `🎬 Meu ingresso para ${filme?.titulo} está confirmado!\n\nData: ${formatDate(sessao?.horario, { day: '2-digit', month: 'long', year: 'numeric' })}\nHorário: ${formatDate(sessao?.horario, { hour: '2-digit', minute: '2-digit' })}\nLocal: ${sala?.unidade?.nome}, ${sala?.nome}\nCódigo: ${codigoReserva}`;
      
      await Share.share({
        message: mensagem,
        title: 'Meu ingresso para o cinema',
      });
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível compartilhar sua reserva.');
    }
  };
  
  // Função para voltar para a tela inicial
  const voltarParaInicio = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Main' }],
    });
  };
  
  // Função para ver detalhes do ingresso
  const verDetalhesIngresso = () => {
    navigation.navigate('DetalhesIngresso', {
      reserva_id: reservaData.id,
      codigo_reserva: codigoReserva,
    });
  };
  
  if (carregando) {
    return <Loading message="Finalizando sua reserva..." />;
  }
  
  // Transformar o código da reserva em formato QR
  const qrData = JSON.stringify({
    codigo: codigoReserva,
    usuario_id: usuario.id,
    filme_id: filme_id,
    sessao_id: sessao_id,
    assentos: assentos,
    timestamp: new Date().getTime(),
  });
  
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor={colors.primaryDark} barStyle="light-content" />
      <Header title="Reserva Confirmada" showBackButton={false} />
      
      <ScrollView style={styles.container}>
        {/* Animação de Sucesso */}
        <Animated.View style={[
          styles.sucessoContainer,
          {
            transform: [
              { scale: animacaoSucesso },
            ],
          },
        ]}>
          <View style={styles.sucessoIconContainer}>
            <Icon name="check-circle" size={76} color={colors.success} />
          </View>
          <Text style={styles.sucessoTitulo}>Pagamento Confirmado!</Text>
          <Text style={styles.sucessoSubtitulo}>Sua reserva foi processada com sucesso</Text>
        </Animated.View>
        
        {/* Código QR */}
        <View style={styles.qrContainer}>
          <Text style={styles.qrTitulo}>Seu Ingresso Digital</Text>
          <View style={styles.qrCodeContainer}>
            <QRCode
              value={qrData}
              size={200}
              color={colors.textPrimary}
              backgroundColor={colors.white}
              logoBackgroundColor={colors.white}
            />
          </View>
          <Text style={styles.codigoTitulo}>CÓDIGO DE RESERVA</Text>
          <Text style={styles.codigoValor}>{codigoReserva}</Text>
        </View>
        
        {/* Detalhes da Sessão */}
        <View style={styles.secaoContainer}>
          <Text style={styles.secaoTitulo}>Detalhes da Sessão</Text>
          
          <View style={styles.resumoFilme}>
            <View style={styles.filmePosterContainer}>
              <Image source={filme.poster} style={styles.filmePoster} />
            </View>
            <View style={styles.filmeDetalhes}>
              <Text style={styles.filmeNome}>{filme.titulo}</Text>
              <Text style={styles.filmeInfo}>
                {formatDate(sessao.horario, { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' })}
              </Text>
              <Text style={styles.filmeInfo}>
                {formatDate(sessao.horario, { hour: '2-digit', minute: '2-digit' })}
              </Text>
              <Text style={styles.filmeInfo}>
                {sala.nome} • {sessao.tipo} • {sessao.idioma}
              </Text>
              <Text style={styles.filmeInfo}>
                {sala.unidade.nome}
              </Text>
            </View>
          </View>
          
          {/* Assentos */}
          <View style={styles.assentosContainer}>
            <Text style={styles.assentosLabel}>Assentos:</Text>
            <Text style={styles.assentosValor}>
              {assentos.sort().join(', ')}
            </Text>
          </View>
          
          {/* Detalhes de preço */}
          <View style={styles.precoContainer}>
            <View style={styles.precoLinha}>
              <Text style={styles.precoLabel}>Total pago</Text>
              <Text style={styles.precoValor}>
                kz {preco_total.toFixed(2).replace('.', ',')}
              </Text>
            </View>
          </View>
        </View>
        
        {/* Informações Adicionais */}
        <View style={styles.secaoContainer}>
          <Text style={styles.secaoTitulo}>Informações Adicionais</Text>
          
          <View style={styles.infoContainer}>
            <View style={styles.infoItem}>
              <Icon name="calendar-clock" size={22} color={colors.primary} />
              <Text style={styles.infoTexto}>
                Apresente-se com 30 minutos de antecedência
              </Text>
            </View>
            
            <View style={styles.infoItem}>
              <Icon name="ticket-confirmation" size={22} color={colors.primary} />
              <Text style={styles.infoTexto}>
                Apresente seu QR Code ou o código de reserva na bilheteria
              </Text>
            </View>
            
            <View style={styles.infoItem}>
              <Icon name="information" size={22} color={colors.primary} />
              <Text style={styles.infoTexto}>
                Os ingressos também estão disponíveis na seção "Meus Ingressos" do app
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
      
      {/* Botões de ação */}
      <View style={styles.botoesContainer}>
        <TouchableOpacity 
          style={styles.botaoCompartilhar}
          onPress={compartilharReserva}
        >
          <Icon name="share-variant" size={20} color={colors.primary} />
          <Text style={styles.botaoCompartilharTexto}>Compartilhar</Text>
        </TouchableOpacity>
        
        <View style={styles.botoesPrincipais}>
          <TouchableOpacity 
            style={styles.botaoSecundario}
            onPress={voltarParaInicio}
          >
            <Text style={styles.botaoSecundarioTexto}>Voltar ao Inicio</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.botaoPrincipal}
            onPress={verDetalhesIngresso}
          >
            <Text style={styles.botaoPrincipalTexto}>Ver Ingresso</Text>
            <Icon name="ticket" size={20} color={colors.white} />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default ConfirmacaoReserva;