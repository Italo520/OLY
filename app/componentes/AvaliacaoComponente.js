import { StyleSheet, Text, View } from 'react-native';

export default function AvaliacaoComponente({ avaliacao }) {
  return (
    <View style={styles.item}>
      <View style={styles.linha}>
        <Text style={styles.nota}>Nota: {avaliacao.nota}/5</Text>
        <Text style={styles.data}>{avaliacao.criadoEm}</Text>
      </View>

      <Text style={styles.comentario}>{avaliacao.comentario}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    backgroundColor: '#f9f9f9',
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    marginBottom: 8,
  },
  linha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  nota: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#6E0AD6',
  },
  data: {
    fontSize: 12,
    color: '#666',
  },
  comentario: {
    fontSize: 14,
    color: '#333',
  },
});
