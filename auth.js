(function () {
  'use strict'; // Ativa o modo estrito do JavaScript para evitar erros silenciosos e melhorar a segurança.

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

  // Usa o cliente inicializado por supabaseClient.js.
  const client = window.maniplySupabaseClient;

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
    } else {
      title.textContent = 'Entrar';
      description.textContent = 'Acesse sua conta Maniply.';
      submit.textContent = 'Entrar';
      toggle.textContent = 'Criar uma conta';
    }
  }

  window.openAuthModal = function (next) {
    setMode(next || 'login');
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => (mode === 'signup' ? nameInput : emailInput).focus(), 40);
  };

  window.closeAuthModal = function () {
    modal.classList.remove('open');
    document.body.style.overflow = '';
    clearMsg();
  };

  function setUser(user) {
    window.maniplyUser = user || null;
    if (!user) {
      loginButton.textContent = 'Entrar';
      loginButton.onclick = () => window.openAuthModal('login');
      userArea.innerHTML = '';
      return;
    }

    loginButton.textContent = 'Sair';
    userArea.innerHTML = '<span class="auth-user-label"></span>';
    const label = userArea.querySelector('.auth-user-label');
    label.textContent = user.email || 'Conta autenticada';
    label.title = user.email || '';
    loginButton.onclick = async () => {
      try {
        await window.maniplyAuth.sair();
        setUser(null);
        window.openAuthModal('login');
        msg('Você saiu da sua conta.', 'success');
      } catch (error) {
        msg(readableError(error), 'error');
      }
    };
  }

  function readableError(error) {
    const text = error?.message || 'Ocorreu um erro inesperado.';
    if (/Invalid login credentials/i.test(text)) return 'E-mail ou senha incorretos.';
    if (/Email not confirmed/i.test(text)) return 'Confirme seu e-mail antes de entrar.';
    if (/User already registered/i.test(text)) return 'Já existe uma conta com esse e-mail.';
    return text;
  }

  async function init() {
    if (!client) {
      throw new Error('O cliente Supabase não foi inicializado.');
    }

    const { data, error } = await client.auth.getSession();
    if (error) throw error;
    setUser(data.session?.user || null);

    client.auth.onAuthStateChange((event, session) => {
      setUser(session?.user || null);
      if (event === 'PASSWORD_RECOVERY') {
        window.openAuthModal('recovery');
        description.textContent = 'Defina sua nova senha.';
        passwordWrap.hidden = false;
        passwordInput.required = true;
        submit.textContent = 'Atualizar senha';
        form.dataset.updatePassword = 'true';
      }
    });

    modal.addEventListener('click', event => {
      if (event.target === modal) window.closeAuthModal();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') window.closeAuthModal();
    });
    toggle.addEventListener('click', () => setMode(mode === 'signup' ? 'login' : 'signup'));
    forgot.addEventListener('click', () => setMode('recovery'));

    form.addEventListener('submit', async event => {
      event.preventDefault();
      clearMsg();
      submit.disabled = true;
      const previous = submit.textContent;
      submit.textContent = 'Aguarde...';

      try {
        const email = emailInput.value.trim();
        const password = passwordInput.value;
        if (form.dataset.updatePassword === 'true') {
          if (password.length < 8) throw new Error('A senha deve ter pelo menos 8 caracteres.');
          await window.maniplyAuth.atualizarSenha(password);
          delete form.dataset.updatePassword;
          msg('Senha atualizada com sucesso.', 'success');
          setTimeout(() => setMode('login'), 900);
        } else if (mode === 'signup') {
          const fullName = nameInput.value.trim();
          if (!fullName) throw new Error('Informe seu nome completo.');
          if (password.length < 8) throw new Error('A senha deve ter pelo menos 8 caracteres.');
          const data = await window.maniplyAuth.cadastrarUsuario(fullName, email, password);
          if (data.session) {
            setUser(data.user);
            msg('Conta criada com sucesso.', 'success');
            setTimeout(() => { window.closeAuthModal(); window.abrirSistema(); }, 500);
          } else {
            msg('Cadastro realizado. Confira seu e-mail para confirmar a conta.', 'success');
            setMode('login');
          }
        } else if (mode === 'login') {
          const data = await window.maniplyAuth.entrar(email, password);
          setUser(data.user);
          msg('Login realizado com sucesso.', 'success');
          setTimeout(() => { window.closeAuthModal(); window.abrirSistema(); }, 400);
        } else {
          await window.maniplyAuth.recuperarSenha(email, window.location.href.split('#')[0]);
          msg('Se o e-mail estiver cadastrado, você receberá as instruções de recuperação.', 'success');
        }
      } catch (error) {
        msg(readableError(error), 'error');
      } finally {
        submit.disabled = false;
        submit.textContent = previous;
      }
    });
  }

  init().catch(error => {
    console.error('Não foi possível inicializar a autenticação do Supabase.', error);
    msg('A autenticação está indisponível no momento.', 'error');
  });
})();