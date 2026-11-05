(function () {
  'use strict'; // Ativa o modo estrito do JavaScript para evitar erros silenciosos e melhorar a segurança.

  // Obtém a URL do Supabase armazenada no objeto global `window`.
  const url = window.MANIPLY_SUPABASE_URL;

  // Obtém a chave do Supabase armazenada no objeto global `window`.
  const key = window.MANIPLY_SUPABASE_KEY;

  // Seleciona o elemento do modal de autenticação pelo ID.
  const modal = document.getElementById('auth-overlay');

  // Seleciona o formulário de autenticação pelo ID.
  const form = document.getElementById('auth-form');

  // Seleciona o título do modal de autenticação pelo ID.
  const title = document.getElementById('auth-title');

  // Seleciona a descrição do modal de autenticação pelo ID.
  const description = document.getElementById('auth-description');

  // Seleciona o contêiner do campo de nome pelo ID.
  const nameWrap = document.getElementById('auth-name-wrap');

  // Seleciona o campo de entrada de nome pelo ID.
  const nameInput = document.getElementById('auth-name');

  // Seleciona o campo de entrada de e-mail pelo ID.
  const emailInput = document.getElementById('auth-email');

  // Seleciona o contêiner do campo de senha pelo ID.
  const passwordWrap = document.getElementById('auth-password-wrap');

  // Seleciona o campo de entrada de senha pelo ID.
  const passwordInput = document.getElementById('auth-password');

  // Seleciona o botão de envio do formulário pelo ID.
  const submit = document.getElementById('auth-submit');

  // Seleciona o botão para alternar entre modos (login/cadastro) pelo ID.
  const toggle = document.getElementById('auth-toggle-mode');

  // Seleciona o botão de recuperação de senha pelo ID.
  const forgot = document.getElementById('auth-forgot');

  // Seleciona o elemento de mensagem de autenticação pelo ID.
  const message = document.getElementById('auth-message');

  // Seleciona o botão para abrir o modal de login pelo ID.
  const loginButton = document.getElementById('auth-open-login');

  // Seleciona a área do usuário autenticado pelo ID.
  const userArea = document.getElementById('auth-user-area');

  // Declara uma variável para armazenar o cliente do Supabase (inicialmente nula).
  let client = null;

  // Define o modo inicial como 'login'.
  let mode = 'login';

  // Função para exibir uma mensagem no elemento de mensagem.
  function msg(text, type) {
    message.textContent = text; // Define o texto da mensagem.
    message.className = 'auth-message ' + type; // Define a classe CSS com base no tipo da mensagem.
  }

  // Função para limpar a mensagem exibida.
  function clearMsg() {
    message.textContent = ''; // Remove o texto da mensagem.
    message.className = 'auth-message'; // Reseta a classe CSS para o estado padrão.
  }

  // Função para alterar o modo de autenticação (login, signup ou recovery).
  function setMode(next) {
    mode = next; // Atualiza o modo atual.
    clearMsg(); // Limpa qualquer mensagem exibida.

    // Mostra ou esconde o campo de nome com base no modo.
    nameWrap.hidden = mode !== 'signup';

    // Mostra ou esconde o campo de senha com base no modo.
    passwordWrap.hidden = mode === 'recovery';

    // Define se o campo de senha é obrigatório com base no modo.
    passwordInput.required = mode !== 'recovery';

    // Define o tipo de preenchimento automático do campo de senha com base no modo.
    passwordInput.autocomplete = mode === 'signup' ? 'new-password' : 'current-password';

    // Mostra ou esconde o botão de recuperação de senha com base no modo.
    forgot.hidden = mode !== 'login';

    // Mostra ou esconde o botão de alternância de modo com base no modo.
    toggle.hidden = mode === 'recovery';

    // Define os textos do modal com base no modo atual.
    if (mode === 'signup') {
      title.textContent = 'Crie sua conta'; // Define o título para o modo de cadastro.
      description.textContent = 'Cadastre seu acesso ao Maniply.'; // Define a descrição para o modo de cadastro.
      submit.textContent = 'Criar conta'; // Define o texto do botão de envio para o modo de cadastro.
      toggle.textContent = 'Já tenho uma conta'; // Define o texto do botão de alternância para o modo de login.
    } else if (mode === 'recovery') {
      title.textContent = 'Recuperar senha'; // Define o título para o modo de recuperação.
      description.textContent = 'Informe seu e-mail para receber o link de recuperação.'; // Define a descrição para o modo de recuperação.
      submit.textContent = 'Enviar link'; // Define o texto do botão de envio para o modo de recuperação.