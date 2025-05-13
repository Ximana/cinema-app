// src/telas/reservas/ResumoPagamento.js
import React, { useState, useContext, useEffect } from 'react';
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
  TextInput,
  Modal,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { launchImageLibrary } from 'react-native-image-picker';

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
import { styles } from './stylesResumoPagamento';


const ResumoPagamento = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { filme_id, sessao_id, assentos, preco_total } = route.params;
  const { usuario } = useContext(AuthContext);

  const [carregando, setCarregando] = useState(true);
  const [filme, setFilme] = useState(null);
  const [sessao, setSessao] = useState(null);
  const [sala, setSala] = useState(null);
  const [metodoPagamento, setMetodoPagamento] = useState(null);
  const [comprovante, setComprovante] = useState(null);
  const [referencia, setReferencia] = useState('');
  const [modalVisivel, setModalVisivel] = useState(false);
  const [numeroTransferencia, setNumeroTransferencia] = useState('');
  const [processandoPagamento, setProcessandoPagamento] = useState(false);

  // Métodos de pagamento disponíveis em Angola
  const metodosPagamento = [
    {
      id: 'transferencia',
      nome: 'Transferência Bancária',
      icon: 'bank-transfer',
      descricao: 'Transferência por IBAN para a nossa conta bancária',
      instrucoes: 'Realize uma transferência para o IBAN abaixo e envie o comprovativo.',
      dadosAdicionais: {
        banco: 'Banco BAI',
        titular: 'CinemaXM, Lda',
        iban: 'AO06.0040.0000.5738.3059.1016.9',
      },
      requerComprovativo: true,
    },
    {
      id: 'referencia',
      nome: 'Pagamento por Referência',
      icon: 'numeric',
      descricao: 'Pague usando referência do pagamento',
      instrucoes: 'Use a referência abaixo para realizar o pagamento no seu banco ou aplicativo móvel.',
      requerComprovativo: false,
    },
    {
      id: 'transferencia_express',
      nome: 'Transferência Express',
      icon: 'flash',
      descricao: 'Transferência imediata entre bancos',
      instrucoes: 'Realize uma transferência express e insira o número da transferência.',
      dadosAdicionais: {
        banco: 'Banco BAI',
        conta: '73830591016',
        titular: 'CinemaXM, Lda',
      },
      requerComprovativo: false,
      requerNumero: true,
    },
    {
      id: 'pagamento_express',
      nome: 'Pagamento Express',
      icon: 'cash-fast',
      descricao: 'Pagamento rápido via aplicativo',
      instrucoes: 'Escaneie o QR Code ou use o link enviado ao seu email para pagamento instantâneo.',
      requerComprovativo: false,
    },
  ];

  // Carregar dados simulados do filme e sessão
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
        };

        setFilme(filmeSimulado);
        setSessao(sessaoSimulada);
        setSala(salaSimulada);
        setCarregando(false);
        
        // Gerar referência de pagamento aleatória
        const referenciaAleatoria = Math.floor(100000000 + Math.random() * 900000000);
        setReferencia(referenciaAleatoria.toString());
      }, 1000);
    };

    carregarDados();
  }, [filme_id, sessao_id]);

  // Seleção de método de pagamento
  const selecionarMetodo = (metodo) => {
    setMetodoPagamento(metodo);
  };

  // Seleção de imagem para comprovativo
  const selecionarImagem = async () => {
    try {
      const options = {
        mediaType: 'photo',
        includeBase64: false,
        maxHeight: 800,
        maxWidth: 800,
        quality: 0.8,
      };
      
      launchImageLibrary(options, (response) => {
        if (response.didCancel) {
          console.log('Usuário cancelou a seleção de imagem');
          return;
        }
        
        if (response.errorCode) {
          console.error('Erro ao selecionar imagem:', response.errorMessage);
          Alert.alert('Erro', 'Não foi possível selecionar a imagem. Tente novamente.');
          return;
        }
        
        if (response.assets && response.assets.length > 0) {
          setComprovante(response.assets[0].uri);
        }
      });
    } catch (error) {
      console.error('Erro ao selecionar imagem:', error);
      Alert.alert('Erro', 'Não foi possível selecionar a imagem. Tente novamente.');
    }
  };

  // Remover comprovante
  const removerComprovante = () => {
    setComprovante(null);
  };

  // Finalizar pagamento
  const finalizarPagamento = () => {
    // Validações básicas baseadas no método de pagamento
    if (!metodoPagamento) {
      Alert.alert('Método de pagamento', 'Por favor, selecione um método de pagamento.');
      return;
    }

    if (metodoPagamento.requerComprovativo && !comprovante) {
      Alert.alert('Comprovativo', 'Por favor, anexe o comprovativo de pagamento.');
      return;
    }

    if (metodoPagamento.requerNumero && !numeroTransferencia) {
      Alert.alert('Número da transferência', 'Por favor, informe o número da transferência.');
      return;
    }

    // Simular processamento do pagamento
    setProcessandoPagamento(true);
    setTimeout(() => {
      setProcessandoPagamento(false);
      // Em um cenário real, enviaria os dados para a API
      navigation.replace('ConfirmacaoReserva', {
        filme_id: filme_id,
        sessao_id: sessao_id,
        assentos: assentos,
        preco_total: preco_total,
        metodo_pagamento: metodoPagamento.id,
        comprovante: comprovante,
        referencia: referencia,
        numero_transferencia: numeroTransferencia,
      });
    }, 2000);
  };

  if (carregando || !filme || !sessao || !sala) {
    return <Loading message="Preparando pagamento..." />;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor={colors.primaryDark} barStyle="light-content" />
      <Header title="Resumo de Pagamento" showBackButton />

      <ScrollView style={styles.container}>
        {/* Resumo do Pedido */}
        <View style={styles.secaoContainer}>
          <Text style={styles.secaoTitulo}>Resumo do Pedido</Text>
          
          <View style={styles.resumoFilme}>
            <View style={styles.filmePosterContainer}>
              <Image source={filme.poster} style={styles.filmePoster} />
            </View>
            <View style={styles.filmeDetalhes}>
              <Text style={styles.filmeNome}>{filme.titulo}</Text>
              <Text style={styles.filmeInfo}>
                {formatDate(sessao.horario, { hour: '2-digit', minute: '2-digit' })}
              </Text>
              <Text style={styles.filmeInfo}>
                {sala.nome} • {sessao.tipo} • {sessao.idioma}
              </Text>
              <Text style={styles.filmeInfo}>
                {sala.unidade.nome}
              </Text>
              <View style={styles.assentosContainer}>
                <Text style={styles.assentosLabel}>Assentos:</Text>
                <Text style={styles.assentosValor}>
                  {assentos.sort().join(', ')}
                </Text>
              </View>
            </View>
          </View>

          {/* Detalhes de preço */}
          <View style={styles.precoContainer}>
            <View style={styles.precoLinha}>
              <Text style={styles.precoLabel}>Ingressos ({assentos.length}x)</Text>
              <Text style={styles.precoValor}>
                kz {preco_total.toFixed(2).replace('.', ',')}
              </Text>
            </View>
            <View style={styles.precoTotal}>
              <Text style={styles.precoTotalLabel}>Total</Text>
              <Text style={styles.precoTotalValor}>
                kz {preco_total.toFixed(2).replace('.', ',')}
              </Text>
            </View>
          </View>
        </View>

        {/* Seleção de Método de Pagamento */}
        <View style={styles.secaoContainer}>
          <Text style={styles.secaoTitulo}>Escolha a forma de pagamento</Text>
          
          <View style={styles.metodosPagamentoContainer}>
            {metodosPagamento.map((metodo) => (
              <TouchableOpacity
                key={metodo.id}
                style={[
                  styles.metodoPagamentoItem,
                  metodoPagamento?.id === metodo.id && styles.metodoPagamentoSelecionado
                ]}
                onPress={() => selecionarMetodo(metodo)}
              >
                <Icon name={metodo.icon} size={24} color={metodoPagamento?.id === metodo.id ? colors.white : colors.primary} />
                <Text style={[
                  styles.metodoPagamentoNome,
                  metodoPagamento?.id === metodo.id && styles.metodoPagamentoTextoSelecionado
                ]}>
                  {metodo.nome}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Detalhes do Método de Pagamento Selecionado */}
        {metodoPagamento && (
          <View style={styles.secaoContainer}>
            <Text style={styles.secaoTitulo}>{metodoPagamento.nome}</Text>
            <Text style={styles.metodoPagamentoDescricao}>{metodoPagamento.descricao}</Text>
            <Text style={styles.metodoPagamentoInstrucoes}>{metodoPagamento.instrucoes}</Text>

            {/* Dados Específicos por Método */}
            {metodoPagamento.id === 'transferencia' && metodoPagamento.dadosAdicionais && (
              <View style={styles.dadosBancariosContainer}>
                <View style={styles.dadoBancario}>
                  <Text style={styles.dadoBancarioLabel}>Banco:</Text>
                  <Text style={styles.dadoBancarioValor}>{metodoPagamento.dadosAdicionais.banco}</Text>
                </View>
                <View style={styles.dadoBancario}>
                  <Text style={styles.dadoBancarioLabel}>Titular:</Text>
                  <Text style={styles.dadoBancarioValor}>{metodoPagamento.dadosAdicionais.titular}</Text>
                </View>
                <View style={styles.dadoBancario}>
                  <Text style={styles.dadoBancarioLabel}>IBAN:</Text>
                  <Text style={styles.dadoBancarioValor}>{metodoPagamento.dadosAdicionais.iban}</Text>
                  <TouchableOpacity style={styles.copiaBotao} onPress={() => {
                    // Em um cenário real, copiaria para a área de transferência
                    Alert.alert('Copiado', 'IBAN copiado para a área de transferência');
                  }}>
                    <Icon name="content-copy" size={18} color={colors.primary} />
                  </TouchableOpacity>
                </View>
              </View>
            )}

            {metodoPagamento.id === 'transferencia_express' && metodoPagamento.dadosAdicionais && (
              <View style={styles.dadosBancariosContainer}>
                <View style={styles.dadoBancario}>
                  <Text style={styles.dadoBancarioLabel}>Banco:</Text>
                  <Text style={styles.dadoBancarioValor}>{metodoPagamento.dadosAdicionais.banco}</Text>
                </View>
                <View style={styles.dadoBancario}>
                  <Text style={styles.dadoBancarioLabel}>Conta:</Text>
                  <Text style={styles.dadoBancarioValor}>{metodoPagamento.dadosAdicionais.conta}</Text>
                  <TouchableOpacity style={styles.copiaBotao} onPress={() => {
                    Alert.alert('Copiado', 'Número da conta copiado para a área de transferência');
                  }}>
                    <Icon name="content-copy" size={18} color={colors.primary} />
                  </TouchableOpacity>
                </View>
                <View style={styles.dadoBancario}>
                  <Text style={styles.dadoBancarioLabel}>Titular:</Text>
                  <Text style={styles.dadoBancarioValor}>{metodoPagamento.dadosAdicionais.titular}</Text>
                </View>
                <TouchableOpacity 
                  style={styles.inputNumeroContainer}
                  onPress={() => setModalVisivel(true)}
                >
                  <Text style={styles.inputNumeroLabel}>Número da Transferência:</Text>
                  <Text style={styles.inputNumeroValor}>
                    {numeroTransferencia ? numeroTransferencia : 'Clique para informar'}
                  </Text>
                  <Icon name="chevron-right" size={20} color={colors.gray} />
                </TouchableOpacity>
              </View>
            )}

            {metodoPagamento.id === 'referencia' && (
              <View style={styles.referenciaContainer}>
                <Text style={styles.referenciaValor}>{referencia}</Text>
                <TouchableOpacity style={styles.copiaBotao} onPress={() => {
                  Alert.alert('Copiado', 'Referência copiada para a área de transferência');
                }}>
                  <Icon name="content-copy" size={22} color={colors.primary} />
                </TouchableOpacity>
              </View>
            )}

            {metodoPagamento.id === 'pagamento_express' && (
              <View style={styles.qrCodeContainer}>
                <View style={styles.qrCodePlaceholder}>
                  <Icon name="qrcode" size={120} color={colors.primary} />
                </View>
                <Text style={styles.qrCodeInstrucao}>
                  Escaneie o QR Code acima ou verifique seu email para o link de pagamento
                </Text>
                <TouchableOpacity style={styles.botaoReenviarLink} onPress={() => {
                  Alert.alert('Link Enviado', 'O link de pagamento foi reenviado para seu email.');
                }}>
                  <Text style={styles.botaoReenviarLinkTexto}>Reenviar Link</Text>
                  <Icon name="email-send-outline" size={18} color={colors.primary} />
                </TouchableOpacity>
              </View>
            )}

            {/* Anexar Comprovativo (apenas para métodos que exigem) */}
            {metodoPagamento.requerComprovativo && (
              <View style={styles.comprovanteContainer}>
                <Text style={styles.comprovanteLabel}>Comprovativo de Pagamento</Text>
                
                {!comprovante ? (
                  <TouchableOpacity 
                    style={styles.botaoSelecionarComprovante}
                    onPress={selecionarImagem}
                  >
                    <Icon name="file-upload-outline" size={24} color={colors.white} />
                    <Text style={styles.botaoSelecionarComprovanteTexto}>
                      Selecionar Comprovante
                    </Text>
                  </TouchableOpacity>
                ) : (
                  <View style={styles.comprovantePreviewContainer}>
                    <Image 
                      source={{ uri: comprovante }} 
                      style={styles.comprovantePreview} 
                      resizeMode="cover"
                    />
                    <TouchableOpacity 
                      style={styles.botaoRemoverComprovante}
                      onPress={removerComprovante}
                    >
                      <Icon name="close-circle" size={24} color={colors.danger} />
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            )}
          </View>
        )}
      </ScrollView>

      {/* Botão de finalização */}
      <View style={styles.botoesContainer}>
        <TouchableOpacity
          style={[
            styles.botaoFinalizar,
            (!metodoPagamento || 
              (metodoPagamento.requerComprovativo && !comprovante) ||
              (metodoPagamento.requerNumero && !numeroTransferencia)) && 
            styles.botaoDesabilitado
          ]}
          onPress={finalizarPagamento}
          disabled={
            processandoPagamento || 
            !metodoPagamento || 
            (metodoPagamento.requerComprovativo && !comprovante) ||
            (metodoPagamento.requerNumero && !numeroTransferencia)
          }
        >
          {processandoPagamento ? (
            <Text style={styles.botaoFinalizarTexto}>
              Processando...
            </Text>
          ) : (
            <>
              <Text style={styles.botaoFinalizarTexto}>
                Finalizar Pagamento
              </Text>
              <Icon name="check-circle" size={20} color={colors.white} />
            </>
          )}
        </TouchableOpacity>
      </View>

      {/* Modal para inserir número da transferência */}
      <Modal
        visible={modalVisivel}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setModalVisivel(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitulo}>Número da Transferência</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="Digite o número da transferência"
              value={numeroTransferencia}
              onChangeText={setNumeroTransferencia}
              keyboardType="default"
              autoCapitalize="characters"
            />
            <View style={styles.modalBotoes}>
              <TouchableOpacity 
                style={[styles.modalBotao, styles.modalBotaoCancelar]}
                onPress={() => setModalVisivel(false)}
              >
                <Text style={styles.modalBotaoCancelarTexto}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.modalBotao, styles.modalBotaoConfirmar]}
                onPress={() => {
                  if (numeroTransferencia.trim() === '') {
                    Alert.alert('Atenção', 'Por favor, informe o número da transferência.');
                    return;
                  }
                  setModalVisivel(false);
                }}
              >
                <Text style={styles.modalBotaoConfirmarTexto}>Confirmar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default ResumoPagamento;