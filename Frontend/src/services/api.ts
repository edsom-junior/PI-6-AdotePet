
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

const API_URL = 'https://adotepet-daur.onrender.com';

export type Role = 'ADOPTER' | 'SHELTER';

export type Usuario = {
  id: string;
  name: string;
  email: string;
  role: Role;
};

export type Pet = {
  id: string;
  name: string;
  species: string;
  city: string;
  description?: string | null;
  photoUrl?: string | null;
  createdAt: string;
  shelterId: string;
};

export type NovoPet = {
  name: string;
  species: 'dog' | 'cat';
  city: string;
  description?: string;
};

export type FotoAnimal = {
  uri: string;
  name: string;
  type: string;
};

export type NovoUsuario = {
  name: string;
  email: string;
  password: string;
  role: Role;
};

export type StatusSolicitacao =
  | 'PENDING'
  | 'ACCEPTED'
  | 'REJECTED';

export type SolicitacaoAdocao = {
  id: string;
  petId: string;
  userId: string;
  message: string;
  status: StatusSolicitacao;
  createdAt: string;
  pet: Pet;
  user: {
    id: string;
    name: string;
    email: string;
  };
};

export type NovaSolicitacaoAdocao = {
  petId: string;
  message: string;
};

export type SolicitacaoCriada = {
  id: string;
  petId: string;
  userId: string;
  message: string;
  status: StatusSolicitacao;
  createdAt: string;
};

