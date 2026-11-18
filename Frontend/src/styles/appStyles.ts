
import { StyleSheet } from 'react-native';
import { COLORS, RADIUS, SPACING } from './theme';

export const meusAnimaisStyles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingTop: 55,
    paddingBottom: 18,
  },

  headerTexto: {
    flex: 1,
    marginLeft: 15,
  },

  marca: {
    color: COLORS.primary,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    fontSize: 10,
  },

  titulo: {
    fontSize: 21,
    fontWeight: 'bold',
    color: COLORS.text,
  },

  conteudo: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: 45,
  },

  subtitulo: {
    color: COLORS.textSecondary,
    fontSize: 13,
    marginBottom: 28,
  },

  linha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 17,
  },

  secao: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
  },

  contador: {
    color: COLORS.primary,
    fontWeight: 'bold',
    fontSize: 12,
  },

  card: {
    flexDirection: 'row',
    padding: 10,
    marginBottom: 15,
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.large,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  foto: {
    width: 110,
    height: 150,
    borderRadius: RADIUS.medium,
  },

  semFoto: {
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },

  informacoes: {
    flex: 1,
    marginLeft: 13,
    justifyContent: 'center',
  },

  nome: {
    fontSize: 19,
    fontWeight: 'bold',
    color: COLORS.text,
  },

  especie: {
    color: COLORS.textSecondary,
    marginTop: 5,
    fontSize: 13,
  },

  local: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    gap: 4,
  },

  cidade: {
    color: COLORS.textSecondary,
    fontSize: 12,
    flexShrink: 1,
  },

  acoes: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    gap: 10,
  },

  detalhes: {
    flex: 1,
    backgroundColor: COLORS.primary,
    paddingVertical: 11,
    borderRadius: RADIUS.medium,
    alignItems: 'center',
  },

  detalhesTexto: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 12,
  },

  excluir: {
    width: 42,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: RADIUS.medium,
    backgroundColor: '#FDECEC',
  },

  aviso: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 55,
    gap: 15,
  },

  mensagem: {
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 21,
  },

  vazioTitulo: {
    fontSize: 17,
    fontWeight: 'bold',
    color: COLORS.text,
  },

  botao: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: RADIUS.medium,
  },

  botaoTexto: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
});





export const loginStyles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 65,
    paddingBottom: 35,
    justifyContent: 'center',
  },

  logo: {
    alignItems: 'center',
    marginBottom: 38,
  },

  nome: {
    fontSize: 35,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginTop: 15,
  },

  subtitulo: {
    color: COLORS.textSecondary,
    marginTop: 7,
  },

  titulo: {
    fontSize: 27,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 10,
  },

  descricao: {
    color: COLORS.textSecondary,
    lineHeight: 22,
    marginBottom: 25,
  },

  card: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.extraLarge,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 22,
  },

  cardTitulo: {
    fontSize: 19,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 24,
  },

  label: {
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 10,
  },

  campo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.medium,
    height: 55,
    paddingHorizontal: 14,
    marginBottom: 21,
  },

  input: {
    flex: 1,
    color: COLORS.text,
    marginLeft: 11,
  },

  esqueci: {
    alignSelf: 'flex-end',
    marginBottom: 26,
  },

  link: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },

  botao: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.medium,
    paddingVertical: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },

  botaoDesabilitado: {
    opacity: 0.6,
  },

  botaoTexto: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },

  cadastro: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 28,
  },

  rodape: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginTop: 42,
  },

  textoSecundario: {
    color: COLORS.textSecondary,
  },
});



export const cadastroStyles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingHorizontal: SPACING.lg,
    paddingTop: 55,
    paddingBottom: 35,
  },

  logo: {
    alignItems: 'center',
    marginVertical: 20,
  },

  marca: {
    fontSize: 21,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginTop: 8,
  },

  titulo: {
    fontSize: 29,
    fontWeight: 'bold',
    color: COLORS.text,
    textAlign: 'center',
  },

  subtitulo: {
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginVertical: 15,
  },

  card: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.extraLarge,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 20,
  },

  cardTitulo: {
    fontSize: 19,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 22,
  },

  label: {
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 9,
  },

  campo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.medium,
    height: 54,
    paddingHorizontal: 13,
    marginBottom: 20,
  },

  input: {
    flex: 1,
    minWidth: 0,
    color: COLORS.text,
    marginLeft: 10,
  },

  opcoes: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 22,
  },

  opcao: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 7,
    paddingVertical: 15,
    borderRadius: RADIUS.medium,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  selecionado: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
  },

  opcaoTexto: {
    color: COLORS.text,
    fontWeight: 'bold',
  },

  botao: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.medium,
    paddingVertical: 17,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },

  botaoDesabilitado: {
    opacity: 0.6,
  },

  botaoTexto: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },

  login: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 28,
  },

  link: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },

  rodape: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 7,
    marginTop: 32,
  },

  textoSecundario: {
    color: COLORS.textSecondary,
  },

  textoRodape: {
    color: COLORS.textSecondary,
    fontSize: 11,
  },
});



