import { useState, useCallback } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useAnuncios } from '../contextos/AnunciosContexto.js';
import AvaliacaoComponente from '../componentes/AvaliacaoComponente.js';
import { resolverImagem } from '../componentes/SeletorImagemComponente.js';

export default function DetalhesAnuncioTela({ route, navigation }) {
  const anuncioId = route.params?.anuncioId;
  const { buscarAnuncioPorId, excluirAnuncio } = useAnuncios();

  const [anuncio, setAnuncio] = useState(null);
  const [carregando, setCarregando] = useState(true);

  async function carregarDetalhes() {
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
      carregarDetalhes();
    }, [anuncioId])
  );

  async function excluir() {
    try {
      await excluirAnuncio(anuncio.id);
      navigation.goBack();
    } catch (err) {
      Alert.alert('Erro', 'Não foi possível excluir o anúncio');
    }
  }

  function confirmarExclusao() {
    Alert.alert('Excluir', `Deseja excluir "${anuncio.titulo}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Excluir', style: 'destructive', onPress: excluir },
    ]);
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
  const preco = Number(anuncio.preco).toFixed(2).replace('.', ',');
  const tipo = anuncio.tipo === 'servico' ? 'Serviço' : 'Produto';
  const situacao = anuncio.situacao === 'inativo' ? 'Inativo' : 'Ativo';

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.conteudo}>
      <Image
        source={resolverImagem(anuncio.imagem)}
        style={styles.foto}
        resizeMode="contain"
      />

      <View style={styles.corpo}>
        <View style={styles.linha}>
          <Text style={styles.tipo}>{tipo}</Text>
          <Text style={anuncio.situacao === 'inativo' ? styles.inativo : styles.ativo}>
            {situacao}
          </Text>
        </View>

        <Text style={styles.titulo}>{anuncio.titulo}</Text>
        <Text style={styles.preco}>R$ {preco}</Text>
        <Text style={styles.nota}>
          {avaliacoes.length > 0
            ? `Nota: ${anuncio.nota}/5 (${avaliacoes.length} avaliações)`
            : 'Sem avaliações ainda'}
        </Text>

        <View style={styles.secao}>
          <Text style={styles.subtitulo}>Descrição</Text>
          <Text style={styles.texto}>{anuncio.descricao}</Text>
        </View>

        <View style={styles.secao}>
          <Text style={styles.subtitulo}>Informações</Text>
          <Text style={styles.texto}>Categoria: {anuncio.categoria}</Text>
          <Text style={styles.texto}>Localização: {anuncio.localizacao}</Text>
          <Text style={styles.texto}>Contato: {anuncio.contato}</Text>
        </View>

        <View style={styles.acoes}>
          <TouchableOpacity
            style={styles.botaoAvaliar}
            onPress={() =>
              navigation.navigate('AvaliarAnuncioTela', { anuncioId: anuncio.id })
            }
          >
            <Text style={styles.textoBranco}>Avaliar Anúncio</Text>
          </TouchableOpacity>

          <View style={styles.linha}>
            <TouchableOpacity
              style={styles.botaoEditar}
              onPress={() => navigation.navigate('EditarAnuncioTela', { anuncio })}
            >
              <Text style={styles.textoBranco}>Editar</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.botaoExcluir} onPress={confirmarExclusao}>
              <Text style={styles.textoVermelho}>Excluir</Text>
            </TouchableOpacity>
          </View>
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
    paddingBottom: 30,
  },
  centro: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  foto: {
    width: '100%',
    height: 230,
    backgroundColor: '#eee',
  },
  corpo: {
    padding: 16,
  },
  linha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  tipo: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#6E0AD6',
  },
  ativo: {
    fontSize: 13,
    fontWeight: 'bold',
    color: 'green',
  },
  inativo: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#777',
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 4,
  },
  preco: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F28000',
    marginBottom: 6,
  },
  nota: {
    fontSize: 14,
    color: '#555',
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
    marginBottom: 8,
  },
  texto: {
    fontSize: 15,
    color: '#333',
    marginBottom: 4,
  },
  acoes: {
    marginTop: 18,
  },
  botaoAvaliar: {
    backgroundColor: '#F28000',
    padding: 14,
    alignItems: 'center',
    marginBottom: 10,
  },
  botaoEditar: {
    flex: 1,
    backgroundColor: '#6E0AD6',
    padding: 13,
    alignItems: 'center',
    marginRight: 8,
  },
  botaoExcluir: {
    flex: 1,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: 'red',
    padding: 13,
    alignItems: 'center',
  },
  textoBranco: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
  },
  textoVermelho: {
    color: 'red',
    fontSize: 15,
    fontWeight: 'bold',
  },
  vazio: {
    fontSize: 14,
    color: '#666',
  },
});
