import { useState, useCallback } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useAnuncios } from '../contextos/AnunciosContexto.js';
import AvaliacaoComponente from '../componentes/AvaliacaoComponente.js';

export default function AvaliarAnuncioTela({ route }) {
  const anuncioId = route.params?.anuncioId;
  const { buscarAnuncioPorId, avaliarAnuncio } = useAnuncios();

  const [anuncio, setAnuncio] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [nota, setNota] = useState(0);
  const [comentario, setComentario] = useState('');

  async function carregarAnuncio() {
    try {
      setCarregando(true);
      const dados = await buscarAnuncioPorId(anuncioId);
      setAnuncio(dados);
    } catch (err) {
      console.log('Erro ao carregar:', err);
    } finally {
      setCarregando(false);
    }
  }

  useFocusEffect(
    useCallback(() => {
      carregarAnuncio();
    }, [anuncioId])
  );

  async function enviarAvaliacao() {
    if (nota < 1 || nota > 5) {
      Alert.alert('Aviso', 'Escolha uma nota de 1 a 5');
      return;
    }

    if (!comentario.trim()) {
      Alert.alert('Aviso', 'Escreva um comentário');
      return;
    }

    try {
      const atualizado = await avaliarAnuncio(anuncioId, nota, comentario.trim());
      setAnuncio(atualizado);
      setNota(0);
      setComentario('');
      Alert.alert('Sucesso', 'Avaliação enviada');
    } catch (err) {
      Alert.alert('Erro', 'Não foi possível enviar a avaliação');
    }
  }

  if (carregando && !anuncio) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color="#6E0AD6" />
      </View>
    );
  }

  if (!anuncio) {
    return (
      <View style={styles.centro}>
        <Text>Anúncio não encontrado.</Text>
      </View>
    );
  }

  const avaliacoes = anuncio.avaliacoes || [];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.conteudo}>
      <Text style={styles.titulo}>{anuncio.titulo}</Text>
      <Text style={styles.media}>
        Nota média: {anuncio.nota}/5 ({avaliacoes.length} avaliações)
      </Text>

      <View style={styles.secao}>
        <Text style={styles.label}>Nota (1 a 5) *</Text>
        <View style={styles.linha}>
          {[1, 2, 3, 4, 5].map((valor) => (
            <TouchableOpacity
              key={valor}
              style={valor <= nota ? styles.botaoNotaAtivo : styles.botaoNota}
              onPress={() => setNota(valor)}
            >
              <Text style={valor <= nota ? styles.textoBranco : styles.textoEscuro}>
                {valor}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Comentário *</Text>
        <TextInput
          style={styles.campo}
          placeholder="Escreva seu comentário"
          value={comentario}
          onChangeText={setComentario}
          multiline
        />

        <TouchableOpacity style={styles.botaoEnviar} onPress={enviarAvaliacao}>
          <Text style={styles.textoBranco}>Enviar Avaliação</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.secao}>
        <Text style={styles.subtitulo}>Avaliações ({avaliacoes.length})</Text>

        {avaliacoes.length === 0 ? (
          <Text style={styles.vazio}>Nenhuma avaliação ainda.</Text>
        ) : (
          avaliacoes.map((avaliacao, index) => (
            <AvaliacaoComponente key={avaliacao.id || index} avaliacao={avaliacao} />
          ))
        )}
      </View>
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
    backgroundColor: '#fff',
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 4,
  },
  media: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#F28000',
  },
  secao: {
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    marginTop: 16,
    paddingTop: 14,
  },
  subtitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 10,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  linha: {
    flexDirection: 'row',
    marginBottom: 14,
  },
  botaoNota: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#f2f2f2',
    marginRight: 6,
  },
  botaoNotaAtivo: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#F28000',
    backgroundColor: '#F28000',
    marginRight: 6,
  },
  textoEscuro: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333',
  },
  textoBranco: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#fff',
  },
  campo: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    fontSize: 15,
    height: 90,
    marginBottom: 14,
  },
  botaoEnviar: {
    backgroundColor: '#F28000',
    padding: 14,
    alignItems: 'center',
  },
  vazio: {
    fontSize: 14,
    color: '#666',
  },
});
