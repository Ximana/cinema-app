// src/telas/perfil/Perfil.js
import React, { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Image,
  ScrollView,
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
import { styles } from './stylesPerfil';

const Perfil = () => {
  const navigation = useNavigation();
  const { usuario, logout } = useContext(AuthContext);

  // Usuário simulado para o exemplo
  const usuarioSimulado = {
    id: 1,
    nome: 'Maria Silva',
    email: 'maria.silva@exemplo.com',
    telefone: '(+244) 937123602',
    foto_perfil: perfilPadrao,
    tipo: 'cliente',
  };

  const menuItems = [
    {
      id: 'editarperfil',
      titulo: 'Editar Perfil',
      icone: 'account-edit',
      onPress: () => navigation.navigate('EditarPerfil'),
    },
    {
      id: 'reservas',
      titulo: 'Minhas Reservas',
      icone: 'ticket-confirmation',
      onPress: () => navigation.navigate('Ingressos'),
    },
    {
      id: 'pagamentos',
      titulo: 'Métodos de Pagamento',
      icone: 'credit-card',
      onPress: () => console.log('Métodos de Pagamento'),
    },
    {
      id: 'notificacoes',
      titulo: 'Notificações',
      icone: 'bell',
      onPress: () => console.log('Notificações'),
    },
    {
      id: 'configuracoes',
      titulo: 'Configurações',
      icone: 'cog',
      onPress: () => navigation.navigate('ConfiguracaoApp'),
    },
    {
      id: 'ajuda',
      titulo: 'Ajuda e Suporte',
      icone: 'help-circle',
      onPress: () => console.log('Ajuda e Suporte'),
    },
    {
      id: 'sobre',
      titulo: 'Sobre o Aplicativo',
      icone: 'information',
      onPress: () => navigation.navigate('Sobre'),
    },
  ];

  const handleLogout = () => {
    logout();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor={colors.primaryDark} barStyle="light-content" />
      
      <Header title="Meu Perfil" />
      
      <ScrollView style={styles.container}>
        {/* Seção do Perfil */}
        <View style={styles.profileSection}>
          <View style={styles.profileHeader}>
            <Image
              source={usuarioSimulado.foto_perfil}
              style={styles.profileImage}
            />
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>{usuarioSimulado.nome}</Text>
              <Text style={styles.profileEmail}>{usuarioSimulado.email}</Text>
              <Text style={styles.profilePhone}>{usuarioSimulado.telefone}</Text>
            </View>
          </View>
          
          <TouchableOpacity 
            style={styles.editProfileButton}
            onPress={() => navigation.navigate('EditarPerfil')}
          >
            <Text style={styles.editProfileButtonText}>Editar Perfil</Text>
          </TouchableOpacity>
        </View>

        {/* Seção de Estatísticas */}
        <View style={styles.statsSection}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>8</Text>
            <Text style={styles.statLabel}>Filmes assistidos</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>3</Text>
            <Text style={styles.statLabel}>Ingressos ativos</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>250</Text>
            <Text style={styles.statLabel}>Pontos de fidelidade</Text>
          </View>
        </View>

        {/* Menu de Opções */}
        <View style={styles.menuSection}>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.menuItem}
              onPress={item.onPress}
            >
              <View style={styles.menuItemLeft}>
                <Icon name={item.icone} size={24} color={colors.primary} style={styles.menuItemIcon} />
                <Text style={styles.menuItemText}>{item.titulo}</Text>
              </View>
              <Icon name="chevron-right" size={24} color={colors.gray} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Botão de Logout */}
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
        >
          <Icon name="logout" size={20} color={colors.danger} style={styles.logoutIcon} />
          <Text style={styles.logoutText}>Sair da Conta</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Perfil;