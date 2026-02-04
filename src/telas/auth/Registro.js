// src/telas/auth/Registro.js
import React, { useState, useContext, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

// Context
import { AuthContext } from '../../contexto/AuthContext';

// Constantes
import { colors } from '../../constantes/colors';

// Estilos
import { styles } from './stylesRegistro';

const Registro = () => {
  const navigation = useNavigation();
  const { register, erro, setErro } = useContext(AuthContext);
  
  // Estados para os dados do formulário
  const [first_name, setFirstName] = useState('');
  const [last_name, setLastName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [numeroBI, setNumeroBI] = useState('');
  const [password, setPassword] = useState('');
  const [password_confirm, setPasswordConfirm] = useState('');
  const [dataNascimento, setDataNascimento] = useState(new Date());
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [mostrarConfirmarSenha, setMostrarConfirmarSenha] = useState(false);
  const [aceitouTermos, setAceitouTermos] = useState(false);
  const [carregando, setCarregando] = useState(false);
  
  // Estado para o seletor de data
  const [showDatePicker, setShowDatePicker] = useState(false);

  // Limpar erros ao montar o componente
  useEffect(() => {
    setErro(null);
  }, []);

  // Função para formatar a data no formato aceito pela API (YYYY-MM-DD)
  const formatarDataParaAPI = (date) => {
    return format(date, 'yyyy-MM-dd');
  };

  // Função para formatar a data para exibição ao usuário (DD/MM/YYYY)
  const formatarDataParaExibicao = (date) => {
    return format(date, 'dd/MM/yyyy', { locale: ptBR });
  };

  // Função para lidar com a mudança de data
  const onChangeDatePicker = (event, selectedDate) => {
    const currentDate = selectedDate || dataNascimento;
    setShowDatePicker(Platform.OS === 'ios');
    setDataNascimento(currentDate);
  };

  // Função para abrir o seletor de data
  const showDatepicker = () => {
    setShowDatePicker(true);
  };

  const validarFormulario = () => {
    // Validações
    if (!first_name || !last_name || !username || !email || !telefone || !password || !password_confirm) {
      setErro('Por favor, preencha todos os campos obrigatórios');
      return false;
    }

    if (password !== password_confirm) {
      setErro('As senhas não coincidem');
      return false;
    }

    if (password.length < 6) {
      setErro('A senha deve ter pelo menos 6 caracteres');
      return false;
    }

    // Validação simples de email
    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      setErro('Por favor, insira um email válido');
      return false;
    }

    if (!aceitouTermos) {
      setErro('Você precisa aceitar os termos e condições');
      return false;
    }

    // Resetar erros se todas as validações passarem
    setErro(null);
    return true;
  };

  const handleRegistro = async () => {
    if (!validarFormulario()) return;
    
    setCarregando(true);
    
    try {
      const userData = {
        username,
        email,
        password,
        password_confirm,
        first_name,
        last_name,
        telefone,
        numero_bi: numeroBI,
        data_nascimento: formatarDataParaAPI(dataNascimento),
        tipo: 'cliente'
      };

      const success = await register(userData);
      
      if (success) {
        // Navegação será automática se o login após o registro for bem-sucedido
        Alert.alert('Sucesso', 'Cadastro realizado com sucesso!');
      }
    } catch (error) {
      console.error('Erro ao registrar:', error);
    } finally {
      setCarregando(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor={colors.primaryDark} barStyle="light-content" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoid}
      >
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <View style={styles.container}>
            {/* Cabeçalho */}
            <View style={styles.header}>
              <TouchableOpacity 
                style={styles.backButton}
                onPress={() => navigation.goBack()}
              >
                <Icon name="arrow-left" size={24} color={colors.primary} />
              </TouchableOpacity>
              <Text style={styles.headerTitle}>Criar Conta</Text>
              <View style={{ width: 24 }} />
            </View>

            {/* Formulário de Registro */}
            <View style={styles.formContainer}>
              {erro ? (
                <View style={styles.errorContainer}>
                  <Icon name="alert-circle" size={20} color={colors.danger} />
                  <Text style={styles.errorText}>{erro}</Text>
                </View>
              ) : null}

              {/* Nome e Sobrenome */}
              <View style={styles.rowContainer}>
                <View style={[styles.inputContainer, { flex: 1, marginRight: 8 }]}>
                  <Icon name="account" size={20} color={colors.gray} style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Nome"
                    placeholderTextColor={colors.gray}
                    value={first_name}
                    onChangeText={setFirstName}
                  />
                </View>
                <View style={[styles.inputContainer, { flex: 1, marginLeft: 8 }]}>
                  <TextInput
                    style={styles.input}
                    placeholder="Sobrenome"
                    placeholderTextColor={colors.gray}
                    value={last_name}
                    onChangeText={setLastName}
                  />
                </View>
              </View>

              {/* Username */}
              <View style={styles.inputContainer}>
                <Icon name="account-circle" size={20} color={colors.gray} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Nome de usuário"
                  placeholderTextColor={colors.gray}
                  autoCapitalize="none"
                  value={username}
                  onChangeText={setUsername}
                />
              </View>

              {/* Email */}
              <View style={styles.inputContainer}>
                <Icon name="email" size={20} color={colors.gray} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="E-mail"
                  placeholderTextColor={colors.gray}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={email}
                  onChangeText={setEmail}
                />
              </View>

              {/* Telefone */}
              <View style={styles.inputContainer}>
                <Icon name="phone" size={20} color={colors.gray} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Telefone"
                  placeholderTextColor={colors.gray}
                  keyboardType="phone-pad"
                  value={telefone}
                  onChangeText={setTelefone}
                />
              </View>

              {/* Número de BI */}
              <View style={styles.inputContainer}>
                <Icon name="card-account-details" size={20} color={colors.gray} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Número de BI (opcional)"
                  placeholderTextColor={colors.gray}
                  value={numeroBI}
                  onChangeText={setNumeroBI}
                />
              </View>

              {/* Data de Nascimento */}
              <TouchableOpacity 
                style={styles.inputContainer}
                onPress={showDatepicker}
              >
                <Icon name="calendar" size={20} color={colors.gray} style={styles.inputIcon} />
                <Text style={[styles.input, { paddingTop: 15 }]}>
                  {formatarDataParaExibicao(dataNascimento)}
                </Text>
              </TouchableOpacity>

              {showDatePicker && (
                <DateTimePicker
                  testID="dateTimePicker"
                  value={dataNascimento}
                  mode="date"
                  display="default"
                  onChange={onChangeDatePicker}
                  maximumDate={new Date()}
                />
              )}

              {/* Senha */}
              <View style={styles.inputContainer}>
                <Icon name="lock" size={20} color={colors.gray} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Senha"
                  placeholderTextColor={colors.gray}
                  secureTextEntry={!mostrarSenha}
                  value={password}
                  onChangeText={setPassword}
                />
                <TouchableOpacity
                  style={styles.eyeIcon}
                  onPress={() => setMostrarSenha(!mostrarSenha)}
                >
                  <Icon
                    name={mostrarSenha ? 'eye-off' : 'eye'}
                    size={20}
                    color={colors.gray}
                  />
                </TouchableOpacity>
              </View>

              {/* Confirmar Senha */}
              <View style={styles.inputContainer}>
                <Icon name="lock-check" size={20} color={colors.gray} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Confirmar senha"
                  placeholderTextColor={colors.gray}
                  secureTextEntry={!mostrarConfirmarSenha}
                  value={password_confirm}
                  onChangeText={setPasswordConfirm}
                />
                <TouchableOpacity
                  style={styles.eyeIcon}
                  onPress={() => setMostrarConfirmarSenha(!mostrarConfirmarSenha)}
                >
                  <Icon
                    name={mostrarConfirmarSenha ? 'eye-off' : 'eye'}
                    size={20}
                    color={colors.gray}
                  />
                </TouchableOpacity>
              </View>

              {/* Termos e Condições */}
              <TouchableOpacity 
                style={styles.termsContainer}
                onPress={() => setAceitouTermos(!aceitouTermos)}
              >
                <View style={styles.checkboxContainer}>
                  {aceitouTermos ? (
                    <Icon name="checkbox-marked" size={24} color={colors.primary} />
                  ) : (
                    <Icon name="checkbox-blank-outline" size={24} color={colors.gray} />
                  )}
                </View>
                <Text style={styles.termsText}>
                  Eu concordo com os{' '}
                  <Text style={styles.termsLink}>Termos de Serviço</Text> e{' '}
                  <Text style={styles.termsLink}>Política de Privacidade</Text>
                </Text>
              </TouchableOpacity>

              {/* Botão de Registro */}
              <TouchableOpacity
                style={[
                  styles.registerButton,
                  carregando ? styles.registerButtonDisabled : null
                ]}
                onPress={handleRegistro}
                disabled={carregando}
              >
                {carregando ? (
                  <ActivityIndicator color="#FFFFFF" size="small" />
                ) : (
                  <Text style={styles.registerButtonText}>Criar Conta</Text>
                )}
              </TouchableOpacity>

              {/* Separador */}
              <View style={styles.separatorContainer}>
                <View style={styles.separatorLine} />
                <Text style={styles.separatorText}>ou</Text>
                <View style={styles.separatorLine} />
              </View>

              {/* Botões de Social Login */}
              <View style={styles.socialContainer}>
                <TouchableOpacity style={styles.socialButton}>
                  <Icon name="google" size={20} color="#DB4437" />
                  <Text style={styles.socialButtonText}>Google</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.socialButton}>
                  <Icon name="facebook" size={20} color="#4267B2" />
                  <Text style={styles.socialButtonText}>Facebook</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Link para Login */}
            <View style={styles.loginContainer}>
              <Text style={styles.loginText}>Já tem uma conta?</Text>
              <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text style={styles.loginLink}>Entrar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Registro;