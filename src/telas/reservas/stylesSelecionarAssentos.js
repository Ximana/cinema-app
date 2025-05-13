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
    resumoContainer: {
      backgroundColor: colors.white,
      padding: 16,
      margin: 16,
      borderRadius: 8,
      shadowColor: colors.black,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    tituloFilme: {
      fontSize: 18,
      fontWeight: 'bold',
      color: colors.textPrimary,
      marginBottom: 8,
    },
    detalhesFilme: {
      marginTop: 8,
    },
    detalheItem: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 6,
    },
    detalheTexto: {
      marginLeft: 8,
      color: colors.textSecondary,
      fontSize: 14,
    },
    legendaContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-around',
      backgroundColor: colors.white,
      paddingVertical: 12,
      paddingHorizontal: 8,
      marginHorizontal: 16,
      borderRadius: 8,
      shadowColor: colors.black,
      shadowOffset: {
        width: 0,
        height: 1,
      },
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 2,
      marginBottom: 16,
    },
    legendaItem: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: 4,
      marginHorizontal: 8,
    },
    legendaIcone: {
      width: 16,
      height: 16,
      borderRadius: 4,
      marginRight: 6,
    },
    legendaTexto: {
      fontSize: 12,
      color: colors.textSecondary,
    },
    legendaDisponivel: {
      backgroundColor: colors.white,
      borderWidth: 1,
      borderColor: colors.primary,
    },
    legendaSelecionado: {
      backgroundColor: colors.primary,
      borderWidth: 1,
      borderColor: colors.primaryDark,
    },
    legendaOcupado: {
      backgroundColor: colors.lightGray,
      borderWidth: 1,
      borderColor: colors.gray,
    },
    legendaPremium: {
      backgroundColor: colors.white,
      borderWidth: 1,
      borderColor: colors.secondary,
    },
    legendaAcessibilidade: {
      backgroundColor: colors.white,
      borderWidth: 1,
      borderColor: colors.info,
    },
    telaContainer: {
      alignItems: 'center',
      marginBottom: 24,
    },
    tela: {
      width: '80%',
      height: 8,
      backgroundColor: colors.gray,
      borderRadius: 4,
      marginBottom: 4,
    },
    telaTexto: {
      fontSize: 12,
      color: colors.textSecondary,
    },
    mapaContainer: {
      marginBottom: 24,
      alignItems: 'center',
    },
    mapaAssentos: {
      paddingHorizontal: 16,
    },
    fileira: {
      flexDirection: 'row',
      marginBottom: 8,
      alignItems: 'center',
    },
    fileiraLabel: {
      width: 24,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 8,
    },
    fileiraTexto: {
      fontSize: 14,
      fontWeight: 'bold',
      color: colors.textPrimary,
    },
    assentosFileira: {
      flexDirection: 'row',
    },
    assento: {
      width: 28,
      height: 28,
      borderRadius: 4,
      margin: 3,
      borderWidth: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    assentoTexto: {
      fontSize: 12,
      fontWeight: '500',
    },
    assentoOcupado: {
      backgroundColor: colors.lightGray,
      borderColor: colors.gray,
    },
    assentoSelecionado: {
      backgroundColor: colors.primary,
      borderColor: colors.primaryDark,
    },
    assentoAcessibilidade: {
      borderColor: colors.info,
    },
    resumoSelecaoContainer: {
      backgroundColor: colors.white,
      padding: 16,
      margin: 16,
      borderRadius: 8,
      shadowColor: colors.black,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    resumoTitulo: {
      fontSize: 16,
      fontWeight: 'bold',
      color: colors.textPrimary,
      marginBottom: 12,
    },
    assentosSelecionadosContainer: {
      marginBottom: 16,
      minHeight: 40,
    },
    assentoTag: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.primary,
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 20,
      marginRight: 8,
    },
    assentoTagTexto: {
      color: colors.white,
      marginRight: 6,
      fontWeight: '500',
    },
    semAssentosTexto: {
      color: colors.textSecondary,
      fontStyle: 'italic',
    },
    precosContainer: {
      borderTopWidth: 1,
      borderTopColor: colors.lightGray,
      paddingTop: 16,
    },
    precoItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 8,
    },
    precoLabel: {
      color: colors.textSecondary,
    },
    precoValor: {
      color: colors.textPrimary,
      fontWeight: '500',
    },
    precoItemTotal: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      borderTopWidth: 1,
      borderTopColor: colors.lightGray,
      paddingTop: 12,
      marginTop: 8,
    },
    precoLabelTotal: {
      fontSize: 16,
      fontWeight: 'bold',
      color: colors.textPrimary,
    },
    precoValorTotal: {
      fontSize: 16,
      fontWeight: 'bold',
      color: colors.primary,
    },
    botoesContainer: {
      backgroundColor: colors.white,
      padding: 16,
      borderTopWidth: 1,
      borderTopColor: colors.lightGray,
    },
    botaoContinuar: {
      backgroundColor: colors.primary,
      borderRadius: 8,
      paddingVertical: 14,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    botaoContinuarTexto: {
      color: colors.white,
      fontWeight: 'bold',
      fontSize: 16,
      marginRight: 8,
    },
  });