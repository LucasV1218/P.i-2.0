# SECURITY.md — Política de Segurança do Maniply

**Projeto:** Maniply  
**Documento:** Diretrizes de Segurança da Aplicação  
**Tecnologias:** HTML, CSS, JavaScript e Supabase  
**Status:** Em desenvolvimento

---

## 1. Objetivo

Este documento estabelece as diretrizes de segurança para o desenvolvimento, manutenção e operação do Maniply.

O objetivo é proteger os dados dos usuários, microempreendedores, clientes, produtos, ingredientes, receitas, pedidos e informações comerciais armazenadas na plataforma.

Todas as funcionalidades devem ser desenvolvidas considerando os princípios de confidencialidade, integridade e disponibilidade das informações.

## 2. Arquitetura e responsabilidades

O Maniply utiliza uma arquitetura baseada em frontend web e serviços gerenciados pelo Supabase.

- **Frontend:** HTML, CSS e JavaScript.
- **Autenticação:** Supabase Authentication.
- **Banco de dados:** PostgreSQL gerenciado pelo Supabase.
- **Controle de acesso:** Row Level Security (RLS).
- **Comunicação:** HTTPS e biblioteca Supabase JavaScript.

O frontend não deve ser considerado uma camada confiável para aplicar regras de autorização. As permissões devem ser verificadas também no banco de dados.

## 3. Proteção de credenciais

As credenciais utilizadas para conectar o Maniply ao Supabase devem ser tratadas com cuidado.

### 3.1 Chaves de acesso

- A URL do projeto Supabase e a chave publicável podem ser utilizadas no frontend.
- A chave secreta (`service_role` ou equivalente) nunca deve ser disponibilizada no navegador.
- Credenciais administrativas devem permanecer em ambientes seguros no servidor.
- Arquivos `.env` que contenham segredos não devem ser enviados ao GitHub.

### 3.2 Arquivo de configuração

O arquivo `supabase-config.js` deve conter somente informações apropriadas para exposição pública.

Exemplo:

```javascript
window.MANIPLY_SUPABASE_URL = 'https://klqahzxdsftmagaxxron.supabase.co';

window.MANIPLY_SUPABASE_KEY = 'sb_publishable_DQRMY4u9uKqpl8ZaqjKgNg_wzaslhPr';

```

Os valores reais devem ser substituídos pelas credenciais do projeto.

## 4. Autenticação e gerenciamento de usuários

O Maniply utiliza o Supabase Authentication para controlar o acesso dos usuários.

As funcionalidades de autenticação devem contemplar:

- Cadastro de novos usuários.
- Login com e-mail e senha.
- Encerramento de sessão (logout).
- Recuperação de senha.
- Persistência e renovação segura da sessão.
- Verificação da sessão antes de liberar áreas restritas.

### 4.1 Perfis de usuário

A aplicação possui dois perfis principais:

**Cliente**
- Acesso às funcionalidades de compra e acompanhamento de pedidos.
- Consulta dos próprios dados e endereços.
- Gerenciamento das informações pessoais.

**Microempreendedor**
- Gerenciamento do próprio negócio.
- Cadastro de produtos, ingredientes e receitas.
- Controle de estoque.
- Gerenciamento de pedidos e informações comerciais.

O perfil deve ser armazenado e validado no banco de dados. A aplicação não deve confiar exclusivamente em informações de perfil enviadas pelo navegador ou em metadados editáveis pelo próprio usuário.

## 5. Controle de acesso e autorização

O acesso às funcionalidades deve respeitar o perfil autenticado.

O Maniply deve implementar mecanismos que impeçam:

- Clientes de acessarem áreas administrativas de negócios.
- Microempreendedores de consultarem dados privados de outros negócios.
- Usuários de alterarem informações de outros usuários sem autorização.
- Consultas e operações não autorizadas diretamente pela API.

A separação visual dos painéis não representa, por si só, uma proteção de segurança.

### 5.1 Row Level Security (RLS)

As tabelas expostas pela API do Supabase devem utilizar políticas de Row Level Security sempre que aplicável.

As políticas devem limitar operações de leitura, inserção, atualização e exclusão de acordo com a identidade do usuário e sua relação com os registros.

Exemplo conceitual de política para uma tabela de negócios:

```sql
ALTER TABLE public.negocios
ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Usuario acessa seu proprio negocio"
ON public.negocios
FOR SELECT
TO authenticated
USING (
    usuario_id = (SELECT auth.uid())
);
```

**Atenção:** o exemplo pressupõe a existência de uma coluna `usuario_id` em `negocios`. Ele deve ser adaptado à estrutura real do banco antes da execução. Também são necessárias políticas específicas para INSERT, UPDATE e DELETE.

## 6. Proteção dos dados

As informações armazenadas no Maniply devem ser protegidas contra acessos indevidos e alterações não autorizadas.

Dados que exigem atenção especial:

- Informações pessoais dos clientes.
- E-mails e telefones.
- Endereços de entrega.
- Dados comerciais dos microempreendedores.
- Produtos e receitas.
- Valores, pedidos e movimentações de estoque.

Medidas recomendadas:

