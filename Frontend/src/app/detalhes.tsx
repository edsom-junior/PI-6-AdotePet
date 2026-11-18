
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Platform,
  Modal,
  TextInput,
  StyleSheet,
  KeyboardAvoidingView,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { COLORS, globalStyles } from '../styles/theme';
import { detalhesStyles as styles } from '../styles/appStyles';
import {
  buscarAnimal,
  obterUsuario,
  solicitarAdocao,
  Pet,
  Usuario,
} from '../services/api';

export default function DetalhesScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [animal, setAnimal] = useState<Pet | null>(null);
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [erroFoto, setErroFoto] = useState(false);

  const [modalVisivel, setModalVisivel] = useState(false);
  const [mensagem, setMensagem] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [solicitacaoEnviada, setSolicitacaoEnviada] = useState(false);

  useEffect(() => {
    let ativo = true;

    async function carregarAnimal() {
      setCarregando(true);
      setErro('');
      setAnimal(null);
      setErroFoto(false);
      setSolicitacaoEnviada(false);

      try {
        if (!id) {
          throw new Error('Animal não identificado.');
        }

        const [dados, dadosUsuario] = await Promise.all([
          buscarAnimal(id),
          obterUsuario(),
        ]);

        if (ativo) {
          setAnimal(dados);
          setUsuario(dadosUsuario);
        }
      } catch (erro) {
        if (ativo) {
          const mensagemErro =
            erro instanceof Error
              ? erro.message
              : 'Não foi possível buscar o animal.';

          setErro(mensagemErro);
        }
      } finally {
        if (ativo) {
          setCarregando(false);
        }
      }
    }

    carregarAnimal();

    return () => {
      ativo = false;
    };
  }, [id]);

  function mostrarAviso(titulo: string, texto: string) {
    if (Platform.OS === 'web') {
      window.alert(`${titulo}\n\n${texto}`);
    } else {
      Alert.alert(titulo, texto);
    }
  }

  function abrirSolicitacao() {
    if (!animal) {
      mostrarAviso('Erro', 'Animal não identificado.');
      return;
    }

    if (!usuario) {
      mostrarAviso(
        'Login necessário',
        'Você precisa entrar na sua conta para solicitar uma adoção.'
      );
      return;
    }

    if (usuario.role !== 'ADOPTER') {
      mostrarAviso(
        'Acesso não permitido',
        'Apenas contas de adotantes podem solicitar adoção.'
      );
      return;
    }

    if (solicitacaoEnviada) {
      mostrarAviso(
        'Solicitação enviada',
        'Você já enviou uma solicitação para este animal nesta sessão.'
      );
      return;
    }

    setMensagem('');
    setModalVisivel(true);
  }

  function fecharModal() {
    if (!enviando) {
      setModalVisivel(false);
      setMensagem('');
    }
  }

  async function enviarSolicitacao() {
    if (!animal || enviando) {
      return;
    }

    const texto = mensagem.trim();

    if (!texto) {
      mostrarAviso(
        'Mensagem obrigatória',
        'Escreva uma mensagem para a ONG antes de enviar.'
      );
      return;
    }

    setEnviando(true);

    try {
      await solicitarAdocao({
        petId: animal.id,
        message: texto,
      });

      setSolicitacaoEnviada(true);
      setModalVisivel(false);
      setMensagem('');

      mostrarAviso(
        'Solicitação enviada!',
        `Seu interesse em adotar ${animal.name} foi enviado para a ONG responsável. Aguarde o contato da instituição.`
      );
    } catch (error) {
      mostrarAviso(
        'Erro ao enviar solicitação',
        error instanceof Error
          ? error.message
          : 'Não foi possível enviar sua solicitação.'
      );
    } finally {
      setEnviando(false);
    }
  }

  let tipo = animal?.species;

  if (tipo === 'dog') {
    tipo = 'Cachorro';
  } else if (tipo === 'cat') {
    tipo = 'Gato';
  }

  return (
    <View style={globalStyles.container}>
      <ScrollView contentContainerStyle={styles.conteudo}>
        <View style={styles.cabecalho}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons
              name="arrow-back"
              size={25}
              color={COLORS.primary}
            />
          </TouchableOpacity>

          <Text style={styles.titulo}>
            Detalhes do animal
          </Text>

          <View style={styles.espacoCabecalho} />
        </View>

        {carregando ? (
          <ActivityIndicator
            size="large"
            color={COLORS.primary}
          />
        ) : erro ? (
          <View style={styles.centro}>
            <Text style={styles.texto}>
              {erro}
            </Text>

            <TouchableOpacity onPress={() => router.back()}>
              <Text style={styles.link}>
                Voltar à lista
              </Text>
            </TouchableOpacity>
          </View>
        ) : animal ? (
          <>
            <View style={styles.fotoArea}>
              {animal.photoUrl && !erroFoto ? (
                <Image
                  source={{ uri: animal.photoUrl }}
                  style={styles.foto}
                  resizeMode="contain"
                  onError={(evento) => {
                    console.log(
                      'ERRO AO CARREGAR FOTO:',
                      evento.nativeEvent.error
                    );

                    setErroFoto(true);
                  }}
                />
              ) : (
                <Ionicons
                  name="paw"
                  size={85}
                  color={COLORS.primary}
                />
              )}
            </View>

            <View style={styles.linha}>
              <Text style={styles.nome}>
                {animal.name}
              </Text>

              <View style={styles.etiqueta}>
                <Text style={styles.link}>
                  {tipo}
                </Text>
              </View>
            </View>

            <Text style={styles.texto}>
              Conheça um pouco mais sobre {animal.name} e descubra
              se vocês podem formar uma nova amizade.
            </Text>

            <View style={styles.local}>
              <Ionicons
                name="location-outline"
                size={25}
                color={COLORS.primary}
              />

              <View>
                <Text style={styles.texto}>
                  Localização
                </Text>

                <Text style={styles.localTexto}>
                  {animal.city}
                </Text>
              </View>
            </View>

            <Text style={styles.secao}>
              Sobre {animal.name}
            </Text>

            <Text style={styles.descricao}>
              {animal.description ||
                'Descrição ainda não cadastrada.'}
            </Text>

            <View style={styles.aviso}>
              <View style={styles.avisoTitulo}>
                <Ionicons
                  name="heart-outline"
                  size={21}
                  color={COLORS.primary}
                />

                <Text style={styles.secao}>
                  Adoção responsável
                </Text>
              </View>

              <Text style={styles.texto}>
                Adotar é assumir um compromisso de cuidado,
                respeito e carinho durante toda a vida do animal.
                Considere sua rotina, seu espaço e as necessidades
                do novo companheiro.
              </Text>
            </View>

            <TouchableOpacity
              style={[
                styles.botao,
                solicitacaoEnviada && estilos.botaoEnviado,
              ]}
              onPress={abrirSolicitacao}
              disabled={solicitacaoEnviada}
            >
              <Ionicons
                name={
                  solicitacaoEnviada
                    ? 'checkmark-circle'
                    : 'heart'
                }
                size={21}
                color={COLORS.white}
              />

              <Text style={styles.botaoTexto}>
                {solicitacaoEnviada
                  ? 'Solicitação enviada'
                  : 'Tenho interesse em adotar'}
              </Text>

              {!solicitacaoEnviada && (
                <Ionicons
                  name="arrow-forward"
                  size={19}
                  color={COLORS.white}
                />
              )}
            </TouchableOpacity>

            <Text style={styles.rodape}>
              Um novo começo pode transformar duas vidas.
            </Text>
          </>
        ) : null}
      </ScrollView>

      <Modal
        visible={modalVisivel}
        transparent
        animationType="fade"
        onRequestClose={fecharModal}
      >
        <KeyboardAvoidingView
          style={estilos.modalFundo}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <View style={estilos.modalCaixa}>
            <View style={estilos.modalCabecalho}>
              <View style={estilos.modalIcone}>
                <Ionicons
                  name="heart"
                  size={26}
                  color={COLORS.primary}
                />
              </View>

              <TouchableOpacity
                onPress={fecharModal}
                disabled={enviando}
              >
                <Ionicons
                  name="close"
                  size={25}
                  color={COLORS.textSecondary}
                />
              </TouchableOpacity>
            </View>

            <Text style={estilos.modalTitulo}>
              Solicitar adoção
            </Text>

            <Text style={estilos.modalDescricao}>
              Conte para a ONG por que você gostaria de adotar{' '}
              {animal?.name}.
            </Text>

            <Text style={estilos.campoTitulo}>
              Sua mensagem
            </Text>

            <TextInput
              style={estilos.campoMensagem}
              placeholder="Olá! Tenho interesse em adotar esse animal..."
              placeholderTextColor="#999999"
              multiline
              numberOfLines={5}
              textAlignVertical="top"
              value={mensagem}
              onChangeText={setMensagem}
              maxLength={1000}
              editable={!enviando}
            />

            <Text style={estilos.contador}>
              {mensagem.length}/1000 caracteres
            </Text>

            <TouchableOpacity
              style={[
                estilos.botaoEnviar,
                (!mensagem.trim() || enviando) &&
                  estilos.botaoDesabilitado,
              ]}
              onPress={enviarSolicitacao}
              disabled={!mensagem.trim() || enviando}
            >
              {enviando ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <>
                  <Ionicons
                    name="send"
                    size={19}
                    color="#FFFFFF"
                  />

                  <Text style={estilos.botaoEnviarTexto}>
                    Enviar solicitação
                  </Text>
                </>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={estilos.botaoCancelar}
              onPress={fecharModal}
              disabled={enviando}
            >
              <Text style={estilos.botaoCancelarTexto}>
                Cancelar
              </Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const estilos = StyleSheet.create({
  botaoEnviado: {
    backgroundColor: '#4CAF50',
    opacity: 0.8,
  },
  modalFundo: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalCaixa: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    maxWidth: 450,
    borderRadius: 20,
    padding: 24,
  },
  modalCabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  modalIcone: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#E8F5E9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalTitulo: {
    fontSize: 23,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 10,
  },
  modalDescricao: {
    fontSize: 15,
    color: COLORS.textSecondary,
    lineHeight: 23,
    marginBottom: 22,
  },
  campoTitulo: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 10,
  },
  campoMensagem: {
    minHeight: 125,
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: COLORS.text,
    backgroundColor: '#FAFAFA',
  },
  contador: {
    textAlign: 'right',
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 7,
    marginBottom: 20,
  },
  botaoEnviar: {
    backgroundColor: COLORS.primary,
    paddingVertical: 15,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  botaoDesabilitado: {
    opacity: 0.5,
  },
  botaoEnviarTexto: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  botaoCancelar: {
    alignItems: 'center',
    paddingVertical: 15,
    marginTop: 5,
  },
  botaoCancelarTexto: {
    color: COLORS.textSecondary,
    fontSize: 15,
  },
});
