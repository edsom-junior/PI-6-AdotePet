
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { COLORS, globalStyles } from '../styles/theme';
import { cadastroStyles as styles } from '../styles/appStyles';
import { cadastrarUsuario, Role } from '../services/api';

export default function CadastroScreen() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmar, setConfirmar] = useState('');
  const [perfil, setPerfil] = useState<Role>('ADOPTER');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [carregando, setCarregando] = useState(false);

  function mostrarAviso(titulo: string, mensagem: string) {
    if (Platform.OS === 'web') {
      window.alert(`${titulo}: ${mensagem}`);
    } else {
      Alert.alert(titulo, mensagem);
    }
  }

  async function criarConta() {
    if (!nome.trim() || !email.trim() || !senha || !confirmar) {
      mostrarAviso('Atenção', 'Preencha todos os campos.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      mostrarAviso('Atenção', 'Digite um e-mail válido.');
      return;
    }

    if (senha.length < 6) {
      mostrarAviso('Atenção', 'A senha deve ter pelo menos 6 caracteres.');
      return;
    }

    if (senha !== confirmar) {
      mostrarAviso('Atenção', 'As senhas não são iguais.');
      return;
    }

    setCarregando(true);

    try {
      await cadastrarUsuario({
        name: nome.trim(),
        email: email.trim().toLowerCase(),
        password: senha,
        role: perfil
      });

      if (Platform.OS === 'web') {
        window.alert('Cadastro realizado! Faça login para continuar.');
        router.replace('/');
      } else {
        Alert.alert(
          'Cadastro realizado!',
          'Sua conta foi criada. Faça login para continuar.',
          [
            {
              text: 'Entrar',
              onPress: () => router.replace('/')
            }
          ]
        );
      }
    } catch (erro) {
      const mensagem = erro instanceof Error
        ? erro.message
        : 'Tente novamente.';

      mostrarAviso('Erro no cadastro', mensagem);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={globalStyles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons
            name="arrow-back"
            size={25}
            color={COLORS.primary}
          />
        </TouchableOpacity>

        <View style={styles.logo}>
          <Ionicons
            name="paw"
            size={45}
            color={COLORS.primary}
          />
          <Text style={styles.marca}>AdotePet</Text>
        </View>

        <Text style={styles.titulo}>Crie sua conta</Text>

        <Text style={styles.subtitulo}>
          Faça parte da nossa comunidade e ajude
          animais a encontrarem um novo lar.
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardTitulo}>Seus dados</Text>

          <Text style={styles.label}>Nome completo</Text>

          <View style={styles.campo}>
            <Ionicons
              name="person-outline"
              size={20}
              color={COLORS.textSecondary}
            />

            <TextInput
              style={styles.input}
              placeholder="Digite seu nome"
              placeholderTextColor={COLORS.placeholder}
              value={nome}
              onChangeText={setNome}
              autoCapitalize="words"
            />
          </View>

          <Text style={styles.label}>E-mail</Text>

          <View style={styles.campo}>
            <Ionicons
              name="mail-outline"
              size={20}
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
              size={20}
              color={COLORS.textSecondary}
            />

            <TextInput
              style={styles.input}
              placeholder="Mínimo de 6 caracteres"
              placeholderTextColor={COLORS.placeholder}
              value={senha}
              onChangeText={setSenha}
              secureTextEntry={!mostrarSenha}
              autoCapitalize="none"
            />

            <TouchableOpacity
              onPress={() => setMostrarSenha(!mostrarSenha)}
            >
              <Ionicons
                name={mostrarSenha ? 'eye-off-outline' : 'eye-outline'}
                size={21}
                color={COLORS.textSecondary}
              />
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>Confirmar senha</Text>

          <View style={styles.campo}>
            <Ionicons
              name="shield-checkmark-outline"
              size={20}
              color={COLORS.textSecondary}
            />

            <TextInput
              style={styles.input}
              placeholder="Digite a senha novamente"
              placeholderTextColor={COLORS.placeholder}
              value={confirmar}
              onChangeText={setConfirmar}
              secureTextEntry={!mostrarSenha}
              autoCapitalize="none"
            />
          </View>

          <Text style={styles.label}>Tipo de conta</Text>

          <View style={styles.opcoes}>
            <TouchableOpacity
              style={[
                styles.opcao,
                perfil === 'ADOPTER' && styles.selecionado
              ]}
              onPress={() => setPerfil('ADOPTER')}
            >
              <Ionicons
                name="heart-outline"
                size={20}
                color={COLORS.primary}
              />
              <Text style={styles.opcaoTexto}>Adotante</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.opcao,
                perfil === 'SHELTER' && styles.selecionado
              ]}
              onPress={() => setPerfil('SHELTER')}
            >
              <Ionicons
                name="home-outline"
                size={20}
                color={COLORS.primary}
              />
              <Text style={styles.opcaoTexto}>Abrigo</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[
              styles.botao,
              carregando && styles.botaoDesabilitado
            ]}
            onPress={criarConta}
            disabled={carregando}
          >
            {carregando ? (
              <ActivityIndicator color={COLORS.white} />
            ) : (
              <>
                <Text style={styles.botaoTexto}>Criar conta</Text>
                <Ionicons
                  name="arrow-forward"
                  size={20}
                  color={COLORS.white}
                />
              </>
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.login}>
          <Text style={styles.textoSecundario}>
            Já possui uma conta?
          </Text>

          <TouchableOpacity onPress={() => router.replace('/')}>
            <Text style={styles.link}>Entrar</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.rodape}>
          <Ionicons
            name="heart-outline"
            size={16}
            color={COLORS.primary}
          />

          <Text style={styles.textoRodape}>
            AdotePet • Amor que transforma vidas
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
