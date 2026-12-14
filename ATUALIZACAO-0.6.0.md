# 16FIT 0.6.0 — Performance & Cloud Preview

## Atualização do site existente
1. Exporte seu backup local pelo perfil. Extraia o ZIP.
2. Preserve o App ID público do OneSignal em public/push-config.js.
3. Envie a pasta public inteira para a raiz do repositório GitHub já existente. Commit: 16FIT Beta 0.6.0 - Performance & Cloud.
4. A Cloudflare reutiliza o comando atual de deploy da pasta public. Não é necessário mudar a hospedagem.

## Configurar conta e painel (opcional)
1. Crie um projeto em https://supabase.com/dashboard. Escolha senha forte para o banco.
2. No SQL Editor, execute o arquivo cloud-setup.sql deste ZIP. Ele cria tabelas privadas e funções com autorização por usuário.
3. Em Project Settings / API, copie Project URL e a chave pública legada anon (JWT). Nunca use service_role ou secret key. Preencha public/cloud-config.js com esses dois valores e publique a pasta public novamente.
4. Abra a aba Conta do 16FIT, crie uma conta, confirme o e-mail e faça login. Configure a URL do site em Authentication / URL Configuration e confirme o fluxo de e-mail.
5. No Supabase, Authentication > Users, copie o UUID da SUA conta. No SQL Editor execute: insert into public.fit_admins(user_id) values ('UUID-DA-SUA-CONTA');
6. Na aba Conta, clique Acessar painel administrativo. Apenas UUIDs autorizados pelo banco conseguem consultar as métricas.
7. Teste com uma segunda conta sem privilégios: deve receber acesso negado ao painel e só ler seu próprio backup. Teste também logout, confirmação de e-mail, backup/restauração e exclusão do backup antes de abrir ao público.

## Escopo e limitações
- Modo local permanece padrão. Backup remoto manual e consentido; sessão em memória (novo login após recarregar). Métricas opt-in apenas de usuários autenticados; não são contagem exata de instalações. Eventos são autodeclarados pelo cliente e limitados por minuto. Sem dados falsos no painel.
- Painel inicial com quatro métricas agregadas e link para OneSignal. Envio direto, automação de push, gerenciamento de usuários, 2FA obrigatório e logs administrativos não implementados.
- Mapa muscular esquemático por nome de exercício, conquistas, gráfico de peso e replay de traçado local. Biblioteca com buscas de demonstrações externas, não animações anatômicas próprias. Fotos comparativas, exportação de vídeo e sincronização de relógios pendentes.
- Antes de produção: revisar LGPD, consentimentos, exclusão de conta, limites de uso, retenção, políticas de segurança, autenticação e testes de integração. Não publicar dados pessoais no GitHub.
- Testes locais de sintaxe e motor de treino; Supabase e entrega push não testados ao vivo.
