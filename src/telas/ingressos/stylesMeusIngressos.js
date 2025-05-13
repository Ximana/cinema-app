import { StyleSheet } from 'react-native';
import { colors } from '../../constantes/colors';


export const styles = StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.backgroundLight,
    },
    container: {
      flex: 1,
      paddingTop: 16,
    },
    filtrosContainer: {
      flexDirection: 'row',
      marginHorizontal: 16,
      marginBottom: 16,
      backgroundColor: colors.white,
      borderRadius: 8,
      padding: 4,
      shadowColor: colors.black,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
    },
    filtroBtn: {
      flex: 1,
      paddingVertical: 12,
      borderRadius: 6,
      alignItems: 'center',
    },
    filtroBtnAtivo: {
      backgroundColor: colors.primary,
    },
    filtroText: {
      fontWeight: '600',
      color: colors.textPrimary,
    },
    filtroTextAtivo: {
      color: colors.white,
    },
    ingressosList: {
      paddingHorizontal: 16,
      paddingBottom: 20,
    },
    emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 32,
    },
    emptyText: {
      fontSize: 16,
      color: colors.textSecondary,
      textAlign: 'center',
      marginTop: 16,
      marginBottom: 24,
    },
    buyButton: {
      backgroundColor: colors.primary,
      paddingVertical: 12,
      paddingHorizontal: 24,
      borderRadius: 8,
    },
    buyButtonText: {
      color: colors.white,
      fontWeight: 'bold',
      fontSize: 16,
    },
  });