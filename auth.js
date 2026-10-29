(function () {
  'use strict';
  const url = window.MANIPLY_SUPABASE_URL;
  const key = window.MANIPLY_SUPABASE_KEY;
  const modal = document.getElementById('auth-overlay');
  const form = document.getElementById('auth-form');
  const title = document.getElementById('auth-title');
  const description = document.getElementById('auth-description');
  const nameWrap = document.getElementById('auth-name-wrap');
  const nameInput = document.getElementById('auth-name');
  const emailInput = document.getElementById('auth-email');
  const passwordWrap = document.getElementById('auth-password-wrap');
  const passwordInput = document.getElementById('auth-password');
  const submit = document.getElementById('auth-submit');
  const toggle = document.getElementById('auth-toggle-mode');
  const forgot = document.getElementById('auth-forgot');
  const message = document.getElementById('auth-message');
  const loginButton = document.getElementById('auth-open-login');
  const userArea = document.getElementById('auth-user-area');
  let client = null;
  let mode = 'login';

  function msg(text, type) {
    message.textContent = text;
    message.className = 'auth-message ' + type;
  }
  function clearMsg() {
    message.textContent = '';
    message.className = 'auth-message';
  }
  function setMode(next) {
    mode = next;
    clearMsg();
    nameWrap.hidden = mode !== 'signup';
    passwordWrap.hidden = mode === 'recovery';
    passwordInput.required = mode !== 'recovery';
    passwordInput.autocomplete = mode === 'signup' ? 'new-password' : 'current-password';
    forgot.hidden = mode !== 'login';
    toggle.hidden = mode === 'recovery';
    if (mode === 'signup') {
      title.textContent = 'Crie sua conta';
      description.textContent = 'Cadastre seu acesso ao Maniply.';
      submit.textContent = 'Criar conta';
      toggle.textContent = 'Já tenho uma conta';
    } else if (mode === 'recovery') {
      title.textContent = 'Recuperar senha';
      description.textContent = 'Informe seu e-mail para receber o link de recuperação.';
      submit.textContent = 'Enviar link';
    } else {
      title.textContent = 'Entre na sua conta';
      description.textContent = 'Acesse o painel do seu negócio com segurança.';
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
    if (user) {
      loginButton.textContent = 'Sair';
      userArea.innerHTML = '<span class="auth-user-label"></span>';
      const label = userArea.querySelector('.auth-user-label');
      label.textContent = user.email || 'Conta autenticada';
      label.title = user.email || '';
      loginButton.onclick = async () => {
        const { error } = await client.auth.signOut();
        if (error) msg(error.message, 'error');
        else {
          setUser(null);
          window.openAuthModal('login');
          msg('Você saiu da sua conta.', 'success');
        }
      };
    } else {
      loginButton.textContent = 'Entrar';
      loginButton.onclick = () => window.openAuthModal('login');
      userArea.innerHTML = '';
    }
  }
  function readableError(error) {
    const text = error?.message || 'Ocorreu um erro inesperado.';
    if (/Invalid login credentials/i.test(text)) return 'E-mail ou senha incorretos.';
    if (/Email not confirmed/i.test(text)) return 'Confirme seu e-mail antes de entrar.';
    if (/User already registered/i.test(text)) return 'Já existe uma conta com esse e-mail.';
    return text;
  }

  async function init() {
    if (!window.supabase?.createClient) {
      console.error('Biblioteca Supabase não carregada.');
      return;
    }
    if (!url || url.includes('SEU-PROJETO') || !key || key.includes('SUA_CHAVE')) {
      loginButton.onclick = () => window.openAuthModal('login');
      return;
    }
    client = window.supabase.createClient(url, key);
    window.maniplySupabase = client;
    const { data, error } = await client.auth.getSession();
    if (error) console.error(error.message);
    setUser(data?.session?.user || null);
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

    modal.addEventListener('click', e => { if (e.target === modal) window.closeAuthModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') window.closeAuthModal(); });
    toggle.addEventListener('click', () => setMode(mode === 'signup' ? 'login' : 'signup'));
    forgot.addEventListener('click', () => setMode('recovery'));

    form.addEventListener('submit', async e => {
      e.preventDefault();
      clearMsg();
      submit.disabled = true;
      const previous = submit.textContent;
      submit.textContent = 'Aguarde...';
      try {
        const email = emailInput.value.trim();
        const password = passwordInput.value;
        if (form.dataset.updatePassword === 'true') {
          if (password.length < 8) throw new Error('A senha deve ter pelo menos 8 caracteres.');
          const { error } = await client.auth.updateUser({ password });
          if (error) throw error;
          delete form.dataset.updatePassword;
          msg('Senha atualizada com sucesso.', 'success');
          setTimeout(() => setMode('login'), 900);
        } else if (mode === 'signup') {
          const fullName = nameInput.value.trim();
          if (!fullName) throw new Error('Informe seu nome completo.');
          if (password.length < 8) throw new Error('A senha deve ter pelo menos 8 caracteres.');
          const { data, error } = await client.auth.signUp({
            email, password, options: { data: { full_name: fullName } }
          });
          if (error) throw error;
          if (data.session) {
            setUser(data.user);
            msg('Conta criada com sucesso.', 'success');
            setTimeout(() => { window.closeAuthModal(); window.abrirSistema(); }, 500);
          } else {
            msg('Cadastro realizado. Confira seu e-mail para confirmar a conta.', 'success');
            setMode('login');
          }
        } else if (mode === 'login') {
          const { data, error } = await client.auth.signInWithPassword({ email, password });
          if (error) throw error;
          setUser(data.user);
          msg('Login realizado com sucesso.', 'success');
          setTimeout(() => { window.closeAuthModal(); window.abrirSistema(); }, 400);
        } else {
          const { error } = await client.auth.resetPasswordForEmail(email, {
            redirectTo: window.location.href.split('#')[0]
          });
          if (error) throw error;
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
  init();
})();