- Utilizar HTTPS em todas as conexões.
- Aplicar RLS nas tabelas expostas.
- Validar os dados recebidos antes de armazená-los.
- Evitar exposição de informações pessoais em logs.
- Limitar o acesso aos dados ao mínimo necessário.
- Não armazenar senhas manualmente no banco de dados da aplicação.

## 7. Validação de entradas

Todas as informações enviadas pelo usuário devem ser validadas.

Exemplos:

- Verificar se campos obrigatórios foram preenchidos.
- Validar formatos de e-mail e telefone.
- Impedir quantidades negativas ou inválidas.
- Validar valores monetários.
- Verificar a existência de produtos e ingredientes antes de registrar operações.
- Impedir alterações indevidas nos identificadores dos registros.

A validação deve ocorrer no frontend para melhorar a experiência do usuário e também no banco de dados ou em serviços confiáveis para garantir a integridade.

## 8. Segurança nas operações de estoque e pedidos

As operações comerciais precisam preservar a integridade dos dados.

O sistema deve garantir que:

- O estoque não seja reduzido por operações inválidas.
- As quantidades sejam verificadas antes de confirmar pedidos.
- A baixa automática de estoque esteja vinculada a operações autorizadas.
- As movimentações de estoque sejam registradas.
- Alterações em pedidos e estoque sejam consistentes.
- Operações relacionadas sejam executadas de forma transacional quando necessário.

A lógica crítica de estoque não deve depender exclusivamente de cálculos executados no navegador.

## 9. Proteção contra vulnerabilidades comuns

O desenvolvimento deve considerar medidas contra:

- **SQL Injection:** utilizar consultas parametrizadas e os mecanismos seguros da biblioteca Supabase.
- **Cross-Site Scripting (XSS):** evitar inserir conteúdo não confiável diretamente no HTML.
- **Acesso indevido:** aplicar autenticação e autorização no banco de dados.
- **Exposição de credenciais:** nunca publicar chaves administrativas.
- **Manipulação de requisições:** validar permissões e dados no lado confiável.
- **Roubo de sessão:** utilizar HTTPS e práticas adequadas de gerenciamento de sessão.

## 10. Git e proteção do código

Antes de enviar alterações ao GitHub:

- Verificar se arquivos contêm credenciais ou informações sensíveis.
- Manter arquivos de configuração privados fora do versionamento quando contiverem segredos.
- Utilizar `.gitignore`.
- Revisar alterações antes de realizar commits.
- Não publicar dados reais de clientes ou negócios em arquivos de teste.

Exemplo de `.gitignore`:

```gitignore
node_modules/
.env
.env.*
!.env.example
.DS_Store
```

A chave publicável do Supabase não é um segredo, mas arquivos de configuração devem ser revisados antes de sua publicação.

## 11. Monitoramento e manutenção

A segurança deve ser revisada continuamente durante a evolução do Maniply.

Recomenda-se:

- Revisar periodicamente as políticas RLS.
- Atualizar dependências utilizadas pelo projeto.
- Verificar logs de autenticação e operações suspeitas.
- Testar permissões com diferentes perfis de usuário.
- Manter cópias de segurança do banco de dados.
- Revisar configurações de autenticação e URLs autorizadas.

## 12. Procedimento em caso de incidente

Caso seja identificada uma falha de segurança:

1. Identificar a origem e o impacto do problema.
2. Restringir o acesso comprometido, quando necessário.
3. Revogar ou rotacionar credenciais expostas.
4. Verificar logs e operações realizadas.
5. Corrigir a vulnerabilidade.
6. Testar novamente as permissões e funcionalidades afetadas.
7. Registrar o incidente e as medidas tomadas.

## 13. Checklist de segurança

O projeto deve passar pelas seguintes verificações antes de uma implantação em produção:

- [ ] Autenticação funcionando corretamente.
- [ ] Recuperação de senha configurada.
- [ ] Sessões verificadas antes de liberar áreas restritas.
- [ ] Perfis de cliente e microempreendedor validados no banco.
- [ ] RLS habilitada nas tabelas expostas.
- [ ] Políticas de SELECT, INSERT, UPDATE e DELETE revisadas.
- [ ] Chaves administrativas fora do frontend.
- [ ] Validação de dados no frontend e no banco.
- [ ] Operações de estoque protegidas contra alterações indevidas.
- [ ] Comunicação HTTPS habilitada.
- [ ] Arquivos sensíveis protegidos no Git.
- [ ] Backup e recuperação de dados avaliados.
- [ ] Testes de acesso entre usuários e negócios realizados.

## 14. Considerações finais

A segurança do Maniply é uma responsabilidade contínua e deve acompanhar todas as etapas do desenvolvimento.

A implementação das diretrizes deste documento deve ser validada por meio de testes técnicos, especialmente nas áreas de autenticação, autorização, integridade do banco de dados e isolamento dos dados entre negócios.

Este documento deverá ser atualizado sempre que houver mudanças relevantes na arquitetura, nas funcionalidades ou nos mecanismos de segurança da aplicação.

---

**Maniply — Segurança, integridade e confiança na gestão dos negócios.**