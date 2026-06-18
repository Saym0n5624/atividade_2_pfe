const input = document.getElementById("item");
const lista = document.getElementById("lista");
const botaoAdicionar = document.getElementById("botaoAdicionar");

function adicionarItem() {
  const texto = input.value.trim();

  if (texto === "") {
    alert("Digite um item antes de adicionar.");
    return;
  }

  const linha = document.createElement("tr");

  linha.innerHTML = `
    <td>${texto}</td>
    <td>
      <button class="btn btn-ok">Concluir</button>
      <button class="btn btn-remove">Remover</button>
    </td>
  `;

  lista.appendChild(linha);

  input.value = "";
  input.focus();
}

function clicarTabela(evento) {
  const botao = evento.target;
  const linha = botao.closest("tr");

  if (!linha) {
    return;
  }

  if (botao.classList.contains("btn-ok")) {
    linha.classList.toggle("feito");
  }

  if (botao.classList.contains("btn-remove")) {
    linha.remove();
  }
}

botaoAdicionar.addEventListener("click", adicionarItem);
lista.addEventListener("click", clicarTabela);

input.addEventListener("keydown", function(evento) {
  if (evento.key === "Enter") {
    adicionarItem();
  }
});