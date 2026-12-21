const { adicionarTarefa, alternarConclusao, editarTexto, removerTarefa, filtrar, contarAtivas } = require("./tarefas");

const base = [
  { id: 1, texto: "Estudar JS", prioridade: "alta", data: "2026-12-20", concluida: false },
  { id: 2, texto: "Fazer café", prioridade: "baixa", data: "2026-12-18", concluida: true },
];

describe("adicionarTarefa", () => {
  it("adiciona uma tarefa não concluída sem alterar a lista original", () => {
    const nova = adicionarTarefa(base, { texto: "Lavar louça", prioridade: "media", data: "2026-12-19" }, 3);
    expect(nova).toHaveLength(3);
    expect(nova[2].concluida).toBe(false);
    expect(base).toHaveLength(2);
  });
});

describe("alternarConclusao", () => {
  it("inverte o estado de conclusão da tarefa", () => {
    expect(alternarConclusao(base, 1)[0].concluida).toBe(true);
  });
});

describe("editarTexto", () => {
  it("troca o texto da tarefa indicada", () => {
    expect(editarTexto(base, 1, "Estudar Jest")[0].texto).toBe("Estudar Jest");
  });
});

describe("removerTarefa", () => {
  it("remove a tarefa com o id informado", () => {
    expect(removerTarefa(base, 1)).toHaveLength(1);
  });
});

describe("filtrar", () => {
  it("separa ativas, concluídas e todas", () => {
    expect(filtrar(base, "ativas")).toHaveLength(1);
    expect(filtrar(base, "concluidas")).toHaveLength(1);
    expect(filtrar(base, "todas")).toHaveLength(2);
  });
});

describe("contarAtivas", () => {
  it("conta só as tarefas não concluídas", () => {
    expect(contarAtivas(base)).toBe(1);
  });
});

describe("removerTarefa com id inexistente", () => {
  it("mantém a lista igual quando o id não existe", () => {
    const resultado = removerTarefa(base, 99);
    expect(resultado).toHaveLength(2);
  });
});