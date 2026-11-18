
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Image
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';

import { COLORS, globalStyles } from '../styles/theme';
import { cadastrarAnimalStyles as styles } from '../styles/appStyles';
import {
  cadastrarAnimal,
  obterUsuario,
  FotoAnimal
} from '../services/api';

type Especie = 'dog' | 'cat';

export default function CadastrarAnimalScreen() {
  const [nome, setNome] = useState('');
  const [especie, setEspecie] = useState<Especie | ''>('');
  const [cidade, setCidade] = useState('');
  const [descricao, setDescricao] = useState('');
  const [foto, setFoto] = useState<FotoAnimal | null>(null);
  const [carregando, setCarregando] = useState(false);
  const [verificando, setVerificando] = useState(true);
  const [autorizado, setAutorizado] = useState(false);

  useEffect(() => {
    let ativo = true;

    async function verificarPerfil() {
      try {
        const usuario = await obterUsuario();

        if (ativo) {
          setAutorizado(usuario?.role === 'SHELTER');
        }
      } catch {
        if (ativo) {
          setAutorizado(false);
        }
      } finally {
        if (ativo) {
          setVerificando(false);
        }
      }
    }

    verificarPerfil();

    return () => {
      ativo = false;
    };
  }, []);

  function mostrarAviso(titulo: string, mensagem: string) {
    if (Platform.OS === 'web') {
      window.alert(`${titulo}: ${mensagem}`);
    } else {
      Alert.alert(titulo, mensagem);
    }
  }

  async function selecionarFoto() {
    try {
      const resultado = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: false,
        quality: 1
      });

      if (resultado.canceled || !resultado.assets.length) {
        return;
      }

      const imagem = resultado.assets[0];

      if (imagem.fileSize && imagem.fileSize > 5 * 1024 * 1024) {
        mostrarAviso(
          'Imagem muito grande',
          'Selecione uma foto com até 5 MB.'
        );
        return;
      }

      setFoto({
        uri: imagem.uri,
        name: imagem.fileName || 'animal.jpg',
        type: imagem.mimeType || 'image/jpeg'
      });
    } catch {
      mostrarAviso(
        'Erro',
        'Não foi possível selecionar a foto.'
      );
    }
  }

  async function salvarAnimal() {
    if (carregando) return;

    if (!nome.trim() || !especie || !cidade.trim()) {
      mostrarAviso(
        'Atenção',
        'Preencha nome, espécie e cidade.'
      );
      return;
    }

    setCarregando(true);

    try {
      await cadastrarAnimal(
        {
          name: nome.trim(),
          species: especie,
          city: cidade.trim(),
          description: descricao.trim()
        },
        foto || undefined
      );

      if (Platform.OS === 'web') {
        window.alert(
          `${nome.trim()} foi cadastrado com sucesso!`
        );
        router.replace('/home');
      } else {
        Alert.alert(
          'Animal cadastrado!',
          `${nome.trim()} foi cadastrado com sucesso.`,
          [
            {
              text: 'OK',
              onPress: () => router.replace('/home')
            }
          ]
        );
      }
    } catch (erro) {
      const mensagem = erro instanceof Error
        ? erro.message
        : 'Não foi possível cadastrar o animal.';

      mostrarAviso('Erro no cadastro', mensagem);
    } finally {
      setCarregando(false);
    }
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
          Cadastrar animal
        </Text>

        <View style={styles.espacoCabecalho} />
      </View>

      {verificando ? (
        <ActivityIndicator
          size="large"
          color={COLORS.primary}
          style={styles.carregamento}
        />
      ) : !autorizado ? (
        <View style={styles.bloqueio}>
          <Ionicons
            name="lock-closed-outline"
            size={45}
            color={COLORS.primary}
          />

          <Text style={styles.titulo}>
            Acesso restrito
          </Text>

          <Text style={styles.subtitulo}>
            Apenas contas cadastradas como Abrigo
            podem cadastrar animais para adoção.
          </Text>

          <TouchableOpacity
            style={styles.botao}
            onPress={() => router.replace('/home')}
          >
            <Text style={styles.botaoTexto}>
              Voltar ao início
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <KeyboardAvoidingView
          style={styles.areaFormulario}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            contentContainerStyle={styles.conteudo}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.introducao}>
              <View style={styles.icone}>
                <Ionicons
                  name="paw"
                  size={30}
                  color={COLORS.primary}
                />
              </View>

              <Text style={styles.titulo}>
                Um novo amigo
              </Text>

              <Text style={styles.subtitulo}>
                Compartilhe as informações do animal
                e ajude-o a encontrar um lar cheio de amor.
              </Text>
            </View>

            <Text style={styles.secao}>
              Informações básicas
            </Text>

            <Text style={styles.label}>
              Nome do animal
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Ex: Thor"
              placeholderTextColor={COLORS.placeholder}
              value={nome}
              onChangeText={setNome}
              autoCapitalize="words"
            />

            <Text style={styles.label}>
              Espécie
            </Text>

            <View style={styles.opcoes}>
              <TouchableOpacity
                style={[
                  styles.opcao,
                  especie === 'dog' && styles.selecionada
                ]}
                onPress={() => setEspecie('dog')}
              >
                <Text
                  style={[
                    styles.opcaoTexto,
                    especie === 'dog' && styles.textoSelecionado
                  ]}
                >
                  Cachorro
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.opcao,
                  especie === 'cat' && styles.selecionada
                ]}
                onPress={() => setEspecie('cat')}
              >
                <Text
                  style={[
                    styles.opcaoTexto,
                    especie === 'cat' && styles.textoSelecionado
                  ]}
                >
                  Gato
                </Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.secao}>
              Localização
            </Text>

            <Text style={styles.label}>
              Cidade
            </Text>

            <View style={styles.campoLocal}>
              <Ionicons
                name="location-outline"
                size={21}
                color={COLORS.primary}
              />

              <TextInput
                style={styles.inputLocal}
                placeholder="Ex: Erechim"
                placeholderTextColor={COLORS.placeholder}
                value={cidade}
                onChangeText={setCidade}
              />
            </View>

            <Text style={styles.secao}>
              Foto do animal
            </Text>

            <TouchableOpacity
              style={styles.botaoFoto}
              onPress={selecionarFoto}
              disabled={carregando}
            >
              <Ionicons
                name="camera-outline"
                size={24}
                color={COLORS.primary}
              />

              <Text style={styles.textoFoto}>
                {foto ? 'Trocar foto' : 'Selecionar foto'}
              </Text>
            </TouchableOpacity>

            {foto && (
              <Image
                source={{ uri: foto.uri }}
                style={styles.fotoSelecionada}
                resizeMode="contain"
              />
            )}

            <Text style={styles.secao}>
              Sobre o animal
            </Text>

            <Text style={styles.label}>
              Descrição (opcional)
            </Text>

            <TextInput
              style={[styles.input, styles.areaTexto]}
              placeholder="Conte sobre a personalidade, os hábitos e os cuidados necessários..."
              placeholderTextColor={COLORS.placeholder}
              multiline
              numberOfLines={5}
              textAlignVertical="top"
              value={descricao}
              onChangeText={setDescricao}
            />

            <View style={styles.aviso}>
              <Ionicons
                name="information-circle-outline"
                size={23}
                color={COLORS.primary}
              />

              <Text style={styles.avisoTexto}>
                Informe dados verdadeiros sobre o animal.
                Selecione uma foto de até 5 MB.
              </Text>
            </View>

            <TouchableOpacity
              style={[
                styles.botao,
                carregando && styles.botaoDesabilitado
              ]}
              onPress={salvarAnimal}
              disabled={carregando}
            >
              {carregando ? (
                <ActivityIndicator color={COLORS.white} />
              ) : (
                <>
                  <Ionicons
                    name="paw"
                    size={20}
                    color={COLORS.white}
                  />

                  <Text style={styles.botaoTexto}>
                    Cadastrar animal
                  </Text>

                  <Ionicons
                    name="arrow-forward"
                    size={19}
                    color={COLORS.white}
                  />
                </>
              )}
            </TouchableOpacity>
          </ScrollView>
        </KeyboardAvoidingView>
      )}
    </View>
  );
}
