// src/telas/auth/RecuperarSenha.js
import React, { useState } from 'react';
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
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// Constantes
import { colors } from '../../constantes/colors';

const RecuperarSenha = () => {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [enviado, setEnviado] = useState(false);
  const [erro, setErro] = useState('');

  const handleEnviar = () => {
    if (!email) {
      setErro('Por favor, insira seu e-mail');
      return;
    }
    
    // Validação simples de e-mail
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setErro('E-mail inválido');
      return;
    }

    // Resetar erros
    setErro('');
    
    // Simulação de envio de e-mail
    setEnviado(true);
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
              <Text style={styles.headerTitle}>Recuperar Senha</Text>
              <View style={{ width: 24 }} />
            </View>

            {/* Conteúdo */}
            <View style={styles.formContainer}>
              {!enviado ? (
                <>
                  <View style={styles.iconContainer}>
                    <Icon name="lock-reset" size={70} color={colors.primary} />
                  </View>
                  
                  <Text style={styles.description}>
                    Digite seu e-mail abaixo e enviaremos um link para redefinir sua senha.
                  </Text>
                  
                  {erro ? (
                    <View style={styles.errorContainer}>
                      <Icon name="alert-circle" size={20} color={colors.danger} />
                      <Text style={styles.errorText}>{erro}</Text>
                    </View>
                  ) : null}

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

                  <TouchableOpacity
                    style={styles.sendButton}
                    onPress={handleEnviar}
                  >
                    <Text style={styles.sendButtonText}>Enviar Link</Text>
                  </TouchableOpacity>
                </>
              ) : (
                <>
                  <View style={styles.successContainer}>
                    <Icon name="check-circle" size={70} color={colors.success} />
                    <Text style={styles.successTitle}>E-mail Enviado</Text>
                    <Text style={styles.successText}>
                      Enviamos um e-mail com instruções para redefinir sua senha.
                      Verifique sua caixa de entrada.
                    </Text>
                    
                    <TouchableOpacity
                      style={styles.backToLoginButton}
                      onPress={() => navigation.navigate('Login')}
                    >
                      <Text style={styles.backToLoginText}>Voltar para Login</Text>
                    </TouchableOpacity>
                  </View>
                </>
              )}
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.backgroundLight,
  },
  keyboardAvoid: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 30,
    paddingTop: 10,
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  formContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingBottom: 40,
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  description: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 30,
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.danger + '20', // 20 is opacity
    padding: 10,
    borderRadius: 6,
    marginBottom: 15,
  },
  errorText: {
    color: colors.danger,
    marginLeft: 10,
    fontSize: 14,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 6,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: colors.lightGray,
    padding: 2,
  },
  inputIcon: {
    padding: 10,
  },
  input: {
    flex: 1,
    height: 50,
    color: colors.textPrimary,
    paddingHorizontal: 10,
  },
  sendButton: {
    backgroundColor: colors.primary,
    borderRadius: 6,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  sendButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  successContainer: {
    alignItems: 'center',
    padding: 20,
  },
  successTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginTop: 20,
    marginBottom: 10,
  },
  successText: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 30,
  },
  backToLoginButton: {
    backgroundColor: colors.primary,
    borderRadius: 6,
    height: 50,
    alignItems: 'center',
},
});

export default RecuperarSenha;