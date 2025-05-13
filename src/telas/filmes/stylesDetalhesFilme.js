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
    bannerContainer: {
      height: 240,
      position: 'relative',
    },
    bannerImage: {
      width: '100%',
      height: '100%',
    },
    bannerOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      padding: 16,
      flexDirection: 'row',
      justifyContent: 'flex-end',
    },
    ratingContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: 'rgba(0, 0, 0, 0.6)',
      paddingHorizontal: 10,
      paddingVertical: 5,
      borderRadius: 20,
    },
    ratingText: {
      color: colors.white,
      marginLeft: 4,
      fontWeight: 'bold',
    },
    infoContainer: {
      padding: 16,
      backgroundColor: colors.white,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      marginTop: -20,
    },
    headerContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: 12,
    },
    tituloContainer: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      flexWrap: 'wrap',
    },
    titulo: {
      fontSize: 22,
      fontWeight: 'bold',
      color: colors.textPrimary,
      marginRight: 8,
      flex: 1,
    },
    classificacaoContainer: {
      backgroundColor: colors.warning,
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderRadius: 4,
      marginTop: 4,
    },
    classificacaoText: {
      color: colors.textDark,
      fontWeight: 'bold',
      fontSize: 12,
    },
    shareButton: {
      padding: 8,
    },
    metaInfoContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginBottom: 16,
    },
    metaInfo: {
      flexDirection: 'row',
      alignItems: 'center',
      marginRight: 16,
      marginBottom: 8,
    },
    metaInfoText: {
      marginLeft: 6,
      color: colors.textSecondary,
      fontSize: 14,
    },
    secaoContainer: {
      marginBottom: 24,
    },
    secaoTitulo: {
      fontSize: 18,
      fontWeight: 'bold',
      color: colors.textPrimary,
      marginBottom: 12,
    },
    sinopse: {
      color: colors.textSecondary,
      fontSize: 15,
      lineHeight: 22,
    },
    expandirButton: {
      marginTop: 8,
    },
    expandirText: {
      color: colors.primary,
      fontWeight: '600',
    },
    atorCard: {
      width: 90,
      marginRight: 12,
      alignItems: 'center',
    },
    atorImageContainer: {
      width: 70,
      height: 70,
      borderRadius: 35,
      backgroundColor: colors.backgroundLight,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 8,
    },
    atorNome: {
      fontSize: 14,
      fontWeight: '600',
      color: colors.textPrimary,
      textAlign: 'center',
    },
    atorPersonagem: {
      fontSize: 12,
      color: colors.textSecondary,
      textAlign: 'center',
    },
    diretorText: {
      fontSize: 15,
      color: colors.textSecondary,
    },
    trailerContainer: {
      height: 180,
      borderRadius: 8,
      overflow: 'hidden',
      backgroundColor: colors.darkGray,
      justifyContent: 'center',
      alignItems: 'center',
    },
    trailerPlaceholder: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    dateSelector: {
      marginBottom: 16,
    },
    dateButton: {
      paddingHorizontal: 16,
      paddingVertical: 12,
      borderRadius: 8,
      marginRight: 10,
      backgroundColor: colors.white,
      borderWidth: 1,
      borderColor: colors.lightGray,
      alignItems: 'center',
      minWidth: 60,
    },
    dateButtonActive: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },
    dateDayName: {
      fontSize: 12,
      color: colors.textSecondary,
      textTransform: 'uppercase',
    },
    dateDay: {
      fontSize: 18,
      fontWeight: 'bold',
      color: colors.textPrimary,
      marginVertical: 2,
    },
    dateMonth: {
      fontSize: 12,
      color: colors.textSecondary,
      textTransform: 'uppercase',
    },
    dateTextActive: {
      color: colors.white,
    },
    sessaoCard: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: colors.white,
      borderRadius: 8,
      padding: 16,
      marginBottom: 12,
      shadowColor: colors.black,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
    },
    sessaoInfo: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
    },
    sessaoHorario: {
      flexDirection: 'row',
      alignItems: 'center',
      marginRight: 16,
    },
    sessaoHorarioText: {
      fontSize: 16,
      fontWeight: 'bold',
      color: colors.textPrimary,
      marginLeft: 8,
    },
    sessaoDetalhes: {
      flex: 1,
    },
    sessaoLocal: {
      fontSize: 14,
      color: colors.textPrimary,
      marginBottom: 4,
    },
    sessaoTipoContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    tag: {
      backgroundColor: colors.primaryLight,
      paddingHorizontal: 8,
      paddingVertical: 2,
      borderRadius: 4,
      marginRight: 8,
    },
    tagSecondary: {
      backgroundColor: colors.secondaryLight,
    },
    tagText: {
      color: colors.white,
      fontWeight: '500',
      fontSize: 12,
    },
    sessaoPreco: {
      alignItems: 'flex-end',
    },
    sessaoPrecoText: {
      fontSize: 16,
      fontWeight: 'bold',
      color: colors.primary,
    },
    sessaoDisponibilidade: {
      fontSize: 12,
      color: colors.textSecondary,
      marginTop: 2,
    },
    semSessoes: {
      alignItems: 'center',
      padding: 32,
    },
    semSessoesText: {
      marginTop: 16,
      color: colors.textSecondary,
      textAlign: 'center',
    },
  });
  