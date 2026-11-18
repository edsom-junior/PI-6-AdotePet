
import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  ActivityIndicator,
  RefreshControl
} from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { COLORS, globalStyles } from '../styles/theme';
import { animaisStyles as styles } from '../styles/appStyles';
import { listarAnimais, Pet } from '../services/api';

export default function AnimaisScreen() {
  const [animais, setAnimais] = useState<Pet[]>([]);
  const [pesquisa, setPesquisa] = useState('');
  const [categoria, setCategoria] = useState('Todos');
  const [carregando, setCarregando] = useState(true);
  const [atualizando, setAtualizando] = useState(false);
  const [erro, setErro] = useState('');

  const carregarAnimais = useCallback(async (
    atualizar = false
  ) => {
    if (atualizar) {
      setAtualizando(true);
    } else {
      setCarregando(true);
    }

    setErro('');

    try {
      const lista = await listarAnimais();
      setAnimais(lista);
    } catch (erro) {
      const mensagem = erro instanceof Error
        ? erro.message
        : 'Não foi possível carregar os animais.';

      setErro(mensagem);
    } finally {
      setCarregando(false);
      setAtualizando(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      carregarAnimais();
    }, [carregarAnimais])
  );

  const animaisFiltrados = animais.filter(animal => {
    const busca = pesquisa.trim().toLowerCase();
    const especie = animal.species.toLowerCase();

    let tipo = especie;

    if (especie === 'dog') {
      tipo = 'cachorro';
    } else if (especie === 'cat') {
      tipo = 'gato';
    }

    const combinaBusca =
      animal.name.toLowerCase().includes(busca) ||
      animal.city.toLowerCase().includes(busca) ||
      tipo.includes(busca);

    const combinaCategoria =
      categoria === 'Todos' || especie === categoria;

    return combinaBusca && combinaCategoria;
  });

  function abrirDetalhes(id: string) {
    router.push({
      pathname: '/detalhes',
      params: { id }
    });
  }

  function limparFiltros() {
    setPesquisa('');
    setCategoria('Todos');
  }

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
          <Text style={styles.marca}>
            ADOTEPET
          </Text>

          <Text style={styles.titulo}>
            Encontre seu amigo
          </Text>
        </View>

        <TouchableOpacity
          onPress={() => router.push('/perfil')}
        >
          <Ionicons
            name="person-circle-outline"
            size={35}
            color={COLORS.primary}
          />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.conteudo}
        keyboardShouldPersistTaps="handled"
        refreshControl={
          <RefreshControl
            refreshing={atualizando}
            onRefresh={() => carregarAnimais(true)}
            colors={[COLORS.primary]}
            tintColor={COLORS.primary}
          />
        }
      >
        <Text style={styles.subtitulo}>
          Conheça os animais que estão esperando
          por uma família e muito carinho.
        </Text>

        <View style={styles.busca}>
          <Ionicons
            name="search-outline"
            size={21}
            color={COLORS.textSecondary}
          />

          <TextInput
            style={styles.input}
            placeholder="Buscar animal ou cidade..."
            placeholderTextColor={COLORS.placeholder}
            value={pesquisa}
            onChangeText={setPesquisa}
          />

          {pesquisa.length > 0 && (
            <TouchableOpacity
              onPress={() => setPesquisa('')}
            >
              <Ionicons
                name="close-circle"
                size={20}
                color={COLORS.textSecondary}
              />
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.categorias}>
          {[
            { texto: 'Todos', valor: 'Todos' },
            { texto: 'Cães', valor: 'dog' },
            { texto: 'Gatos', valor: 'cat' }
          ].map(item => (
            <TouchableOpacity
              key={item.valor}
              style={[
                styles.categoria,
                categoria === item.valor && styles.ativo
              ]}
              onPress={() => setCategoria(item.valor)}
            >
              <Text
                style={[
                  styles.categoriaTexto,
                  categoria === item.valor &&
                    styles.categoriaTextoAtivo
                ]}
              >
                {item.texto}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.linha}>
          <Text style={styles.secao}>
            Animais disponíveis
          </Text>

          <Text style={styles.subtitulo}>
            {animaisFiltrados.length} encontrados
          </Text>
        </View>

        {carregando && (
          <ActivityIndicator
            size="large"
            color={COLORS.primary}
          />
        )}

        {erro !== '' && (
          <View style={styles.aviso}>
            <Ionicons
              name="alert-circle-outline"
              size={38}
              color={COLORS.primary}
            />

            <Text style={styles.subtitulo}>
              {erro}
            </Text>

            <TouchableOpacity
              onPress={() => carregarAnimais()}
            >
              <Text style={styles.link}>
                Tentar novamente
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {!carregando && !erro &&
          animaisFiltrados.map(animal => (
            <TouchableOpacity
              key={animal.id}
              style={styles.card}
              onPress={() => abrirDetalhes(animal.id)}
            >
              {animal.photoUrl ? (
                <Image
                  source={{ uri: animal.photoUrl }}
                  style={styles.foto}
                  resizeMode="contain"
                />
              ) : (
                <View
                  style={[
                    styles.foto,
                    styles.semFoto
                  ]}
                >
                  <Ionicons
                    name="paw"
                    size={38}
                    color={COLORS.primary}
                  />
                </View>
              )}

              <View style={styles.informacoes}>
                <Text style={styles.nome}>
                  {animal.name}
                </Text>

                <Text style={styles.subtitulo}>
                  {animal.species === 'dog'
                    ? 'Cachorro'
                    : animal.species === 'cat'
                      ? 'Gato'
                      : animal.species}
                </Text>

                <View style={styles.local}>
                  <Ionicons
                    name="location-outline"
                    size={14}
                    color={COLORS.textSecondary}
                  />

                  <Text
                    style={styles.subtitulo}
                    numberOfLines={1}
                  >
                    {animal.city}
                  </Text>
                </View>

                <View style={styles.local}>
                  <Text style={styles.link}>
                    Ver detalhes
                  </Text>

                  <Ionicons
                    name="arrow-forward"
                    size={17}
                    color={COLORS.primary}
                  />
                </View>
              </View>
            </TouchableOpacity>
          ))}

        {!carregando &&
          !erro &&
          animaisFiltrados.length === 0 && (
            <View style={styles.aviso}>
              <Ionicons
                name="search-outline"
                size={38}
                color={COLORS.textSecondary}
              />

              <Text style={styles.secao}>
                Nenhum animal encontrado
              </Text>

              <TouchableOpacity
                onPress={limparFiltros}
              >
                <Text style={styles.link}>
                  Limpar filtros
                </Text>
              </TouchableOpacity>
            </View>
          )}
      </ScrollView>
    </View>
  );
}
