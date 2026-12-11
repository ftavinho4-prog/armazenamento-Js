/* ==========================================================================
   SENAI MINAS GERAIS • CURSO TÉCNICO EM PROGRAMAÇÃO PARA INTERNET
   DESENVOLVIMENTO FRONT-END • AULA 25 (07/12/2026)
   LABORATÓRIO PRÁTICO: LOCALSTORAGE & JSON (4 BLOCOS)
   ========================================================================== */


/* ==========================================================================
   BLOCO 1: SALVANDO E LENDO STRINGS (setItem & getItem)
   ==========================================================================
   Atividade 1.1: Salvando o Apelido no Navegador
   - Capture #input-apelido, #btn-salvar-apelido e #apelido-salvo.
   - Ao clicar em "Salvar", leia o valor digitado (usando .trim()).
   - Se não estiver vazio, salve no localStorage com a chave "apelidoUsuario"
     e atualize o texto de #apelido-salvo na tela.

   Atividade 1.2: Restauração Automática ao Abrir a Página
   - Logo ao carregar o script, verifique com localStorage.getItem("apelidoUsuario")
     se já existe um apelido salvo.
   - Se existir, exiba esse apelido em #apelido-salvo (teste pressionando F5!).
   ========================================================================== */

// Escreva o código do Bloco 1 abaixo:

// ATIVIDADE 1.1;
const inputApelido = document.querySelector("#input-apelido");
const btnSalvarApelido = document.querySelector("#btn-salvar-apelido");
const apelidoSalvo = document.querySelector("#apelido-salvo");

btnSalvarApelido.addEventListener("click", function () {
  const apelido = inputApelido.value.trim();

  if (apelido !== "") {
    localStorage.setItem("apelidoUsuario", apelido);
    apelidoSalvo.textContent = apelido;
  }
});

const apelidoExistente = localStorage.getItem("apelidoUsuario");
if (apelidoExistente) {
  apelidoSalvo.textContent = apelidoExistente;
}


/* ==========================================================================
   BLOCO 2: PREFERÊNCIA DE TEMA & REMOÇÃO DE CHAVES (removeItem)
   ==========================================================================
   Atividade 2.1: Apagando o Apelido Salvo
   - Capture o botão #btn-limpar-apelido.
   - Ao clicar, remova a chave "apelidoUsuario" usando localStorage.removeItem()
     e volte o texto de #apelido-salvo para "Visitante".

   Atividade 2.2: Tema Claro/Escuro Persistente
   - Capture o botão #btn-tema.
   - Ao clicar, alterne a classe "tema-claro" no document.body.
   - Salve no localStorage (chave "temaPreferido") o valor "claro" ou "escuro".
   - Ao carregar a página, leia "temaPreferido" e aplique "tema-claro" no body
     caso o valor salvo seja "claro".
   ========================================================================== */

// Escreva o código do Bloco 2 abaixo:
const btnLimparApelido = document.querySelector("#btn-limpar-apelido");
const btnTema = document.querySelector("#btn-tema");

btnLimparApelido.addEventListener("click", function () {
  localStorage.removeItem("apelidoUsuario");
  apelidoSalvo.textContent = "Visitante";
});

const temaPreferido = localStorage.getItem("temaPreferido");

if (temaPreferido === "claro") {
  document.body.classList.add("tema-claro");
}

btnTema.addEventListener("click", function () {
  document.body.classList.toggle("tema-claro");

  if (document.body.classList.contains("tema-claro")) {
    localStorage.setItem("temaPreferido", "claro");
  } else {
    localStorage.setItem("temaPreferido", "escuro");
  }
});



/* ==========================================================================
   BLOCO 3: SERIALIZANDO E RESTAURANDO ARRAYS (JSON.stringify & JSON.parse)
   ==========================================================================
   Atividade 3.1: Carregando Notas Salvas
   - Capture #form-anotacao, #input-anotacao, #lista-anotacoes e #total-anotacoes.
   - Leia a chave "minhasNotas" do localStorage usando JSON.parse().
   - Caso ainda não exista nada salvo (null), inicie com um array vazio [].
   - Crie uma função renderizarNotas() que atualize #lista-anotacoes e #total-anotacoes
     e chame-a ao iniciar a página.

   Atividade 3.2: Adicionando e Salvando Novas Notas
   - Escute o evento "submit" de #form-anotacao (com event.preventDefault()).
   - Se o texto digitado não estiver vazio, adicione ao array de notas, salve o
     array atualizado no localStorage usando JSON.stringify(), limpe o formulário
     e chame renderizarNotas().
   ========================================================================== */

// Escreva o código do Bloco 3 abaixo:

const formAnotacao = document.querySelector("#form-anotacao");
const inputAnotacao = document.querySelector("#input-anotacao");
const listaAnotacoes = document.querySelector("#lista-anotacoes");
const totalAnotacoes = document.querySelector("#total-anotacoes");
 
let notas = JSON.parse(localStorage.getItem("minhasNotas")) || [];

function renderizarNotas(){
  listaAnotacoes.innerHTML = "";
 
  notas.forEach(function (nota) {
    const item = document.createElement("li");
    item.classList.add("nota-item");
    item.textContent = nota;
    listaAnotacoes.appendChild(item);
  });

  totalAnotacoes.textContent = notas.length;
}


formAnotacao.addEventListener("submit", function (event) {
  event.preventDefault();

  const textoNota = inputAnotacao.value.trim();

  if (textoNota !== "") {
    notas.push(textoNota);
    localStorage.setItem("minhasNotas", JSON.stringify(notas));
    formAnotacao.reset();
    renderizarNotas();
  }
});

renderizarNotas();


/* ==========================================================================
   BLOCO 4: LIMPEZA COMPLETA DA LISTA NO STORAGE
   ==========================================================================
   Atividade 4.1: Botão "Limpar Todas as Notas"
   - Capture o botão #btn-limpar-notas.
   - Ao clicar, esvazie o array de notas em memória, remova a chave "minhasNotas"
     do localStorage e chame renderizarNotas() para atualizar a tela para 0 notas.
   ========================================================================== */

// Escreva o código do Bloco 4 abaixo:

 const btnLimparNotas = document.querySelector("#btn-limpar-notas");

 btnLimparNotas.addEventListener("click",function() {
  notas = [];

  localStorage.removeItem("minhasNotas");

  renderizarNotas();
 });