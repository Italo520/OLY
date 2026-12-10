export default class Avaliacao {
  constructor(id, nota, comentario = '', criadoEm = '') {
    this.id = id;
    this.nota = nota;
    this.comentario = comentario;
    this.criadoEm = criadoEm;
  }
}
