import { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useAnuncios } from '../contextos/AnunciosContexto.js';
import SeletorImagemComponente from '../componentes/SeletorImagemComponente.js';

export default function EditarAnuncioTela({ route, navigation }) {
  const anuncio = route.params?.anuncio;
  const { editarAnuncio } = useAnuncios();

  const [titulo, setTitulo] = useState(anuncio ? anuncio.titulo : '');
  const [descricao, setDescricao] = useState(anuncio ? anuncio.descricao : '');
  const [categoria, setCategoria] = useState(anuncio ? anuncio.categoria : '');
  const [tipo, setTipo] = useState(anuncio ? anuncio.tipo : 'produto');
  const [preco, setPreco] = useState(anuncio ? String(anuncio.preco) : '');
  const [localizacao, setLocalizacao] = useState(anuncio ? anuncio.localizacao : '');
  const [imagem, setImagem] = useState(anuncio ? anuncio.imagem : 'padrao');
  const [contato, setContato] = useState(anuncio ? anuncio.contato : '');
  const [situacao, setSituacao] = useState(anuncio ? anuncio.situacao : 'ativo');

  if (!anuncio) {
    return (
      <View style={styles.centro}>
        <Text>Anúncio não encontrado.</Text>
      </View>
    );
  }

  async function salvar() {
    if (!titulo || !descricao || !categoria || !preco || !localizacao || !contato) {
      Alert.alert('Aviso', 'Preencha todos os campos obrigatórios');
      return;
    }

    const valorPreco = Number(preco.replace(',', '.'));
    if (isNaN(valorPreco) || valorPreco < 0) {
      Alert.alert('Aviso', 'Digite um preço válido');
      return;
    }

    try {
      await editarAnuncio(anuncio.id, {
        titulo,
        descricao,
        categoria,
        tipo,
        preco: valorPreco,
        localizacao,
        imagem: imagem || 'padrao',
        contato,
        situacao,
      });
      navigation.goBack();
    } catch (erro) {
      Alert.alert('Erro', 'Não foi possível salvar as alterações');
    }
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.conteudo}>
      <Text style={styles.label}>Situação</Text>
      <View style={styles.linha}>
        <TouchableOpacity
          style={situacao === 'ativo' ? styles.botaoVerde : styles.botaoOpcao}
          onPress={() => setSituacao('ativo')}
        >
          <Text style={situacao === 'ativo' ? styles.textoBranco : styles.textoEscuro}>
            Ativo
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={situacao === 'inativo' ? styles.botaoCinza : styles.botaoOpcao}
          onPress={() => setSituacao('inativo')}
        >
          <Text style={situacao === 'inativo' ? styles.textoBranco : styles.textoEscuro}>
            Inativo
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.label}>Título *</Text>
      <TextInput style={styles.campo} value={titulo} onChangeText={setTitulo} />

      <Text style={styles.label}>Descrição *</Text>
      <TextInput
        style={styles.campoGrande}
        value={descricao}
        onChangeText={setDescricao}
        multiline
      />

      <Text style={styles.label}>Categoria *</Text>
      <TextInput style={styles.campo} value={categoria} onChangeText={setCategoria} />

      <Text style={styles.label}>Tipo *</Text>
      <View style={styles.linha}>
        <TouchableOpacity
          style={tipo === 'produto' ? styles.botaoAtivo : styles.botaoOpcao}
          onPress={() => setTipo('produto')}
        >
          <Text style={tipo === 'produto' ? styles.textoBranco : styles.textoEscuro}>
            Produto
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={tipo === 'servico' ? styles.botaoAtivo : styles.botaoOpcao}
          onPress={() => setTipo('servico')}
        >
          <Text style={tipo === 'servico' ? styles.textoBranco : styles.textoEscuro}>
            Serviço
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.label}>Preço (R$) *</Text>
      <TextInput
        style={styles.campo}
        value={preco}
        onChangeText={setPreco}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Localização *</Text>
      <TextInput style={styles.campo} value={localizacao} onChangeText={setLocalizacao} />

      <Text style={styles.label}>Contato *</Text>
      <TextInput style={styles.campo} value={contato} onChangeText={setContato} />

      <Text style={styles.label}>Imagem</Text>
      <SeletorImagemComponente valor={imagem} onChange={setImagem} />

      <TouchableOpacity style={styles.botaoSalvar} onPress={salvar}>
        <Text style={styles.textoBranco}>Salvar Alterações</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  conteudo: {
    padding: 16,
    paddingBottom: 30,
  },
  centro: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
    marginTop: 12,
  },
  campo: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    fontSize: 15,
  },
  campoGrande: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    fontSize: 15,
    height: 90,
  },
  linha: {
    flexDirection: 'row',
  },
  botaoOpcao: {
    flex: 1,
    padding: 11,
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#f2f2f2',
    alignItems: 'center',
    marginRight: 8,
  },
  botaoAtivo: {
    flex: 1,
    padding: 11,
    borderWidth: 1,
    borderColor: '#6E0AD6',
    backgroundColor: '#6E0AD6',
    alignItems: 'center',
    marginRight: 8,
  },
  botaoVerde: {
    flex: 1,
    padding: 11,
    borderWidth: 1,
    borderColor: 'green',
    backgroundColor: 'green',
    alignItems: 'center',
    marginRight: 8,
  },
  botaoCinza: {
    flex: 1,
    padding: 11,
    borderWidth: 1,
    borderColor: '#666',
    backgroundColor: '#666',
    alignItems: 'center',
    marginRight: 8,
  },
  textoEscuro: {
    fontSize: 15,
    color: '#333',
  },
  textoBranco: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#fff',
  },
  botaoSalvar: {
    backgroundColor: '#6E0AD6',
    padding: 14,
    alignItems: 'center',
    marginTop: 20,
  },
});
