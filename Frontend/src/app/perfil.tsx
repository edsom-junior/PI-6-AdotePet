
import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Platform
} from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { COLORS, globalStyles } from '../styles/theme';
import { perfilStyles as styles } from '../styles/appStyles';
import { obterUsuario, sairDaConta, Usuario } from '../services/api';

type Icone = React.ComponentProps<typeof Ionicons>['name'];

export default function PerfilScreen() {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [carregando, setCarregando] = useState(true);

  function mostrarAviso(titulo: string, mensagem: string) {
    if (Platform.OS === 'web') {
      window.alert(`${titulo}: ${mensagem}`);
    } else {
      Alert.alert(titulo, mensagem);
    }
  }

  useFocusEffect(
    useCallback(() => {
      let ativo = true;

      async function carregarPerfil() {
        setCarregando(true);

        try {
          const dados = await obterUsuario();

          if (ativo) {
            setUsuario(dados);
          }
        } catch {
          if (ativo) {
            mostrarAviso('Erro', 'Não foi possível carregar o perfil.');
          }
        } finally {
          if (ativo) {
            setCarregando(false);
          }
        }
      }

      carregarPerfil();

      return () => {
        ativo = false;
      };
    }, [])
  );

  function recursoFuturo(titulo: string) {
    mostrarAviso(
      titulo,
      'Essa funcionalidade estará disponível em uma próxima versão.'
    );
  }

  async function sair() {
    try {
      await sairDaConta();
      router.replace('/');
    } catch {
      mostrarAviso('Erro', 'Não foi possível sair da conta.');
    }
  }

  function confirmarSaida() {
    if (Platform.OS === 'web') {
      const confirmou = window.confirm(
        'Deseja realmente sair do AdotePet?'
      );

      if (confirmou) {
        sair();
      }
    } else {
      Alert.alert(
        'Sair da conta',
        'Deseja realmente sair do AdotePet?',
        [
          { text: 'Cancelar', style: 'cancel' },
          {
            text: 'Sair',
            style: 'destructive',
            onPress: sair
          }
        ]
      );
    }
  }

  function linhaInformacao(
    icone: Icone,
    titulo: string,
    valor: string
  ) {
    return (
      <View style={styles.linha}>
        <View style={styles.icone}>
          <Ionicons
            name={icone}
            size={20}
            color={COLORS.primary}
          />
        </View>

        <View style={styles.informacaoTexto}>
          <Text style={styles.rotulo}>{titulo}</Text>
          <Text style={styles.valor}>{valor}</Text>
        </View>
      </View>
    );
  }

  function opcaoMenu(icone: Icone, titulo: string) {
    return (
      <TouchableOpacity
        style={styles.linha}
        onPress={() => {
          if (
            titulo === 'Meus animais cadastrados' &&
            usuario?.role === 'SHELTER'
          ) {
            router.push('/meus-animais');
          } else if (
            titulo === 'Solicitações recebidas' &&
            usuario?.role === 'SHELTER'
          ) {
            router.push('/solicitacoes-recebidas');
          } else {
            recursoFuturo(titulo);
          }
        }}
      >
        <View style={styles.icone}>
          <Ionicons
            name={icone}
            size={21}
            color={COLORS.primary}
          />
        </View>

        <Text style={styles.menuTexto}>{titulo}</Text>

        <Ionicons
          name="chevron-forward"
          size={20}
          color={COLORS.textSecondary}
        />
      </TouchableOpacity>
    );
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

        <Text style={styles.cabecalhoTitulo}>
          Meu perfil
        </Text>

        <View style={styles.espacoCabecalho} />
      </View>

      {carregando ? (
        <ActivityIndicator
          size="large"
          color={COLORS.primary}
          style={styles.carregamento}
        />
      ) : !usuario ? (
        <View style={styles.semUsuario}>
          <Ionicons
            name="person-circle-outline"
            size={60}
            color={COLORS.primary}
          />

          <Text style={styles.secao}>
            Você não está conectado.
          </Text>

          <TouchableOpacity
            style={styles.botaoEntrar}
            onPress={() => router.replace('/')}
          >
            <Text style={styles.botaoEntrarTexto}>
              Fazer login
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.conteudo}>
          <View style={styles.perfil}>
            <View style={styles.avatar}>
              <Ionicons
                name="person"
                size={51}
                color={COLORS.primary}
              />
            </View>

            <Text style={styles.nome}>
              {usuario.name}
            </Text>

            <View style={styles.etiqueta}>
              <Ionicons
                name="paw"
                size={14}
                color={COLORS.primary}
              />

              <Text style={styles.etiquetaTexto}>
                {usuario.role === 'SHELTER'
                  ? 'Abrigo AdotePet'
                  : 'Adotante AdotePet'}
              </Text>
            </View>

            <Text style={styles.subtitulo}>
              Juntos podemos transformar a vida de muitos animais.
            </Text>
          </View>

          <Text style={styles.secao}>
            Informações pessoais
          </Text>

          <View style={styles.caixa}>
            {linhaInformacao(
              'person-outline',
              'Nome',
              usuario.name
            )}

            <View style={styles.divisor} />

            {linhaInformacao(
              'mail-outline',
              'E-mail',
              usuario.email
            )}

            <View style={styles.divisor} />

            {linhaInformacao(
              'people-outline',
              'Tipo de conta',
              usuario.role === 'SHELTER' ? 'Abrigo' : 'Adotante'
            )}
          </View>

          <Text style={styles.secao}>
            Minha conta
          </Text>

          <View style={styles.caixa}>
            {usuario.role === 'SHELTER' ? (
              <>
                {opcaoMenu(
                  'paw-outline',
                  'Meus animais cadastrados'
                )}

                <View style={styles.divisor} />

                {opcaoMenu(
                  'heart-outline',
                  'Solicitações recebidas'
                )}
              </>
            ) : (
              opcaoMenu(
                'heart-outline',
                'Minhas solicitações'
              )
            )}
          </View>

          <TouchableOpacity
            style={styles.sair}
            onPress={confirmarSaida}
          >
            <Ionicons
              name="log-out-outline"
              size={21}
              color={COLORS.danger}
            />

            <Text style={styles.sairTexto}>
              Sair da conta
            </Text>
          </TouchableOpacity>

          <View style={styles.rodape}>
            <Ionicons
              name="paw"
              size={17}
              color={COLORS.primary}
            />

            <Text style={styles.rodapeTexto}>
              AdotePet • Amor que transforma vidas
            </Text>
          </View>
        </ScrollView>
      )}
    </View>
  );
}
