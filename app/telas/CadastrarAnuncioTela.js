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

export default function CadastrarAnuncioTela({ navigation }) {
  const { cadastrarAnuncio } = useAnuncios();

  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [categoria, setCategoria] = useState('');
  const [tipo, setTipo] = useState('produto');
  const [preco, setPreco] = useState('');
  const [localizacao, setLocalizacao] = useState('');
  const [imagem, setImagem] = useState('padrao');
  const [contato, setContato] = useState('');

  async function cadastrar() {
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
      await cadastrarAnuncio({
        titulo,
        descricao,
        categoria,
        tipo,
        preco: valorPreco,
        localizacao,
        imagem: imagem || 'padrao',
        contato,
      });
      navigation.goBack();
    } catch (erro) {
      Alert.alert('Erro', 'Não foi possível cadastrar o anúncio');
    }
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.conteudo}>
      <Text style={styles.label}>Título *</Text>
      <TextInput
        style={styles.campo}
        placeholder="Ex: iPhone 13"
        value={titulo}
        onChangeText={setTitulo}
      />

      <Text style={styles.label}>Descrição *</Text>
      <TextInput
        style={styles.campoGrande}
        placeholder="Fale sobre o produto ou serviço"
        value={descricao}
        onChangeText={setDescricao}
        multiline
      />

      <Text style={styles.label}>Categoria *</Text>
      <TextInput
        style={styles.campo}
        placeholder="Ex: Eletrônicos, Serviços, Móveis"
        value={categoria}
        onChangeText={setCategoria}
      />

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
        placeholder="Ex: 250"
        value={preco}
        onChangeText={setPreco}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Localização *</Text>
      <TextInput
        style={styles.campo}
        placeholder="Ex: João Pessoa - PB"
        value={localizacao}
        onChangeText={setLocalizacao}
      />

      <Text style={styles.label}>Contato *</Text>
      <TextInput
        style={styles.campo}
        placeholder="Ex: 83999999999"
        value={contato}
        onChangeText={setContato}
      />

      <Text style={styles.label}>Imagem</Text>
      <SeletorImagemComponente valor={imagem} onChange={setImagem} />

      <TouchableOpacity style={styles.botaoSalvar} onPress={cadastrar}>
        <Text style={styles.textoBranco}>Publicar Anúncio</Text>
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
    backgroundColor: '#F28000',
    padding: 14,
    alignItems: 'center',
    marginTop: 20,
  },
});
