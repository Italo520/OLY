export default class Anuncio {
  constructor(
    id,
    titulo,
    descricao,
    categoria,
    tipo,
    preco,
    localizacao,
    imagem = 'padrao',
    contato = '',
    situacao = 'ativo',
    nota = 0,
    avaliacoes = [],
    criadoEm = ''
  ) {
    this.id = id;
    this.titulo = titulo;
    this.descricao = descricao;
    this.categoria = categoria;
    this.tipo = tipo;
    this.preco = preco;
    this.localizacao = localizacao;
    this.imagem = imagem;
    this.contato = contato;
    this.situacao = situacao;
    this.nota = nota;
    this.avaliacoes = avaliacoes;
    this.criadoEm = criadoEm;
  }
}
