import { createContext, useContext, useState } from 'react';
import Anuncio from '../objetos/Anuncio.js';
import Avaliacao from '../objetos/Avaliacao.js';

export const API_URL = 'http://10.0.2.2:3000';

const AnunciosContexto = createContext(null);

function converterAnuncio(dados) {
  const avaliacoes = (dados.avaliacoes || []).map(
    (av) => new Avaliacao(av.id, av.nota, av.comentario, av.criadoEm)
  );

  return new Anuncio(
    dados.id,
    dados.titulo,
    dados.descricao,
    dados.categoria,
    dados.tipo,
    dados.preco,
    dados.localizacao,
    dados.imagem,
    dados.contato,
    dados.situacao,
    dados.nota,
    avaliacoes,
    dados.criadoEm
  );
}

export function AnunciosProvider({ children }) {
  const [anuncios, setAnuncios] = useState([]);
  const [carregando, setCarregando] = useState(false);

  async function carregarAnuncios() {
    setCarregando(true);
    try {
      const resposta = await fetch(`${API_URL}/anuncios`);
      const dados = await resposta.json();
      setAnuncios(dados.map(converterAnuncio));
    } catch (error) {
      console.log('Erro ao carregar anúncios:', error);
    } finally {
      setCarregando(false);
    }
  }

  async function buscarAnuncioPorId(id) {
    const resposta = await fetch(`${API_URL}/anuncios/${id}`);
    if (!resposta.ok) {
      throw new Error('Anúncio não encontrado');
    }
    const dados = await resposta.json();
    return converterAnuncio(dados);
  }

  async function cadastrarAnuncio(dadosAnuncio) {
    const resposta = await fetch(`${API_URL}/anuncios`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dadosAnuncio),
    });

    if (!resposta.ok) {
      throw new Error('Erro ao cadastrar');
    }

    const dados = await resposta.json();
    await carregarAnuncios();
    return converterAnuncio(dados);
  }

  async function editarAnuncio(id, dadosAtualizados) {
    const resposta = await fetch(`${API_URL}/anuncios/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dadosAtualizados),
    });

    if (!resposta.ok) {
      throw new Error('Erro ao editar');
    }

    const dados = await resposta.json();
    await carregarAnuncios();
    return converterAnuncio(dados);
  }

  async function excluirAnuncio(id) {
    const resposta = await fetch(`${API_URL}/anuncios/${id}`, {
      method: 'DELETE',
    });

    if (!resposta.ok) {
      throw new Error('Erro ao excluir');
    }

    await carregarAnuncios();
  }

  async function avaliarAnuncio(id, nota, comentario) {
    const resposta = await fetch(`${API_URL}/anuncios/${id}/avaliacoes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nota, comentario }),
    });

    if (!resposta.ok) {
      throw new Error('Erro ao avaliar');
    }

    const dados = await resposta.json();
    await carregarAnuncios();
    return converterAnuncio(dados);
  }

  return (
    <AnunciosContexto.Provider
      value={{
        anuncios,
        carregando,
        carregarAnuncios,
        buscarAnuncioPorId,
        cadastrarAnuncio,
        editarAnuncio,
        excluirAnuncio,
        avaliarAnuncio,
      }}
    >
      {children}
    </AnunciosContexto.Provider>
  );
}

export function useAnuncios() {
  return useContext(AnunciosContexto);
}
