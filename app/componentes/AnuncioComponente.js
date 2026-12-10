import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { resolverImagem } from './SeletorImagemComponente.js';

export default function AnuncioComponente({ anuncio, onPress }) {
  const tipo = anuncio.tipo === 'servico' ? 'Serviço' : 'Produto';
  const situacao = anuncio.situacao === 'inativo' ? 'Inativo' : 'Ativo';
  const preco = Number(anuncio.preco).toFixed(2).replace('.', ',');

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image
        source={resolverImagem(anuncio.imagem)}
        style={styles.foto}
        resizeMode="contain"
      />

      <View style={styles.info}>
        <View style={styles.linha}>
          <Text style={styles.tipo}>{tipo}</Text>
          <Text style={anuncio.situacao === 'inativo' ? styles.inativo : styles.ativo}>
            {situacao}
          </Text>
        </View>

        <Text style={styles.titulo}>{anuncio.titulo}</Text>
        <Text style={styles.preco}>R$ {preco}</Text>

        <View style={styles.linha}>
          <Text style={styles.texto}>{anuncio.categoria}</Text>
          <Text style={styles.nota}>Nota: {anuncio.nota}</Text>
        </View>

        <Text style={styles.texto}>{anuncio.localizacao}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 12,
  },
  foto: {
    width: '100%',
    height: 180,
    backgroundColor: '#eee',
  },
  info: {
    padding: 12,
  },
  linha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  tipo: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#6E0AD6',
  },
  ativo: {
    fontSize: 12,
    fontWeight: 'bold',
    color: 'green',
  },
  inativo: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#777',
  },
  titulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 4,
  },
  preco: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#F28000',
    marginBottom: 6,
  },
  texto: {
    fontSize: 13,
    color: '#666',
  },
  nota: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#333',
  },
});
