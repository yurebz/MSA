const formulario = document.getElementById("form-contato");
const campoNome = document.getElementById("nome");
const campoEmail = document.getElementById("email");
const campoTelefone = document.getElementById("telefone");
const campoTipo = document.getElementById("tipo");
const campoMensagem = document.getElementById("mensagem");

const erroNome = document.getElementById("erro-nome");
const erroEmail = document.getElementById("erro-email");
const erroTelefone = document.getElementById("erro-telefone");
const erroTipo = document.getElementById("erro-tipo");
const erroMensagem = document.getElementById("erro-mensagem");
const msgSucesso = document.getElementById("mensagem-sucesso");

const campos = [campoNome, campoEmail, campoTelefone, campoTipo, campoMensagem];
const erros = [erroNome, erroEmail, erroTelefone, erroTipo, erroMensagem];

function limparAvisos() {
  for (let i = 0; i < erros.length; i++) {
    erros[i].textContent = "";
  }

  for (let i = 0; i < campos.length; i++) {
    campos[i].classList.remove("campo-erro");
    campos[i].removeAttribute("aria-invalid");
  }

  msgSucesso.textContent = "";
}

function marcarErro(campo, elementoErro, texto) {
  elementoErro.textContent = texto;
  campo.classList.add("campo-erro");
  campo.setAttribute("aria-invalid", "true");
}

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  limparAvisos();

  let valido = true;
  let primeiroCampoInvalido = null;

  const nomeValor = campoNome.value.trim();
  const emailValor = campoEmail.value.trim();
  const telefoneValor = campoTelefone.value.trim();
  const tipoValor = campoTipo.value;
  const mensagemValor = campoMensagem.value.trim();

  if (nomeValor.length < 3) {
    marcarErro(campoNome, erroNome, "Digite um nome com pelo menos 3 letras.");
    valido = false;
    if (!primeiroCampoInvalido) primeiroCampoInvalido = campoNome;
  }

  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValor);
  if (!emailValido) {
    marcarErro(campoEmail, erroEmail, "Digite um e-mail válido contendo @ e domínio (ex.: nome@dominio.com).");
    valido = false;
    if (!primeiroCampoInvalido) primeiroCampoInvalido = campoEmail;
  }

  const soNumeros = /^[0-9]+$/.test(telefoneValor);
  if (!soNumeros || (telefoneValor.length !== 10 && telefoneValor.length !== 11)) {
    marcarErro(campoTelefone, erroTelefone, "Digite apenas números com 10 ou 11 dígitos (DDD + número).");
    valido = false;
    if (!primeiroCampoInvalido) primeiroCampoInvalido = campoTelefone;
  }

  if (tipoValor === "") {
    marcarErro(campoTipo, erroTipo, "Selecione o tipo de contato.");
    valido = false;
    if (!primeiroCampoInvalido) primeiroCampoInvalido = campoTipo;
  }

  if (mensagemValor.length < 20) {
    marcarErro(campoMensagem, erroMensagem, "A mensagem deve ter pelo menos 20 caracteres.");
    valido = false;
    if (!primeiroCampoInvalido) primeiroCampoInvalido = campoMensagem;
  }

  if (!valido && primeiroCampoInvalido) {
    primeiroCampoInvalido.focus();
    return;
  }

  const primeiroNome = nomeValor.split(" ")[0];
  msgSucesso.textContent = "Obrigado, " + primeiroNome + ", seu pedido foi registrado.";
  formulario.reset();
});