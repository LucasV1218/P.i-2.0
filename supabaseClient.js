(function () {
  const { MANIPLY_SUPABASE_URL: url, MANIPLY_SUPABASE_KEY: key } = window;

  if (!window.supabase?.createClient) {
    throw new Error('A biblioteca Supabase não foi carregada.');
  }
  if (!url || !key) {
    throw new Error('Configure a URL e a chave publicável do Supabase.');
  }

  const client = window.supabase.createClient(url, key);
  window.maniplySupabaseClient = client;
  window.maniplyAuth = Object.freeze({
    async cadastrarUsuario(nome, email, senha) {
      const { data, error } = await client.auth.signUp({
        email,
        password: senha,
        options: { data: { full_name: nome } }
      });
      if (error) throw error;
      return data;
    },
    async entrar(email, senha) {
      const { data, error } = await client.auth.signInWithPassword({
        email,
        password: senha
      });
      if (error) throw error;
      return data;
    },
    async obterUsuario() {
      const { data, error } = await client.auth.getUser();
      if (error) throw error;
      return data.user;
    },
    async sair() {
      const { error } = await client.auth.signOut();
      if (error) throw error;
    },
    async recuperarSenha(email, urlRetorno) {
      const { error } = await client.auth.resetPasswordForEmail(email, {
        redirectTo: urlRetorno
      });
      if (error) throw error;
    },
    async atualizarSenha(novaSenha) {
      const { data, error } = await client.auth.updateUser({
        password: novaSenha
      });
      if (error) throw error;
      return data;
    }
  });
})();