async function request<T>(
  endpoint: string,
  method: 'GET' | 'POST' | 'DELETE' = 'GET',
  body?: object,
  protectedRoute = false
): Promise<T> {
  const token = protectedRoute
    ? await AsyncStorage.getItem('token')
    : null;

  if (protectedRoute && !token) {
    throw new Error('Você precisa fazer login.');
  }

  let response: Response;

  try {
    response = await fetch(`${API_URL}${endpoint}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(token
          ? { Authorization: `Bearer ${token}` }
          : {}),
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
    });
  } catch {
    throw new Error(
      'Não foi possível conectar ao servidor. Verifique sua conexão com a internet.'
    );
  }

  const data = response.status === 204
    ? null
    : await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      data?.error || `Erro na requisição (${response.status}).`
    );
  }

  return data as T;
}

export function cadastrarUsuario(dados: NovoUsuario) {
  return request<Usuario>('/auth/register', 'POST', dados);
}

export async function fazerLogin(
  email: string,
  password: string
) {
  const resultado = await request<{
    token: string;
    user: Usuario;
  }>('/auth/login', 'POST', { email, password });

  await AsyncStorage.setItem('token', resultado.token);

  await AsyncStorage.setItem(
    'usuario',
    JSON.stringify(resultado.user)
  );

  return resultado.user;
}

export function listarAnimais() {
  return request<Pet[]>('/pets');
}

export function buscarAnimal(id: string) {
  return request<Pet>(
    `/pets/${encodeURIComponent(id)}`
  );
}

export async function cadastrarAnimal(
  dados: NovoPet,
  foto?: FotoAnimal
): Promise<Pet> {
  const token = await AsyncStorage.getItem('token');

  if (!token) {
    throw new Error('Você precisa fazer login.');
  }

  const formulario = new FormData();

  formulario.append('name', dados.name);
  formulario.append('species', dados.species);
  formulario.append('city', dados.city);
  formulario.append('description', dados.description || '');

  if (foto) {
    console.log('PLATAFORMA:', Platform.OS);
    console.log('URI DA FOTO:', foto.uri);
    console.log('NOME DA FOTO:', foto.name);
    console.log('TIPO DA FOTO:', foto.type);

    if (Platform.OS === 'web') {
      const respostaFoto = await fetch(foto.uri);

      if (!respostaFoto.ok) {
        throw new Error('Não foi possível preparar a foto.');
      }

      const arquivo = await respostaFoto.blob();

      if (arquivo.size === 0) {
        throw new Error('A foto selecionada está vazia.');
      }

      if (arquivo.size > 5 * 1024 * 1024) {
        throw new Error('A foto deve ter no máximo 5 MB.');
      }

      console.log('TAMANHO DA FOTO:', arquivo.size);

      formulario.append(
        'photo',
        arquivo,
        foto.name || 'pet.jpg'
      );
    } else {
      if (!foto.uri) {
        throw new Error(
          'A imagem selecionada não possui URI.'
        );
      }

      formulario.append('photo', {
        uri: foto.uri,
        name: foto.name || 'pet.jpg',
        type: foto.type || 'image/jpeg',
      } as any);
    }
  } else {
    console.log('CADASTRO SEM FOTO');
  }

  console.log(
    'ENVIANDO CADASTRO PARA:',
    `${API_URL}/pets`
  );
  console.log('FOTO ANEXADA:', !!foto);

  let resposta: Response;

  try {
    resposta = await fetch(`${API_URL}/pets`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formulario,
    });
  } catch {
    throw new Error(
      'Não foi possível conectar ao servidor. Verifique sua conexão com a internet.'
    );
  }

  const resultado = resposta.status === 204
    ? null
    : await resposta.json().catch(() => null);

  console.log('STATUS DO CADASTRO:', resposta.status);
  console.log('RESULTADO DO CADASTRO:', resultado);
  console.log('PHOTO URL RETORNADA:', resultado?.photoUrl);

  if (!resposta.ok) {
    throw new Error(
      resultado?.error ||
      `Não foi possível cadastrar o animal (${resposta.status}).`
    );
  }

  return resultado as Pet;
}

export async function obterUsuario() {
  const dados = await AsyncStorage.getItem('usuario');

  return dados
    ? (JSON.parse(dados) as Usuario)
    : null;
}

export async function listarMeusAnimais() {
  const usuario = await obterUsuario();

  if (!usuario || usuario.role !== 'SHELTER') {
    throw new Error(
      'Apenas ONGs podem acessar seus animais cadastrados.'
    );
  }

  const animais = await listarAnimais();

  return animais.filter(
    animal => animal.shelterId === usuario.id
  );
}

export async function excluirAnimal(id: string) {
  const usuario = await obterUsuario();

  if (!usuario || usuario.role !== 'SHELTER') {
    throw new Error(
      'Apenas ONGs podem excluir animais.'
    );
  }

  return request<void>(
    `/pets/${encodeURIComponent(id)}`,
    'DELETE',
    undefined,
    true
  );
}

export async function listarSolicitacoesRecebidas(): Promise<SolicitacaoAdocao[]> {
  const token = await AsyncStorage.getItem('token');

  if (!token) {
    throw new Error('Você precisa fazer login.');
  }

  const usuario = await obterUsuario();

  if (!usuario || usuario.role !== 'SHELTER') {
    throw new Error(
      'Apenas ONGs podem visualizar solicitações recebidas.'
    );
  }

  let resposta: Response;

  try {
    resposta = await fetch(
      `${API_URL}/adoption-requests`,
      {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
  } catch {
    throw new Error(
      'Não foi possível conectar ao servidor.'
    );
  }

  const resultado = await resposta.json().catch(() => null);

  if (!resposta.ok) {
    throw new Error(
      resultado?.error ||
      `Erro ao buscar solicitações (${resposta.status}).`
    );
  }

  return resultado as SolicitacaoAdocao[];
}

export async function atualizarStatusSolicitacao(
  id: string,
  status: 'ACCEPTED' | 'REJECTED'
): Promise<void> {
  const token = await AsyncStorage.getItem('token');

  if (!token) {
    throw new Error('Você precisa fazer login.');
  }

  const usuario = await obterUsuario();

  if (!usuario || usuario.role !== 'SHELTER') {
    throw new Error(
      'Apenas ONGs podem responder solicitações.'
    );
  }

  let resposta: Response;

  try {
    resposta = await fetch(
      `${API_URL}/adoption-requests/${encodeURIComponent(id)}`,
      {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      }
    );
  } catch {
    throw new Error(
      'Não foi possível conectar ao servidor.'
    );
  }

  const resultado = await resposta.json().catch(() => null);

  if (!resposta.ok) {
    throw new Error(
      resultado?.error ||
      `Erro ao atualizar solicitação (${resposta.status}).`
    );
  }
}

export async function solicitarAdocao(
  dados: NovaSolicitacaoAdocao
): Promise<SolicitacaoCriada> {
  const usuario = await obterUsuario();

  if (!usuario || usuario.role !== 'ADOPTER') {
    throw new Error(
      'Apenas adotantes podem solicitar a adoção de animais.'
    );
  }

  if (!dados.petId.trim()) {
    throw new Error('Animal não identificado.');
  }

  if (!dados.message.trim()) {
    throw new Error(
      'Escreva uma mensagem para a ONG antes de enviar.'
    );
  }

  return request<SolicitacaoCriada>(
    '/adoption-requests',
    'POST',
    {
      petId: dados.petId,
      message: dados.message.trim(),
    },
    true
  );
}

export async function sairDaConta() {
  await AsyncStorage.multiRemove([
    'token',
    'usuario'
  ]);
}
