
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
  Platform
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { fazerLogin } from '../services/api';
import { COLORS, globalStyles } from '../styles/theme';
import { loginStyles as styles } from '../styles/appStyles';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [carregando, setCarregando] = useState(false);

  function mostrarAviso(titulo: string, mensagem: string) {
    if (Platform.OS === 'web') {
      window.alert(`${titulo}: ${mensagem}`);
    } else {
      Alert.alert(titulo, mensagem);
    }
  }

  async function entrar() {
    if (!email.trim() || !senha) {
      mostrarAviso('Atenção', 'Preencha o e-mail e a senha.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      mostrarAviso('Atenção', 'Digite um e-mail válido.');
      return;
    }

    setCarregando(true);

    try {
      await fazerLogin(email.trim(), senha);
      router.replace('/home');
    } catch (erro) {
      const mensagem = erro instanceof Error
        ? erro.message
        : 'Não foi possível entrar.';

      mostrarAviso('Erro no login', mensagem);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <ScrollView
      style={globalStyles.container}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.logo}>
        <Ionicons
          name="paw"
          size={48}
          color={COLORS.primary}
        />

        <Text style={styles.nome}>AdotePet</Text>
        <Text style={styles.subtitulo}>
          Amor que transforma vidas
        </Text>
      </View>

      <Text style={styles.titulo}>
        Bem-vindo de volta!
      </Text>

      <Text style={styles.descricao}>
        Entre na sua conta e encontre um novo amigo
        para fazer parte da sua família.
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitulo}>
          Acesse sua conta
        </Text>

        <Text style={styles.label}>E-mail</Text>

        <View style={styles.campo}>
          <Ionicons
            name="mail-outline"
            size={21}
            color={COLORS.textSecondary}
          />

          <TextInput
            style={styles.input}
            placeholder="Digite seu e-mail"
            placeholderTextColor={COLORS.placeholder}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>

        <Text style={styles.label}>Senha</Text>

        <View style={styles.campo}>
          <Ionicons
            name="lock-closed-outline"
            size={21}
            color={COLORS.textSecondary}
          />

          <TextInput
            style={styles.input}
            placeholder="Digite sua senha"
            placeholderTextColor={COLORS.placeholder}
            value={senha}
            onChangeText={setSenha}
            secureTextEntry={!mostrarSenha}
          />

          <TouchableOpacity
            onPress={() => setMostrarSenha(!mostrarSenha)}
          >
            <Ionicons
              name={mostrarSenha ? 'eye-off-outline' : 'eye-outline'}
              size={22}
              color={COLORS.textSecondary}
            />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.esqueci}
          onPress={() =>
            mostrarAviso(
              'Recuperar senha',
              'Funcionalidade ainda não disponível.'
            )
          }
        >
          <Text style={styles.link}>
            Esqueceu sua senha?
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.botao,
            carregando && styles.botaoDesabilitado
          ]}
          onPress={entrar}
          disabled={carregando}
        >
          {carregando ? (
            <ActivityIndicator color={COLORS.white} />
          ) : (
            <>
              <Text style={styles.botaoTexto}>Entrar</Text>
              <Ionicons
                name="arrow-forward"
                size={21}
                color={COLORS.white}
              />
            </>
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.cadastro}>
        <Text style={styles.textoSecundario}>
          Ainda não possui uma conta?
        </Text>

        <TouchableOpacity
          onPress={() => router.push('/cadastro')}
        >
          <Text style={styles.link}>Criar conta</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.rodape}>
        <Ionicons
          name="heart-outline"
          size={17}
          color={COLORS.primary}
        />

        <Text style={styles.textoSecundario}>
          Um lar para cada patinha
        </Text>
      </View>
    </ScrollView>
  );
}
