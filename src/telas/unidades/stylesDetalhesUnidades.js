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
    carouselControls: {
      position: 'absolute',
      bottom: 16,
      width: '100%',
      flexDirection: 'row',
      justifyContent: 'center',
    },
    carouselDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: 'rgba(255, 255, 255, 0.5)',
      marginHorizontal: 4,
    },
    carouselDotActive: {
      backgroundColor: colors.white,
      width: 12,
      height: 12,
      borderRadius: 6,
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
    },
    titulo: {
      fontSize: 22,
      fontWeight: 'bold',
      color: colors.textPrimary,
      marginBottom: 4,
    },
    localizacaoContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    localizacaoText: {
      fontSize: 14,
      color: colors.textSecondary,
      marginLeft: 4,
    },
    quickActions: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginVertical: 16,
      borderBottomWidth: 1,
      borderBottomColor: colors.lightGray,
      paddingBottom: 16,
    },
    actionButton: {
      alignItems: 'center',
      flex: 1,
    },
    actionIconContainer: {
      width: 50,
      height: 50,
      borderRadius: 25,
      backgroundColor: colors.primaryLight,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 8,
    },
    actionText: {
      fontSize: 12,
      color: colors.textPrimary,
      fontWeight: '500',
    },
    secaoContainer: {
      marginBottom: 24,
    },
    secaoTitulo: {
      fontSize: 18,
      fontWeight: 'bold',
      color: colors.textPrimary,
    },
    secaoConteudo: {
      fontSize: 15,
      color: colors.textPrimary,
      marginTop: 4,
    },
    infoLine: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 8,
    },
    infoText: {
      fontSize: 14,
      color: colors.textSecondary,
      marginLeft: 8,
    },
    recursosContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginTop: 8,
    },
    recursoItem: {
      flexDirection: 'row',
      alignItems: 'center',
      marginRight: 16,
      marginBottom: 8,
    },
    recursoText: {
      fontSize: 14,
      color: colors.textPrimary,
      marginLeft: 6,
    },
    salasContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginTop: 8,
    },
    salaItem: {
      backgroundColor: colors.lightGray,
      borderRadius: 8,
      padding: 12,
      marginRight: 10,
      marginBottom: 10,
      minWidth: 100,
    },
    salaNome: {
      fontSize: 14,
      fontWeight: 'bold',
      color: colors.textPrimary,
    },
    salaCapacidade: {
      fontSize: 12,
      color: colors.textSecondary,
      marginTop: 4,
    },
    dateSelector: {
      flexDirection: 'row',
      marginTop: 12,
      marginBottom: 16,
    },
    dateButton: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: 8,
      marginRight: 8,
      backgroundColor: colors.lightGray,
      minWidth: 60,
    },
    dateButtonActive: {
      backgroundColor: colors.primary,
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
    },
    dateTextActive: {
      color: colors.white,
    },
    filmeCard: {
      backgroundColor: colors.white,
      borderRadius: 12,
      marginBottom: 16,
      borderWidth: 1,
      borderColor: colors.lightGray,
      overflow: 'hidden',
    },
    filmeHeader: {
      flexDirection: 'row',
      padding: 12,
      alignItems: 'center',
      borderBottomWidth: 1,
      borderBottomColor: colors.lightGray,
    },
    filmePoster: {
      width: 60,
      height: 90,
      borderRadius: 8,
    },
    filmeInfo: {
      flex: 1,
      marginLeft: 12,
    },
    filmeTitulo: {
      fontSize: 16,
      fontWeight: 'bold',
      color: colors.textPrimary,
      marginBottom: 6,
    },
    filmeMetaInfo: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    filmeClassificacao: {
      backgroundColor: colors.primaryLight,
      paddingHorizontal: 8,
      paddingVertical: 2,
      borderRadius: 4,
      marginRight: 12,
    },
    filmeClassificacaoText: {
      fontSize: 12,
      color: colors.primary,
      fontWeight: '500',
    },
    filmeDuracao: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    filmeDuracaoText: {
      fontSize: 12,
      color: colors.textSecondary,
      marginLeft: 4,
    },
    filmeSessoes: {
      padding: 12,
    },
    sessoesLabel: {
      fontSize: 14,
      fontWeight: '500',
      color: colors.textSecondary,
      marginBottom: 8,
    },
    sessoesList: {
      flexDirection: 'row',
    },
    sessaoChip: {
      backgroundColor: colors.lightGray,
      borderRadius: 8,
      padding: 10,
      marginRight: 10,
      alignItems: 'center',
      minWidth: 80,
    },
    sessaoHorario: {
      fontSize: 16,
      fontWeight: 'bold',
      color: colors.textPrimary,
      marginBottom: 4,
    },
    sessaoTags: {
      flexDirection: 'row',
    },
    sessaoTag: {
      fontSize: 11,
      color: colors.textSecondary,
      backgroundColor: colors.white,
      paddingHorizontal: 6,
      paddingVertical: 2,
      borderRadius: 4,
      marginRight: 4,
    },
    semFilmes: {
      alignItems: 'center',
      justifyContent: 'center',
      padding: 30,
    },
    semFilmesText: {
      fontSize: 16,
      color: colors.textSecondary,
      textAlign: 'center',
      marginTop: 12,
    },
  });