export const homeStyles = StyleSheet.create({
  content: {
    padding: SPACING.lg,
    paddingTop: 55,
    paddingBottom: 120,
  },

  header: {
    flexDirection: 'row',
    marginBottom: 25,
    gap: 10,
  },

  headerTexto: {
    flex: 1,
  },

  marca: {
    color: COLORS.primary,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 10,
  },

  titulo: {
    fontSize: 27,
    fontWeight: 'bold',
    color: COLORS.text,
  },

  subtitulo: {
    color: COLORS.textSecondary,
    lineHeight: 21,
    marginTop: 8,
  },

  busca: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.medium,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 15,
    height: 55,
    marginBottom: 25,
  },

  input: {
    flex: 1,
    marginLeft: 10,
    color: COLORS.text,
  },

  banner: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: RADIUS.extraLarge,
    padding: 23,
    marginBottom: 30,
  },

  bannerLabel: {
    color: COLORS.primary,
    fontWeight: 'bold',
    fontSize: 11,
    marginBottom: 12,
  },

  bannerTitulo: {
    color: COLORS.primaryDark,
    fontSize: 23,
    fontWeight: 'bold',
  },

  bannerBotao: {
    backgroundColor: COLORS.white,
    alignSelf: 'flex-start',
    padding: 14,
    borderRadius: RADIUS.medium,
    marginTop: 20,
  },

  secao: {
    fontSize: 19,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 10,
  },

  categorias: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 30,
  },

  categoria: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 14,
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.medium,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  ativo: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  categoriaTexto: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },

  categoriaTextoAtivo: {
    color: COLORS.white,
  },

  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },

  link: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },

  grade: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  card: {
    width: '48%',
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.large,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
    marginBottom: 15,
  },

  foto: {
    width: '100%',
    height: 150,
  },

  semFoto: {
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },

  cardConteudo: {
    padding: 12,
  },

  nome: {
    fontSize: 19,
    fontWeight: 'bold',
    color: COLORS.text,
  },

  info: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 5,
  },

  vazio: {
    textAlign: 'center',
    color: COLORS.textSecondary,
    marginVertical: 30,
  },

  rodape: {
    textAlign: 'center',
    color: COLORS.textSecondary,
    fontSize: 11,
    marginTop: 25,
  },

  menu: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: 18,
    paddingHorizontal: 25,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  menuItem: {
    alignItems: 'center',
    gap: 4,
  },

  adicionar: {
    width: 52,
    height: 52,
    borderRadius: RADIUS.large,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -25,
  },
});



export const animaisStyles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingTop: 55,
    paddingBottom: 18,
  },

  headerTexto: {
    flex: 1,
    marginLeft: 15,
  },

  marca: {
    color: COLORS.primary,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    fontSize: 10,
  },

  titulo: {
    fontSize: 21,
    fontWeight: 'bold',
    color: COLORS.text,
  },

  conteudo: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: 45,
  },

  subtitulo: {
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 21,
  },

  busca: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.medium,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 15,
    height: 54,
    marginVertical: 22,
  },

  input: {
    flex: 1,
    marginLeft: 10,
    color: COLORS.text,
  },

  categorias: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 28,
  },

  categoria: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 13,
    borderRadius: RADIUS.medium,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
  },

  ativo: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  categoriaTexto: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },

  categoriaTextoAtivo: {
    color: COLORS.white,
  },

  linha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 17,
  },

  secao: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
  },

  card: {
    flexDirection: 'row',
    padding: 10,
    marginBottom: 15,
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.large,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  foto: {
    width: 115,
    height: 150,
    borderRadius: RADIUS.medium,
  },

  semFoto: {
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },

  informacoes: {
    flex: 1,
    justifyContent: 'center',
    marginLeft: 13,
  },

  nome: {
    fontSize: 21,
    fontWeight: 'bold',
    color: COLORS.text,
  },

  local: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 12,
  },

  link: {
    color: COLORS.primary,
    fontWeight: 'bold',
    fontSize: 12,
  },

  aviso: {
    alignItems: 'center',
    gap: 12,
    paddingVertical: 35,
  },
});


export const detalhesStyles = StyleSheet.create({
  conteudo: {
    paddingHorizontal: SPACING.lg,
    paddingTop: 55,
    paddingBottom: 50,
  },

  cabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 22,
  },

  espacoCabecalho: {
    width: 25,
  },

  titulo: {
    fontSize: 17,
    fontWeight: 'bold',
    color: COLORS.text,
  },

  centro: {
    alignItems: 'center',
    gap: 15,
    marginTop: 40,
  },

  fotoArea: {
    height: 285,
    borderRadius: RADIUS.extraLarge,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    marginBottom: 23,
  },

  foto: {
    width: '100%',
    height: '100%',
  },

  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  nome: {
    flex: 1,
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.text,
  },

  etiqueta: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: 20,
    paddingHorizontal: 13,
    paddingVertical: 8,
  },

  link: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },

  texto: {
    color: COLORS.textSecondary,
    lineHeight: 22,
  },

  local: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    padding: 17,
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.large,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginVertical: 25,
  },

  localTexto: {
    fontWeight: 'bold',
    color: COLORS.text,
    fontSize: 15,
  },

  secao: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 10,
  },

  descricao: {
    color: COLORS.textSecondary,
    lineHeight: 24,
    marginBottom: 28,
  },

  aviso: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: RADIUS.large,
    padding: 18,
    marginBottom: 25,
  },

  avisoTitulo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },

  botao: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.medium,
    paddingVertical: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },

  botaoTexto: {
    color: COLORS.white,
    fontWeight: 'bold',
    flexShrink: 1,
  },

  rodape: {
    textAlign: 'center',
    color: COLORS.textSecondary,
    marginTop: 20,
  },
});



