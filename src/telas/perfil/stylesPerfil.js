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
    profileSection: {
      backgroundColor: colors.white,
      padding: 20,
      marginBottom: 16,
      borderRadius: 8,
      marginHorizontal: 16,
      marginTop: 16,
      shadowColor: colors.black,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    profileHeader: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    profileImage: {
      width: 80,
      height: 80,
      borderRadius: 40,
      marginRight: 16,
      borderWidth: 2,
      borderColor: colors.primary,
    },
    profileInfo: {
      flex: 1,
    },
    profileName: {
      fontSize: 20,
      fontWeight: 'bold',
      color: colors.textPrimary,
      marginBottom: 4,
    },
    profileEmail: {
      fontSize: 14,
      color: colors.textSecondary,
      marginBottom: 2,
    },
    profilePhone: {
      fontSize: 14,
      color: colors.textSecondary,
    },
    editProfileButton: {
      backgroundColor: colors.primary,
      borderRadius: 6,
      paddingVertical: 10,
      alignItems: 'center',
      marginTop: 16,
    },
    editProfileButtonText: {
      color: colors.white,
      fontWeight: 'bold',
      fontSize: 14,
    },
    statsSection: {
      flexDirection: 'row',
      backgroundColor: colors.white,
      marginHorizontal: 16,
      borderRadius: 8,
      padding: 16,
      marginBottom: 16,
      justifyContent: 'space-between',
      shadowColor: colors.black,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    statItem: {
      flex: 1,
      alignItems: 'center',
    },
    statValue: {
      fontSize: 24,
      fontWeight: 'bold',
      color: colors.primary,
      marginBottom: 4,
    },
    statLabel: {
      fontSize: 12,
      color: colors.textSecondary,
      textAlign: 'center',
    },
    statDivider: {
      width: 1,
      backgroundColor: colors.lightGray,
    },
    menuSection: {
      backgroundColor: colors.white,
      marginHorizontal: 16,
      borderRadius: 8,
      marginBottom: 16,
      shadowColor: colors.black,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    menuItem: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: 14,
      paddingHorizontal: 16,
      borderBottomWidth: 1,
      borderBottomColor: colors.lightGray,
    },
    menuItemLeft: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    menuItemIcon: {
      marginRight: 12,
    },
    menuItemText: {
      fontSize: 16,
      color: colors.textPrimary,
    },
    logoutButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginHorizontal: 16,
      backgroundColor: colors.white,
      padding: 16,
      borderRadius: 8,
      marginBottom: 30,
      shadowColor: colors.black,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    logoutIcon: {
      marginRight: 8,
    },
    logoutText: {
      color: colors.danger,
      fontSize: 16,
      fontWeight: '600',
    },
  });
  