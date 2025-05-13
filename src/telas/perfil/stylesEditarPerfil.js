import { StyleSheet } from 'react-native';
import { colors } from '../../constantes/colors';

export const styles = StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.backgroundLight,
    },
    container: {
      flex: 1,
    },
    scrollView: {
      flex: 1,
      padding: 16,
    },
    fotoSection: {
      alignItems: 'center',
      marginVertical: 20,
    },
    fotoContainer: {
      position: 'relative',
    },
    fotoPerfil: {
      width: 120,
      height: 120,
      borderRadius: 60,
      borderWidth: 3,
      borderColor: colors.primary,
    },
    editFotoButton: {
      position: 'absolute',
      bottom: 0,
      right: 0,
      backgroundColor: colors.primary,
      width: 36,
      height: 36,
      borderRadius: 18,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 2,
      borderColor: colors.white,
    },
    fotoLabel: {
      marginTop: 8,
      color: colors.primary,
      fontWeight: '500',
      fontSize: 14,
    },
    formSection: {
      marginBottom: 24,
    },
    inputGroup: {
      marginBottom: 16,
    },
    label: {
      fontSize: 14,
      fontWeight: '600',
      color: colors.textPrimary,
      marginBottom: 8,
    },
    inputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.white,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: colors.lightGray,
      paddingHorizontal: 12,
      height: 50,
    },
    inputIcon: {
      marginRight: 12,
    },
    input: {
      flex: 1,
      color: colors.textPrimary,
      fontSize: 16,
      padding: 0,
    },
    helperText: {
      fontSize: 12,
      color: colors.textSecondary,
      marginTop: 4,
      marginLeft: 4,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      color: colors.textPrimary,
      marginTop: 8,
      marginBottom: 16,
    },
    optionButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: colors.white,
      paddingVertical: 14,
      paddingHorizontal: 16,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: colors.lightGray,
      marginBottom: 12,
    },
    optionButtonContent: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    optionIcon: {
      marginRight: 12,
    },
    optionText: {
      fontSize: 16,
      color: colors.textPrimary,
    },
    actionButtons: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      padding: 16,
      backgroundColor: colors.white,
      borderTopWidth: 1,
      borderTopColor: colors.lightGray,
    },
    cancelButton: {
      flex: 1,
      backgroundColor: colors.white,
      paddingVertical: 12,
      borderRadius: 8,
      marginRight: 8,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: colors.gray,
    },
    cancelButtonText: {
      color: colors.gray,
      fontWeight: 'bold',
      fontSize: 16,
    },
    saveButton: {
      flex: 2,
      backgroundColor: colors.primary,
      paddingVertical: 12,
      borderRadius: 8,
      marginLeft: 8,
      alignItems: 'center',
      justifyContent: 'center',
    },
    saveButtonText: {
      color: colors.white,
      fontWeight: 'bold',
      fontSize: 16,
    },
  });
  