const express = require('express');
const cors = require('./cors');

const api = express();
const PORTA = 3000;

api.use(express.json());
api.use(cors);

let anuncios = [
  {
    id: 1,
    titulo: 'iPhone 13 128GB',
    descricao: 'Usado por 1 ano, bateria boa, vai com carregador e caixa.',
    categoria: 'Eletrônicos',
    tipo: 'produto',
    preco: 2500,
    localizacao: 'João Pessoa - PB',
    imagem: 'iphone',
    contato: '83999999999',
    situacao: 'ativo',
    nota: 4.5,
    avaliacoes: [
      {
        id: 1,
        nota: 5,
        comentario: 'Celular certinho, funcionou tudo normal.',
        criadoEm: '01/12/2026',
      },
      {
        id: 2,
        nota: 4,
        comentario: 'Chegou rápido, recomendo.',
        criadoEm: '03/12/2026',
      },
    ],
    criadoEm: '01/12/2026',
  },
  {
    id: 2,
    titulo: 'Manutenção de computadores',
    descricao: 'Faço formatação, limpeza e troca de SSD em notebook e PC.',
    categoria: 'Serviços',
    tipo: 'servico',
    preco: 100,
    localizacao: 'Campina Grande - PB',
    imagem: 'manutencao',
    contato: '83988887777',
    situacao: 'ativo',
    nota: 5,
    avaliacoes: [
      {
        id: 1,
        nota: 5,
        comentario: 'Arrumou meu notebook no mesmo dia.',
        criadoEm: '02/12/2026',
      },
    ],
    criadoEm: '02/12/2026',
  },
  {
    id: 3,
    titulo: 'Sofá 3 lugares retrátil',
    descricao: 'Sofá cinza bem conservado, estou vendendo porque vou me mudar.',
    categoria: 'Móveis',
    tipo: 'produto',
    preco: 1350,
    localizacao: 'João Pessoa - PB',
    imagem: 'sofa',
    contato: '83997776666',
    situacao: 'ativo',
    nota: 4,
    avaliacoes: [
      {
        id: 1,
        nota: 4,
        comentario: 'Sofá bom e confortável.',
        criadoEm: '04/12/2026',
      },
    ],
    criadoEm: '04/12/2026',
  },
  {
    id: 4,
    titulo: 'Aula particular de violão',
    descricao: 'Aulas para iniciantes, presencial ou online.',
    categoria: 'Aulas',
    tipo: 'servico',
    preco: 80,
    localizacao: 'Cabedelo - PB',
    imagem: 'aulas',
    contato: '83996665555',
    situacao: 'ativo',
    nota: 0,
    avaliacoes: [],
    criadoEm: '05/12/2026',
  },
  {
    id: 5,
    titulo: 'Bicicleta aro 29',
    descricao: 'Bike de alumínio 21 marchas com freio a disco.',
    categoria: 'Esportes',
    tipo: 'produto',
    preco: 950,
    localizacao: 'João Pessoa - PB',
    imagem: 'bicicleta',
    contato: '83995554444',
    situacao: 'inativo',
    nota: 5,
    avaliacoes: [
      {
        id: 1,
        nota: 5,
        comentario: 'Bike muito boa, bem conservada.',
        criadoEm: '06/12/2026',
      },
    ],
    criadoEm: '06/12/2026',
  },
];

let proximoId = 6;

function calcularMedia(avaliacoes) {
  if (avaliacoes.length === 0) {
    return 0;
  }

  let soma = 0;
  for (let i = 0; i < avaliacoes.length; i++) {
    soma += avaliacoes[i].nota;
  }

  return Number((soma / avaliacoes.length).toFixed(1));
}

api.get('/anuncios', (req, res) => {
  res.json(anuncios);
});

api.get('/anuncios/:id', (req, res) => {
  const id = Number(req.params.id);
  const anuncio = anuncios.find((item) => item.id === id);

  if (!anuncio) {
    return res.status(404).json({ erro: 'Anúncio não encontrado' });
  }

  res.json(anuncio);
});

api.post('/anuncios', (req, res) => {
  const { titulo, descricao, categoria, tipo, preco, localizacao, imagem, contato } = req.body;

  if (!titulo || !descricao || !categoria || !tipo || preco === undefined || !localizacao || !contato) {
    return res.status(400).json({ erro: 'Preencha todos os campos' });
  }

  const novoAnuncio = {
    id: proximoId++,
    titulo,
    descricao,
    categoria,
    tipo,
    preco: Number(preco),
    localizacao,
    imagem: imagem || 'padrao',
    contato,
    situacao: 'ativo',
    nota: 0,
    avaliacoes: [],
    criadoEm: new Date().toLocaleDateString('pt-BR'),
  };

  anuncios.push(novoAnuncio);
  res.status(201).json(novoAnuncio);
});

api.put('/anuncios/:id', (req, res) => {
  const id = Number(req.params.id);
  const anuncio = anuncios.find((item) => item.id === id);

  if (!anuncio) {
    return res.status(404).json({ erro: 'Anúncio não encontrado' });
  }

  const { titulo, descricao, categoria, tipo, preco, localizacao, imagem, contato, situacao } = req.body;

  if (titulo) anuncio.titulo = titulo;
  if (descricao) anuncio.descricao = descricao;
  if (categoria) anuncio.categoria = categoria;
  if (tipo) anuncio.tipo = tipo;
  if (preco !== undefined) anuncio.preco = Number(preco);
  if (localizacao) anuncio.localizacao = localizacao;
  if (imagem !== undefined) anuncio.imagem = imagem || 'padrao';
  if (contato) anuncio.contato = contato;
  if (situacao) anuncio.situacao = situacao;

  res.json(anuncio);
});

api.delete('/anuncios/:id', (req, res) => {
  const id = Number(req.params.id);
  const indice = anuncios.findIndex((item) => item.id === id);

  if (indice === -1) {
    return res.status(404).json({ erro: 'Anúncio não encontrado' });
  }

  anuncios.splice(indice, 1);
  res.json({ mensagem: 'Anúncio excluído' });
});

api.post('/anuncios/:id/avaliacoes', (req, res) => {
  const id = Number(req.params.id);
  const anuncio = anuncios.find((item) => item.id === id);

  if (!anuncio) {
    return res.status(404).json({ erro: 'Anúncio não encontrado' });
  }

  const { nota, comentario } = req.body;
  const notaNumero = Number(nota);

  if (!notaNumero || notaNumero < 1 || notaNumero > 5 || !comentario) {
    return res.status(400).json({ erro: 'Informe uma nota de 1 a 5 e um comentário' });
  }

  const novaAvaliacao = {
    id: anuncio.avaliacoes.length + 1,
    nota: notaNumero,
    comentario,
    criadoEm: new Date().toLocaleDateString('pt-BR'),
  };

  anuncio.avaliacoes.push(novaAvaliacao);
  anuncio.nota = calcularMedia(anuncio.avaliacoes);

  res.status(201).json(anuncio);
});

api.listen(PORTA, () => {
  console.log(`API rodando na porta ${PORTA}`);
});
