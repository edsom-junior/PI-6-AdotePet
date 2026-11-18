
import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
  ActivityIndicator,
  RefreshControl,
  Platform
} from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { COLORS, globalStyles } from '../styles/theme';
import { homeStyles as styles } from '../styles/appStyles';
import { listarAnimais, Pet, obterUsuario, Role } from '../services/api';

export default function HomeScreen() {
  const [animais, setAnimais] = useState<Pet[]>([]);
  const [pesquisa, setPesquisa] = useState('');
  const [categoria, setCategoria] = useState('Todos');
  const [perfil, setPerfil] = useState<Role | null>(null);
  const [carregando, setCarregando] = useState(true);

  function mostrarErro(mensagem: string) {
    if (Platform.OS === 'web') {
      window.alert(mensagem);
    } else {
      Alert.alert('Erro', mensagem);
    }
  }

  const carregarAnimais = useCallback(async () => {
    setCarregando(true);

    try {
      const [lista, usuario] = await Promise.all([
        listarAnimais(),
        obterUsuario()
      ]);

      setAnimais(lista);
      setPerfil(usuario?.role ?? null);
    } catch (erro) {
      const mensagem = erro instanceof Error
        ? erro.message
        : 'Não foi possível carregar os animais.';

      mostrarErro(mensagem);
    } finally {
      setCarregando(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      carregarAnimais();
    }, [carregarAnimais])
  );

  const animaisFiltrados = animais.filter(animal => {
    const busca = pesquisa.toLowerCase().trim();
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

  return (
    <View style={globalStyles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        refreshControl={
          <RefreshControl
            refreshing={carregando}
            onRefresh={carregarAnimais}
          />
        }
      >
        <View style={styles.header}>
          <View style={styles.headerTexto}>
            <Text style={styles.marca}>ADOTEPET</Text>

            <Text style={styles.titulo}>
              Encontre seu novo melhor amigo.
            </Text>

            <Text style={styles.subtitulo}>
              Uma nova história pode começar com um encontro.
            </Text>
          </View>

          <TouchableOpacity onPress={() => router.push('/perfil')}>
            <Ionicons
              name="person-circle-outline"
              size={42}
              color={COLORS.primary}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.busca}>
          <Ionicons
            name="search-outline"
            size={21}
            color={COLORS.textSecondary}
          />

          <TextInput
            style={styles.input}
            placeholder="Buscar por nome, espécie ou cidade"
            placeholderTextColor={COLORS.placeholder}
            value={pesquisa}
            onChangeText={setPesquisa}
          />

          {pesquisa.length > 0 && (
            <TouchableOpacity onPress={() => setPesquisa('')}>
              <Ionicons
                name="close-circle"
                size={20}
                color={COLORS.textSecondary}
              />
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.banner}>
          <Text style={styles.bannerLabel}>
            ADOÇÃO RESPONSÁVEL
          </Text>

          <Text style={styles.bannerTitulo}>
            Todo animal merece um lar cheio de carinho.
          </Text>

          <Text style={styles.subtitulo}>
            Conheça os animais disponíveis e encontre
            seu novo companheiro.
          </Text>

          <TouchableOpacity
            style={styles.bannerBotao}
            onPress={() => router.push('/animais')}
          >
            <Text style={styles.link}>
              Explorar animais →
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.secao}>
          O que você procura?
        </Text>

        <View style={styles.categorias}>
          {[
            { nome: 'Todos', valor: 'Todos' },
            { nome: 'Cães', valor: 'dog' },
            { nome: 'Gatos', valor: 'cat' }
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
                  categoria === item.valor && styles.categoriaTextoAtivo
                ]}
              >
                {item.nome}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.linha}>
          <View>
            <Text style={styles.secao}>
              À espera de um lar
            </Text>

            <Text style={styles.subtitulo}>
              {animaisFiltrados.length} animais encontrados
            </Text>
          </View>

          <TouchableOpacity onPress={() => router.push('/animais')}>
            <Text style={styles.link}>Ver todos</Text>
          </TouchableOpacity>
        </View>

        {carregando && animais.length === 0 ? (
          <ActivityIndicator
            size="large"
            color={COLORS.primary}
          />
        ) : (
          <View style={styles.grade}>
            {animaisFiltrados.map(animal => (
              <TouchableOpacity
                key={animal.id}
                style={styles.card}
                onPress={() => abrirDetalhes(animal.id)}
              >
                {animal.photoUrl ? (
                  <Image
                    source={{ uri: animal.photoUrl }}
                    style={styles.foto}
                  />
                ) : (
                  <View style={[styles.foto, styles.semFoto]}>
                    <Ionicons
                      name="paw"
                      size={42}
                      color={COLORS.primary}
                    />
                  </View>
                )}

                <View style={styles.cardConteudo}>
                  <Text style={styles.nome}>
                    {animal.name}
                  </Text>

                  <Text style={styles.info}>
                    {animal.species === 'dog'
                      ? 'Cachorro'
                      : animal.species === 'cat'
                        ? 'Gato'
                        : animal.species}
                  </Text>

                  <Text style={styles.info} numberOfLines={1}>
                    📍 {animal.city}
                  </Text>

                  <View style={styles.linha}>
                    <Text style={styles.link}>
                      Conhecer
                    </Text>

                    <Ionicons
                      name="arrow-forward-circle"
                      size={24}
                      color={COLORS.primary}
                    />
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {!carregando && animaisFiltrados.length === 0 && (
          <Text style={styles.vazio}>
            Nenhum animal encontrado.
          </Text>
        )}

        <Text style={styles.rodape}>
          Adote com responsabilidade. Transforme uma vida.
        </Text>
      </ScrollView>

      <View style={styles.menu}>
        <TouchableOpacity style={styles.menuItem}>
          <Ionicons
            name="home"
            size={24}
            color={COLORS.primary}
          />
          <Text style={styles.link}>Início</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => router.push('/animais')}
        >
          <Ionicons
            name="paw-outline"
            size={24}
            color={COLORS.textSecondary}
          />
          <Text style={styles.info}>Animais</Text>
        </TouchableOpacity>

        {perfil === 'SHELTER' && (
          <TouchableOpacity
            style={styles.adicionar}
            onPress={() => router.push('/cadastrar-animal')}
          >
            <Ionicons
              name="add"
              size={28}
              color={COLORS.white}
            />
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => router.push('/perfil')}
        >
          <Ionicons
            name="person-outline"
            size={24}
            color={COLORS.textSecondary}
          />
          <Text style={styles.info}>Perfil</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