export const cadastrarAnimalStyles = StyleSheet.create({
  cabecalho: {
    paddingTop: 55,
    paddingHorizontal: SPACING.lg,
    paddingBottom: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  cabecalhoTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
  },

  espacoCabecalho: {
    width: 25,
  },

  carregamento: {
    marginTop: 40,
  },

  areaFormulario: {
    flex: 1,
  },

  conteudo: {
    paddingHorizontal: SPACING.lg,
    paddingTop: 10,
    paddingBottom: 55,
  },

  introducao: {
    alignItems: 'center',
    marginBottom: 28,
  },

  icone: {
    width: 60,
    height: 60,
    borderRadius: 20,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },

  titulo: {
    fontSize: 27,
    fontWeight: 'bold',
    color: COLORS.text,
    textAlign: 'center',
  },

  subtitulo: {
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 10,
  },

  secao: {
    fontSize: 19,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 17,
    marginTop: 7,
  },

  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 9,
  },

  input: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.medium,
    paddingHorizontal: 15,
    paddingVertical: 14,
    fontSize: 15,
    color: COLORS.text,
    marginBottom: 22,
  },

  opcoes: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 23,
  },

  opcao: {
    flex: 1,
    paddingVertical: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.medium,
    backgroundColor: COLORS.white,
  },

  selecionada: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  opcaoTexto: {
    color: COLORS.textSecondary,
    fontWeight: 'bold',
  },

  textoSelecionado: {
    color: COLORS.white,
  },

  campoLocal: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.medium,
    paddingHorizontal: 15,
    height: 53,
    marginBottom: 25,
  },

  inputLocal: {
    flex: 1,
    color: COLORS.text,
    marginLeft: 10,
  },

  areaTexto: {
    height: 130,
    paddingTop: 15,
  },

  aviso: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 15,
    marginBottom: 24,
    backgroundColor: COLORS.primaryLight,
    borderRadius: RADIUS.medium,
  },

  avisoTexto: {
    flex: 1,
    color: COLORS.primaryDark,
    lineHeight: 19,
    fontSize: 12,
  },

  botao: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.medium,
    paddingVertical: 18,
    paddingHorizontal: 15,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 11,
  },

  botaoDesabilitado: {
    opacity: 0.6,
  },

  botaoTexto: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: 'bold',
  },

  bloqueio: {
    alignItems: 'center',
    padding: 30,
    marginTop: 60,
    gap: 15,
  },

  botaoFoto: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: RADIUS.medium,
    marginBottom: 15,
  },

  textoFoto: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },

  fotoSelecionada: {
    width: '100%',
    height: 220,
    borderRadius: RADIUS.large,
    marginBottom: 25,
  },
});


export const perfilStyles = StyleSheet.create({
  cabecalho: {
    paddingTop: 55,
    paddingHorizontal: SPACING.lg,
    paddingBottom: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  cabecalhoTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
  },

  espacoCabecalho: {
    width: 25,
  },

  carregamento: {
    marginTop: 40,
  },

  conteudo: {
    paddingHorizontal: SPACING.lg,
    paddingTop: 10,
    paddingBottom: 45,
  },

  perfil: {
    alignItems: 'center',
    marginBottom: 32,
  },

  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
    borderWidth: 4,
    borderColor: COLORS.white,
  },

  nome: {
    fontSize: 27,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 10,
  },

  etiqueta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: COLORS.primaryLight,
  },

  etiquetaTexto: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.primary,
  },

  subtitulo: {
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 15,
  },

  secao: {
    fontSize: 19,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 15,
  },

  caixa: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.large,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 18,
    marginBottom: 28,
  },

  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
  },

  icone: {
    width: 42,
    height: 42,
    borderRadius: RADIUS.medium,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },

  informacaoTexto: {
    flex: 1,
  },

  rotulo: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },

  valor: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text,
  },

  divisor: {
    height: 1,
    backgroundColor: COLORS.border,
  },

  menuTexto: {
    flex: 1,
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '500',
  },

  sair: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: COLORS.danger,
    borderRadius: RADIUS.medium,
  },

  sairTexto: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.danger,
  },

  rodape: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    marginTop: 30,
  },

  rodapeTexto: {
    color: COLORS.textSecondary,
    fontSize: 11,
  },

  semUsuario: {
    alignItems: 'center',
    padding: 30,
    gap: 20,
  },

  botaoEntrar: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.medium,
    paddingHorizontal: 30,
    paddingVertical: 15,
  },

  botaoEntrarTexto: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
});
