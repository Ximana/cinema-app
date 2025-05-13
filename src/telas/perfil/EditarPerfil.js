// src/telas/perfil/EditarPerfil.js
import React, { useContext, useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Image,
  ScrollView,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// Importar imagem de perfil local, para depois remover
import perfilPadrao from '../../assets/imagens/usuarios/perfil_padrao.png';

// Componentes
import Header from '../../componentes/common/Header';

// Context
import { AuthContext } from '../../contexto/AuthContext';

// Constantes
import { colors } from '../../constantes/colors';

// Estilos
import { styles } from './stylesEditarPerfil';


const EditarPerfil = () => {
  const navigation = useNavigation();
  const { usuario, atualizarUsuario } = useContext(AuthContext);

  // Usuário simulado para o exemplo (mesmo do perfil)
  const usuarioSimulado = {
    id: 1,
    nome: 'Maria Silva',
    email: 'maria.silva@exemplo.com',
    telefone: '937123602',
    foto_perfil: perfilPadrao,
    tipo: 'cliente',
    data_nascimento: '1990-05-15',
  };

  // Estados para os campos de edição
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [dataNascimento, setDataNascimento] = useState('');
  const [fotoModificada, setFotoModificada] = useState(false);

  // Carregar dados do usuário quando o componente montar
  useEffect(() => {
    // Em um cenário real, buscar do estado global ou API
    setNome(usuarioSimulado.nome);
    setEmail(usuarioSimulado.email);
    setTelefone(usuarioSimulado.telefone);
    setDataNascimento(usuarioSimulado.data_nascimento);
  }, []);

  // Função para escolher uma foto da galeria
  const escolherFoto = () => {
    // Simulação da escolha de foto
    Alert.alert(
      'Alterar Foto',
      'Esta funcionalidade permite escolher uma nova foto de perfil',
      [
        { 
          text: 'Câmera', 
          onPress: () => console.log('Abrir Câmera') 
        },
        { 
          text: 'Galeria', 
          onPress: () => console.log('Abrir Galeria') 
        },
        { 
          text: 'Cancelar', 
          style: 'cancel' 
        },
      ]
    );
  };

  // Função para salvar as alterações
  const salvarAlteracoes = () => {
    // Validar os campos
    if (!nome.trim()) {
      Alert.alert('Erro', 'O nome é obrigatório');
      return;
    }

    if (!email.trim()) {
      Alert.alert('Erro', 'O email é obrigatório');
      return;
    }

    // Criar objeto com os dados atualizados
    const dadosAtualizados = {
      ...usuarioSimulado,
      nome,
      email,
      telefone,
      data_nascimento: dataNascimento,
    };

    // Em um cenário real, chamar a função de atualização do contexto
    // atualizarUsuario(dadosAtualizados);

    // Simular o sucesso da operação
    Alert.alert(
      'Sucesso',
      'Perfil atualizado com sucesso!',
      [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor={colors.primaryDark} barStyle="light-content" />
      <Header title="Editar Perfil" showBackButton />

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Seção da Foto */}
          <View style={styles.fotoSection}>
            <View style={styles.fotoContainer}>
              <Image
                source={usuarioSimulado.foto_perfil}
                style={styles.fotoPerfil}
              />
              <TouchableOpacity 
                style={styles.editFotoButton}
                onPress={escolherFoto}
              >
                <Icon name="camera" size={20} color={colors.white} />
              </TouchableOpacity>
            </View>
            <Text style={styles.fotoLabel}>Alterar Foto de Perfil</Text>
          </View>

          {/* Formulário */}
          <View style={styles.formSection}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Nome</Text>
              <View style={styles.inputContainer}>
                <Icon name="account" size={20} color={colors.textSecondary} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  value={nome}
                  onChangeText={setNome}
                  placeholder="Seu nome completo"
                  placeholderTextColor={colors.textSecondary}
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email</Text>
              <View style={styles.inputContainer}>
                <Icon name="email" size={20} color={colors.textSecondary} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  value={email}
                  onChangeText={setEmail}
                  placeholder="seu.email@exemplo.com"
                  placeholderTextColor={colors.textSecondary}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Telefone</Text>
              <View style={styles.inputContainer}>
                <Icon name="phone" size={20} color={colors.textSecondary} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  value={telefone}
                  onChangeText={setTelefone}
                  placeholder="(+244) 937 123 602"
                  placeholderTextColor={colors.textSecondary}
                  keyboardType="phone-pad"
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Data de Nascimento</Text>
              <View style={styles.inputContainer}>
                <Icon name="calendar" size={20} color={colors.textSecondary} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  value={dataNascimento}
                  onChangeText={setDataNascimento}
                  placeholder="AAAA-MM-DD"
                  placeholderTextColor={colors.textSecondary}
                />
              </View>
              <Text style={styles.helperText}>Formato: AAAA-MM-DD (ex: 1990-05-15)</Text>
            </View>

            {/* Outras opções/funcionalidades */}
            <View style={styles.inputGroup}>
              <Text style={styles.sectionTitle}>Conta e Segurança</Text>
              
              <TouchableOpacity style={styles.optionButton}>
                <View style={styles.optionButtonContent}>
                  <Icon name="lock" size={20} color={colors.primary} style={styles.optionIcon} />
                  <Text style={styles.optionText}>Alterar Senha</Text>
                </View>
                <Icon name="chevron-right" size={24} color={colors.gray} />
              </TouchableOpacity>

              <TouchableOpacity style={styles.optionButton}>
                <View style={styles.optionButtonContent}>
                  <Icon name="shield-check" size={20} color={colors.primary} style={styles.optionIcon} />
                  <Text style={styles.optionText}>Privacidade e Segurança</Text>
                </View>
                <Icon name="chevron-right" size={24} color={colors.gray} />
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>

        {/* Botões de Ação */}
        <View style={styles.actionButtons}>
          <TouchableOpacity 
            style={styles.cancelButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.cancelButtonText}>Cancelar</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.saveButton}
            onPress={salvarAlteracoes}
          >
            <Text style={styles.saveButtonText}>Salvar Alterações</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default EditarPerfil;