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
    searchButton: {
      padding: 8,
    },
    destaqueContainer: {
      height: 220,
      position: 'relative',
    },
    destaqueImagem: {
      width: '100%',
      height: '100%',
      resizeMode: 'cover',
    },
    destaqueOverlay: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.7)',
      padding: 16,
    },
    destaqueTitulo: {
      color: colors.white,
      fontSize: 20,
      fontWeight: 'bold',
      marginBottom: 8,
    },
    destaqueInfo: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 10,
    },
    destaqueGenero: {
      color: colors.white,
      marginRight: 10,
    },
    destaqueDuracao: {
      color: colors.white,
      marginRight: 10,
    },
    destaqueClassificacao: {
      backgroundColor: colors.warning,
      paddingHorizontal: 6,
      paddingVertical: 2,
      borderRadius: 4,
    },
    destaqueClassificacaoTexto: {
      color: colors.textDark,
      fontWeight: 'bold',
      fontSize: 12,
    },
    destaqueButton: {
      backgroundColor: colors.primary,
      paddingVertical: 8,
      paddingHorizontal: 16,
      borderRadius: 4,
      alignSelf: 'flex-start',
    },
    destaqueButtonText: {
      color: colors.white,
      fontWeight: 'bold',
    },
    categoriasContainer: {
      marginTop: 16,
    },
    categoriasContent: {
      paddingHorizontal: 16,
    },
    categoriaItem: {
      paddingHorizontal: 16,
      paddingVertical: 8,
      marginRight: 8,
      backgroundColor: colors.white,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: colors.lightGray,
    },
    categoriaItemAtiva: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },
    categoriaTexto: {
      color: colors.textPrimary,
      fontWeight: '500',
    },
    categoriaTextoAtiva: {
      color: colors.white,
      fontWeight: 'bold',
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      marginHorizontal: 16,
      marginTop: 24,
      marginBottom: 12,
      color: colors.textPrimary,
    },
    filmesLista: {
      paddingLeft: 16,
    },
    filmesListaContent: {
      paddingRight: 16,
    },
    unidadesContainer: {
      flexDirection: 'row',
      paddingHorizontal: 16,
      paddingBottom: 24,
    },
    unidadeCard: {
      flex: 1,
      backgroundColor: colors.white,
      borderRadius: 8,
      padding: 16,
      marginRight: 8,
      alignItems: 'center',
      shadowColor: colors.black,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    unidadeNome: {
      fontWeight: 'bold',
      marginTop: 8,
      textAlign: 'center',
    },
    unidadeDistancia: {
      color: colors.textSecondary,
      fontSize: 12,
      marginTop: 4,
    },
  });
