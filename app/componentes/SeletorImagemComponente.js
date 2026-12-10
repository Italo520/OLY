import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const imagemPadrao = require('../imagens/padrao.png');

const imagens = [
  { chave: 'iphone', nome: 'iPhone', arquivo: require('../imagens/iphone.png') },
  { chave: 'manutencao', nome: 'Manutenção', arquivo: require('../imagens/manutencao.png') },
  { chave: 'sofa', nome: 'Sofá', arquivo: require('../imagens/sofa.png') },
  { chave: 'bicicleta', nome: 'Bicicleta', arquivo: require('../imagens/bicicleta.png') },
  { chave: 'aulas', nome: 'Aulas', arquivo: require('../imagens/aulas.png') },
  { chave: 'padrao', nome: 'Padrão', arquivo: imagemPadrao },
];

export function resolverImagem(valor) {
  if (!valor) {
    return imagemPadrao;
  }

  if (valor.startsWith('http://') || valor.startsWith('https://')) {
    return { uri: valor };
  }

  const encontrada = imagens.find((item) => item.chave === valor);
  if (encontrada) {
    return encontrada.arquivo;
  }

  return imagemPadrao;
}

export default function SeletorImagemComponente({ valor, onChange }) {
  const ehLocal = imagens.some((item) => item.chave === valor);
  const url = ehLocal ? '' : valor;

  return (
    <View>
      <Image
        source={resolverImagem(valor)}
        style={styles.preview}
        resizeMode="contain"
      />

      <Text style={styles.texto}>Escolha uma foto:</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.lista}>
        {imagens.map((item) => (
          <TouchableOpacity
            key={item.chave}
            style={valor === item.chave ? styles.opcaoAtiva : styles.opcao}
            onPress={() => onChange(item.chave)}
          >
            <Image source={item.arquivo} style={styles.miniatura} resizeMode="contain" />
            <Text style={styles.nome}>{item.nome}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Text style={styles.texto}>Ou cole o link da imagem:</Text>

      <TextInput
        style={styles.campo}
        value={url}
        onChangeText={onChange}
        placeholder="https://..."
      />
    </View>
  );
}

const styles = StyleSheet.create({
  preview: {
    width: '100%',
    height: 170,
    backgroundColor: '#eee',
    marginBottom: 10,
  },
  texto: {
    fontSize: 13,
    color: '#555',
    marginBottom: 6,
  },
  lista: {
    marginBottom: 12,
  },
  opcao: {
    width: 85,
    marginRight: 8,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 5,
    alignItems: 'center',
  },
  opcaoAtiva: {
    width: 85,
    marginRight: 8,
    backgroundColor: '#eee',
    borderWidth: 2,
    borderColor: '#6E0AD6',
    padding: 5,
    alignItems: 'center',
  },
  miniatura: {
    width: 72,
    height: 48,
    marginBottom: 4,
  },
  nome: {
    fontSize: 11,
    color: '#333',
  },
  campo: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    fontSize: 14,
  },
});
