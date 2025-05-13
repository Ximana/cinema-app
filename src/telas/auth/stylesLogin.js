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
      justifyContent: 'center',
    },
    logoContainer: {
      alignItems: 'center',
      marginBottom: 40,
    },
    appTitle: {
      fontSize: 32,
      fontWeight: 'bold',
      color: colors.primary,
      marginTop: 10,
    },
    appSubtitle: {
      fontSize: 14,
      color: colors.textSecondary,
      marginTop: 5,
    },
    formContainer: {
      marginBottom: 20,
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
      marginBottom: 15,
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
    eyeIcon: {
      padding: 10,
    },
    forgotPassword: {
      alignSelf: 'flex-end',
      marginBottom: 20,
    },
    forgotPasswordText: {
      color: colors.primary,
      fontSize: 14,
      fontWeight: '500',
    },
    loginButton: {
      backgroundColor: colors.primary,
      borderRadius: 6,
      height: 50,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 15,
      elevation: 2,
      shadowColor: colors.black,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 2,
    },
    loginButtonText: {
      color: colors.white,
      fontSize: 16,
      fontWeight: 'bold',
    },
    separatorContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: 20,
    },
    separatorLine: {
      flex: 1,
      height: 1,
      backgroundColor: colors.lightGray,
    },
    separatorText: {
      paddingHorizontal: 10,
      color: colors.textSecondary,
    },
    socialContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    socialButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.white,
      borderRadius: 6,
      borderWidth: 1,
      borderColor: colors.lightGray,
      height: 50,
      flex: 0.48,
      elevation: 1,
      shadowColor: colors.black,
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 1,
    },
    socialButtonText: {
      marginLeft: 10,
      fontWeight: '500',
      color: colors.textPrimary,
    },
    registerContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginTop: 20,
    },
    registerText: {
      color: colors.textSecondary,
    },
    registerLink: {
      color: colors.primary,
      fontWeight: 'bold',
      marginLeft: 5,
    },
  });