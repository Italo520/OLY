import { useState, useCallback } from 'react';
import {
  ActivityIndicator,
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useAnuncios } from '../contextos/AnunciosContexto.js';
import AnuncioComponente from '../componentes/AnuncioComponente.js';

export default function CatalogoTela({ navigation }) {
  const { anuncios, carregando, carregarAnuncios } = useAnuncios();

  const [busca, setBusca] = useState('');
  const [tipo, setTipo] = useState('todos');
  const [categoria, setCategoria] = useState('Todas');

  useFocusEffect(
    useCallback(() => {
      carregarAnuncios();
    }, [])
  );

  const categorias = ['Todas'];
  anuncios.forEach((item) => {
    if (item.categoria && !categorias.includes(item.categoria)) {
      categorias.push(item.categoria);
    }
  });

  const anunciosFiltrados = anuncios.filter((item) => {
    const bateBusca = item.titulo.toLowerCase().includes(busca.toLowerCase());
    const bateTipo = tipo === 'todos' || item.tipo === tipo;
    const bateCategoria = categoria === 'Todas' || item.categoria === categoria;
    return bateBusca && bateTipo && bateCategoria;
  });

  function limparFiltros() {
    setBusca('');
    setTipo('todos');
    setCategoria('Todas');
  }

  return (
    <View style={styles.container}>
      <View style={styles.topo}>
        <View>
          <Text style={styles.logo}>OLY</Text>
          <Text style={styles.subtitulo}>{anuncios.length} anúncios</Text>
        </View>

        <TouchableOpacity
          style={styles.botaoAnunciar}
          onPress={() => navigation.navigate('CadastrarAnuncioTela')}
        >
          <Text style={styles.textoBranco}>+ Anunciar</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.filtros}>
        <TextInput
          style={styles.busca}
          placeholder="Buscar anúncio..."
          value={busca}
          onChangeText={setBusca}
        />

        <View style={styles.linha}>
          <TouchableOpacity
            style={tipo === 'todos' ? styles.botaoAtivo : styles.botao}
            onPress={() => setTipo('todos')}
          >
            <Text style={tipo === 'todos' ? styles.textoBranco : styles.textoBotao}>
              Todos
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={tipo === 'produto' ? styles.botaoAtivo : styles.botao}
            onPress={() => setTipo('produto')}
          >
            <Text style={tipo === 'produto' ? styles.textoBranco : styles.textoBotao}>
              Produto
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={tipo === 'servico' ? styles.botaoAtivo : styles.botao}
            onPress={() => setTipo('servico')}
          >
            <Text style={tipo === 'servico' ? styles.textoBranco : styles.textoBotao}>
              Serviço
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categorias.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={categoria === cat ? styles.catAtiva : styles.cat}
              onPress={() => setCategoria(cat)}
            >
              <Text style={categoria === cat ? styles.textoCatAtiva : styles.textoCat}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.rodapeFiltro}>
          <Text style={styles.contador}>{anunciosFiltrados.length} resultados</Text>
          {(busca !== '' || tipo !== 'todos' || categoria !== 'Todas') && (
            <TouchableOpacity onPress={limparFiltros}>
              <Text style={styles.limpar}>Limpar</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {carregando && anuncios.length === 0 ? (
        <View style={styles.centro}>
          <ActivityIndicator size="large" color="#6E0AD6" />
        </View>
      ) : (
        <FlatList
          data={anunciosFiltrados}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.lista}
          renderItem={({ item }) => (
            <AnuncioComponente
              anuncio={item}
              onPress={() =>
                navigation.navigate('DetalhesAnuncioTela', { anuncioId: item.id })
              }
            />
          )}
          ListEmptyComponent={
            <Text style={styles.vazio}>Nenhum anúncio encontrado.</Text>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
  },
  topo: {
    backgroundColor: '#6E0AD6',
    paddingTop: 45,
    paddingBottom: 14,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
  },
  subtitulo: {
    fontSize: 13,
    color: '#eee',
  },
  botaoAnunciar: {
    backgroundColor: '#F28000',
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  filtros: {
    backgroundColor: '#fff',
    padding: 12,
    borderBottomWidth: 1,
    borderColor: '#ddd',
  },
  busca: {
    backgroundColor: '#f5f5f5',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    fontSize: 14,
    marginBottom: 10,
  },
  linha: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  botao: {
    flex: 1,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#fff',
    alignItems: 'center',
    marginRight: 6,
  },
  botaoAtivo: {
    flex: 1,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#6E0AD6',
    backgroundColor: '#6E0AD6',
    alignItems: 'center',
    marginRight: 6,
  },
  textoBotao: {
    fontSize: 14,
    color: '#333',
  },
  textoBranco: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
  },
  cat: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#fff',
    marginRight: 6,
  },
  catAtiva: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#6E0AD6',
    backgroundColor: '#eee',
    marginRight: 6,
  },
  textoCat: {
    fontSize: 13,
    color: '#555',
  },
  textoCatAtiva: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#6E0AD6',
  },
  rodapeFiltro: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  contador: {
    fontSize: 13,
    color: '#666',
  },
  limpar: {
    fontSize: 13,
    color: '#6E0AD6',
    fontWeight: 'bold',
  },
  centro: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  lista: {
    padding: 12,
  },
  vazio: {
    textAlign: 'center',
    marginTop: 30,
    fontSize: 15,
    color: '#666',
  },
});
