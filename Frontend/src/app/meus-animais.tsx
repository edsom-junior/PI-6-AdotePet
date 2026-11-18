
import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  Alert,
  RefreshControl,
  Platform,
} from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import {
  Pet,
  listarMeusAnimais,
  excluirAnimal,
} from '../services/api';

import {
  COLORS,
  globalStyles,
} from '../styles/theme';

import {
  meusAnimaisStyles as styles,
} from '../styles/appStyles';

export default function MeusAnimaisScreen() {
  const [animais, setAnimais] = useState<Pet[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [excluindoId, setExcluindoId] = useState<string | null>(null);
  const [erro, setErro] = useState('');

  const avisar = (titulo: string, mensagem: string) => {
    if (Platform.OS === 'web') {
      window.alert(`${titulo}: ${mensagem}`);
    } else {
      Alert.alert(titulo, mensagem);
    }
  };

  const carregarAnimais = useCallback(async () => {
    setCarregando(true);
    setErro('');

    try {
      const resultado = await listarMeusAnimais();
      setAnimais(resultado);
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : 'Não foi possível carregar seus animais.'
      );
    } finally {
      setCarregando(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      carregarAnimais();
    }, [carregarAnimais])
  );

  const removerAnimal = async (id: string) => {
    if (excluindoId) return;

    setExcluindoId(id);

    try {
      await excluirAnimal(id);

      setAnimais(anteriores =>
        anteriores.filter(animal => animal.id !== id)
      );

      avisar('Sucesso', 'Animal excluído com sucesso!');
    } catch (error) {
      avisar(
        'Erro ao excluir',
        error instanceof Error
          ? error.message
          : 'Não foi possível excluir o animal.'
      );
    } finally {
      setExcluindoId(null);
    }
  };

  const confirmarExclusao = (animal: Pet) => {
    if (excluindoId) return;

    if (Platform.OS === 'web') {
      const confirmou = window.confirm(
        `Deseja realmente excluir ${animal.name}?`
      );

      if (confirmou) {
        removerAnimal(animal.id);
      }

      return;
    }

    Alert.alert(
      'Excluir animal',
      `Deseja realmente excluir ${animal.name}?`,
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: () => removerAnimal(animal.id),
        },
      ]
    );
  };

  return (
    <View style={globalStyles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons
            name="arrow-back"
            size={25}
            color={COLORS.primary}
          />
        </TouchableOpacity>

        <View style={styles.headerTexto}>
          <Text style={styles.marca}>ADOTEPET</Text>
          <Text style={styles.titulo}>
            Meus animais cadastrados
          </Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.conteudo}
        refreshControl={
          <RefreshControl
            refreshing={carregando}
            onRefresh={carregarAnimais}
            colors={[COLORS.primary]}
          />
        }
      >
        <Text style={styles.subtitulo}>
          Gerencie os animais cadastrados pela sua ONG.
        </Text>

        <View style={styles.linha}>
          <Text style={styles.secao}>Seus animais</Text>

          <Text style={styles.contador}>
            {animais.length} cadastrados
          </Text>
        </View>

        {carregando && animais.length === 0 && (
          <View style={styles.aviso}>
            <ActivityIndicator
              size="large"
              color={COLORS.primary}
            />

            <Text style={styles.mensagem}>
              Carregando animais...
            </Text>
          </View>
        )}

        {!!erro && (
          <View style={styles.aviso}>
            <Ionicons
              name="alert-circle-outline"
              size={42}
              color={COLORS.primary}
            />

            <Text style={styles.mensagem}>{erro}</Text>

            <TouchableOpacity
              style={styles.botao}
              onPress={carregarAnimais}
            >
              <Text style={styles.botaoTexto}>
                Tentar novamente
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {!carregando && !erro && animais.length === 0 && (
          <View style={styles.aviso}>
            <Ionicons
              name="paw-outline"
              size={55}
              color={COLORS.primary}
            />

            <Text style={styles.vazioTitulo}>
              Nenhum animal cadastrado
            </Text>

            <Text style={styles.mensagem}>
              Os animais cadastrados pela sua ONG
              aparecerão aqui.
            </Text>
          </View>
        )}

        {!erro &&
          animais.map(animal => (
            <View key={animal.id} style={styles.card}>
              {animal.photoUrl ? (
                <Image
                  source={{ uri: animal.photoUrl }}
                  style={styles.foto}
                />
              ) : (
                <View style={[styles.foto, styles.semFoto]}>
                  <Ionicons
                    name="paw"
                    size={35}
                    color={COLORS.primary}
                  />
                </View>
              )}

              <View style={styles.informacoes}>
                <Text style={styles.nome}>
                  {animal.name}
                </Text>

                <Text style={styles.especie}>
                  {animal.species === 'dog'
                    ? 'Cachorro'
                    : animal.species === 'cat'
                    ? 'Gato'
                    : animal.species}
                </Text>

                <View style={styles.local}>
                  <Ionicons
                    name="location-outline"
                    size={15}
                    color={COLORS.textSecondary}
                  />

                  <Text style={styles.cidade}>
                    {animal.city}
                  </Text>
                </View>

                <View style={styles.acoes}>
                  <TouchableOpacity
                    style={styles.detalhes}
                    onPress={() =>
                      router.push({
                        pathname: '/detalhes',
                        params: { id: animal.id },
                      })
                    }
                  >
                    <Text style={styles.detalhesTexto}>
                      Ver detalhes
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.excluir}
                    disabled={excluindoId !== null}
                    onPress={() =>
                      confirmarExclusao(animal)
                    }
                  >
                    {excluindoId === animal.id ? (
                      <ActivityIndicator
                        size="small"
                        color="#D32F2F"
                      />
                    ) : (
                      <Ionicons
                        name="trash-outline"
                        size={20}
                        color="#D32F2F"
                      />
                    )}
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
      </ScrollView>
    </View>
  );
}
