function adicionarTarefa(lista, dados, id) {
  return [...lista, { id, texto: dados.texto, prioridade: dados.prioridade, data: dados.data, concluida: false }];
}

function alternarConclusao(lista, id) {
  return lista.map((t) => (t.id === id ? { ...t, concluida: !t.concluida } : t));
}

function editarTexto(lista, id, novoTexto) {
  return lista.map((t) => (t.id === id ? { ...t, texto: novoTexto } : t));
}

function removerTarefa(lista, id) {
  return lista.filter((t) => t.id !== id);
}

function filtrar(lista, filtro) {
  if (filtro === "ativas") return lista.filter((t) => !t.concluida);
  if (filtro === "concluidas") return lista.filter((t) => t.concluida);
  return lista;
}

function contarAtivas(lista) {
  return lista.filter((t) => !t.concluida).length;
}

if (typeof module !== "undefined") {
  module.exports = { adicionarTarefa, alternarConclusao, editarTexto, removerTarefa, filtrar, contarAtivas };
}