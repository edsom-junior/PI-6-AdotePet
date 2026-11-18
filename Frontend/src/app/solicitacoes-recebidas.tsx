
import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Platform,
  Image,
  StyleSheet,
} from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { COLORS, globalStyles } from '../styles/theme';
import {
  listarSolicitacoesRecebidas,
  atualizarStatusSolicitacao,
  SolicitacaoAdocao,
} from '../services/api';

export default function SolicitacoesRecebidasScreen() {
  const [solicitacoes, setSolicitacoes] = useState<SolicitacaoAdocao[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [atualizandoId, setAtualizandoId] = useState<string | null>(null);
  const [erro, setErro] = useState('');

  const carregarSolicitacoes = useCallback(async () => {
    setCarregando(true);
    setErro('');

    try {
      const dados = await listarSolicitacoesRecebidas();
      setSolicitacoes(dados);
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : 'Não foi possível carregar as solicitações.'
      );
    } finally {
      setCarregando(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      carregarSolicitacoes();
    }, [carregarSolicitacoes])
  );

  function mostrarAviso(titulo: string, mensagem: string) {
    if (Platform.OS === 'web') {
      window.alert(`${titulo}: ${mensagem}`);
    } else {
      Alert.alert(titulo, mensagem);
    }
  }

  async function alterarStatus(
    id: string,
    status: 'ACCEPTED' | 'REJECTED'
  ) {
    setAtualizandoId(id);

    try {
      await atualizarStatusSolicitacao(id, status);

      setSolicitacoes(anteriores =>
        anteriores.map(item =>
          item.id === id ? { ...item, status } : item
        )
      );

      mostrarAviso(
        'Sucesso',
        status === 'ACCEPTED'
          ? 'Solicitação aceita com sucesso!'
          : 'Solicitação recusada com sucesso!'
      );
    } catch (error) {
      mostrarAviso(
        'Erro',
        error instanceof Error
          ? error.message
          : 'Não foi possível atualizar a solicitação.'
      );
    } finally {
      setAtualizandoId(null);
    }
  }

  function confirmarAlteracao(
    id: string,
    status: 'ACCEPTED' | 'REJECTED'
  ) {
    const acao = status === 'ACCEPTED' ? 'aceitar' : 'recusar';

    if (Platform.OS === 'web') {
      if (window.confirm(`Deseja realmente ${acao} esta solicitação?`)) {
        alterarStatus(id, status);
      }
    } else {
      Alert.alert(
        'Confirmar ação',
        `Deseja realmente ${acao} esta solicitação?`,
        [
          { text: 'Cancelar', style: 'cancel' },
          {
            text: 'Confirmar',
            onPress: () => alterarStatus(id, status),
          },
        ]
      );
    }
  }

  function textoStatus(status: string) {
    if (status === 'ACCEPTED') return 'Aceita';
    if (status === 'REJECTED') return 'Recusada';
    return 'Pendente';
  }

  function corStatus(status: string) {
    if (status === 'ACCEPTED') return COLORS.primary;
    if (status === 'REJECTED') return COLORS.danger;
    return '#B7791F';
  }

  return (
    <View style={globalStyles.container}>
      <View style={styles.cabecalho}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons
            name="arrow-back"
            size={25}
            color={COLORS.primary}
          />
        </TouchableOpacity>

        <Text style={styles.titulo}>
          Solicitações recebidas
        </Text>

        <TouchableOpacity onPress={carregarSolicitacoes}>
          <Ionicons
            name="refresh-outline"
            size={24}
            color={COLORS.primary}
          />
        </TouchableOpacity>
      </View>

      {carregando ? (
        <View style={styles.centro}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.textoAuxiliar}>
            Carregando solicitações...
          </Text>
        </View>
      ) : erro ? (
        <View style={styles.centro}>
          <Ionicons
            name="alert-circle-outline"
            size={55}
            color={COLORS.danger}
          />

          <Text style={styles.textoAuxiliar}>{erro}</Text>

          <TouchableOpacity
            style={styles.botaoAtualizar}
            onPress={carregarSolicitacoes}
          >
            <Text style={styles.textoBotao}>
              Tentar novamente
            </Text>
          </TouchableOpacity>
        </View>
      ) : solicitacoes.length === 0 ? (
        <View style={styles.centro}>
          <Ionicons
            name="mail-open-outline"
            size={65}
            color={COLORS.primary}
          />

          <Text style={styles.vazioTitulo}>
            Nenhuma solicitação recebida
          </Text>

          <Text style={styles.textoAuxiliar}>
            Quando alguém solicitar a adoção de um animal
            da sua ONG, a solicitação aparecerá aqui.
          </Text>
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.conteudo}>
          <Text style={styles.resumo}>
            {solicitacoes.length} solicitação(ões) recebida(s)
          </Text>

          {solicitacoes.map(solicitacao => (
            <View key={solicitacao.id} style={styles.card}>
              <View style={styles.animal}>
                {solicitacao.pet?.photoUrl ? (
                  <Image
                    source={{ uri: solicitacao.pet.photoUrl }}
                    style={styles.foto}
                    resizeMode="contain"
                  />
                ) : (
                  <View style={styles.fotoVazia}>
                    <Ionicons
                      name="paw"
                      size={30}
                      color={COLORS.primary}
                    />
                  </View>
                )}

                <View style={styles.animalInfo}>
                  <Text style={styles.nomeAnimal}>
                    {solicitacao.pet?.name || 'Animal'}
                  </Text>

                  <Text style={styles.cidade}>
                    {solicitacao.pet?.city || 'Cidade não informada'}
                  </Text>
                </View>
              </View>

              <View style={styles.divisor} />

              <Text style={styles.rotulo}>
                Interessado na adoção
              </Text>
              <Text style={styles.valor}>
                {solicitacao.user?.name || 'Não informado'}
              </Text>

              <Text style={styles.rotulo}>E-mail</Text>
              <Text style={styles.valor}>
                {solicitacao.user?.email || 'Não informado'}
              </Text>

              <Text style={styles.rotulo}>Mensagem</Text>
              <Text style={styles.mensagem}>
                {solicitacao.message}
              </Text>

              <Text style={styles.rotulo}>
                Data da solicitação
              </Text>
              <Text style={styles.valor}>
                {new Date(
                  solicitacao.createdAt
                ).toLocaleDateString('pt-BR')}
              </Text>

              <View style={styles.statusLinha}>
                <Text style={styles.rotulo}>Status:</Text>

                <Text
                  style={[
                    styles.status,
                    { color: corStatus(solicitacao.status) },
                  ]}
                >
                  {textoStatus(solicitacao.status)}
                </Text>
              </View>

              {solicitacao.status === 'PENDING' && (
                <View style={styles.botoes}>
                  <TouchableOpacity
                    style={[styles.botao, styles.botaoAceitar]}
                    disabled={atualizandoId !== null}
                    onPress={() =>
                      confirmarAlteracao(solicitacao.id, 'ACCEPTED')
                    }
                  >
                    {atualizandoId === solicitacao.id ? (
                      <ActivityIndicator color="#FFFFFF" />
                    ) : (
                      <>
                        <Ionicons
                          name="checkmark-circle-outline"
                          size={19}
                          color="#FFFFFF"
                        />
                        <Text style={styles.textoBotao}>
                          Aceitar
                        </Text>
                      </>
                    )}
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.botao, styles.botaoRecusar]}
                    disabled={atualizandoId !== null}
                    onPress={() =>
                      confirmarAlteracao(solicitacao.id, 'REJECTED')
                    }
                  >
                    <Ionicons
                      name="close-circle-outline"
                      size={19}
                      color="#FFFFFF"
                    />
                    <Text style={styles.textoBotao}>
                      Recusar
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  cabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 18,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  titulo: {
    fontSize: 19,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  centro: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
  },
  textoAuxiliar: {
    fontSize: 15,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 23,
  },
  vazioTitulo: {
    fontSize: 19,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginTop: 15,
    textAlign: 'center',
  },
  conteudo: {
    padding: 18,
    paddingBottom: 35,
  },
  resumo: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },
  animal: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  foto: {
    width: 75,
    height: 75,
    borderRadius: 12,
  },
  fotoVazia: {
    width: 75,
    height: 75,
    borderRadius: 12,
    backgroundColor: '#EAF5EA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  animalInfo: {
    flex: 1,
    marginLeft: 14,
  },
  nomeAnimal: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  cidade: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 5,
  },
  divisor: {
    height: 1,
    backgroundColor: '#EEEEEE',
    marginVertical: 15,
  },
  rotulo: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.textSecondary,
    marginTop: 10,
    marginBottom: 4,
  },
  valor: {
    fontSize: 15,
    color: COLORS.text,
  },
  mensagem: {
    fontSize: 15,
    color: COLORS.text,
    lineHeight: 22,
  },
  statusLinha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 10,
  },
  status: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 10,
  },
  botoes: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 20,
  },
  botao: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  botaoAceitar: {
    backgroundColor: COLORS.primary,
  },
  botaoRecusar: {
    backgroundColor: COLORS.danger,
  },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  botaoAtualizar: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 22,
    paddingVertical: 13,
    borderRadius: 10,
    marginTop: 20,
  },
});
