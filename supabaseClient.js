
import { createClient } from '@supabase/supabase-js';


const supabaseUrl = 'https://klqahzxdsftmagaxxron.supabase.co';
const supabaseAnonKey = 'sb_publishable_DQRMY4u9uKqpl8ZaqjKgNg_wzaslhPr';

export const supabase = createClient(
    supabaseUrl,
    supabaseAnonKey
);

import { supabase } from './supabaseClient.js';

// Cadastro
export async function cadastrarUsuario(nome, email, senha) {
    const { data, error } = await supabase.auth.signUp({
        email,
        password: senha,
        options: {
            data: {
                full_name: nome
            }
        }
    });

    if (error) throw error;

    return data;
}

// Login
export async function entrar(email, senha) {
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password: senha
    });

    if (error) throw error;

    return data;
}

// Usuário autenticado
export async function obterUsuario() {
    const { data, error } = await supabase.auth.getUser();

    if (error) throw error;

    return data.user;
}

// Logout
export async function sair() {
    const { error } = await supabase.auth.signOut();

    if (error) throw error;
}

// Recuperação de senha
export async function recuperarSenha(email, urlRetorno) {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: urlRetorno
    });

    if (error) throw error;
}

// Atualização de senha após abrir o link de recuperação
export async function atualizarSenha(novaSenha) {
    const { data, error } = await supabase.auth.updateUser({
        password: novaSenha
    });

    if (error) throw error;

    return data;
}

