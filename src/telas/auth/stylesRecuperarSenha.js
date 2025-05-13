import { StyleSheet } from 'react-native';
import { colors } from '../../constantes/colors';

export const styles = StyleSheet.create({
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