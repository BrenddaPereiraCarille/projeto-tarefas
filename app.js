const CHAVE = "tarefas-v1";
let tarefas = carregar();
let filtroAtual = "todas";
let proximoId = tarefas.reduce((maior, t) => Math.max(maior, t.id), 0) + 1;

const lista = document.getElementById("lista");
const contador = document.getElementById("contador");

function carregar() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE)) || [];
  } catch {
    return [];
  }
}

function salvar() {
  localStorage.setItem(CHAVE, JSON.stringify(tarefas));
}

function atualizar(novaLista) {
  tarefas = novaLista;
  salvar();
  render();
}

function criarBotao(texto, acao) {
  const botao = document.createElement("button");
  botao.type = "button";
  botao.textContent = texto;
  botao.addEventListener("click", acao);
  return botao;
}

function render() {
  const visiveis = filtrar(tarefas, filtroAtual);
  lista.replaceChildren();

  visiveis.forEach((t) => {
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = `${t.texto} (${t.prioridade}${t.data ? ", " + t.data : ""})`;
    if (t.concluida) span.style.textDecoration = "line-through";

    li.append(
      span,
      " ",
      criarBotao(t.concluida ? "Desfazer" : "Concluir", () => atualizar(alternarConclusao(tarefas, t.id))),
      " ",
      criarBotao("Remover", () => atualizar(removerTarefa(tarefas, t.id)))
    );
    lista.append(li);
  });

  contador.textContent = `${contarAtivas(tarefas)} tarefa(s) ativa(s)`;
}

document.getElementById("form-tarefa").addEventListener("submit", (e) => {
  e.preventDefault();
  const dados = {
    texto: document.getElementById("texto").value.trim(),
    prioridade: document.getElementById("prioridade").value,
    data: document.getElementById("data").value,
  };
  e.target.reset();
  atualizar(adicionarTarefa(tarefas, dados, proximoId++));
});

document.querySelectorAll("[data-filtro]").forEach((botao) => {
  botao.addEventListener("click", () => {
    filtroAtual = botao.dataset.filtro;
    render();
  });
});

    li.append(
      span,
      " ",
      criarBotao(t.concluida ? "Desfazer" : "Concluir", () => atualizar(alternarConclusao(tarefas, t.id))),
      " ",
      criarBotao("Editar", () => {
        const novoTexto = prompt("Novo texto da tarefa:", t.texto);
        if (novoTexto && novoTexto.trim()) {
          atualizar(editarTexto(tarefas, t.id, novoTexto.trim()));
        }
      }),
      " ",
      criarBotao("Remover", () => atualizar(removerTarefa(tarefas, t.id)))
    );