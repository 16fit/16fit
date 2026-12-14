# 16FIT Beta 0.8.0 — Ultimate Performance Edition

## 1. Atualização do site que já está no ar

1. No 16FIT atual, exporte seu backup pelo Perfil. As fotos locais não fazem parte do backup JSON.
2. Extraia o ZIP no computador. Preserve os valores públicos do seu `public/cloud-config.js` e `public/push-config.js` anteriores, caso já configurados.
3. No repositório GitHub 16fit/16fit, use Add file → Upload files e arraste o conteúdo da pasta extraída (incluindo a pasta `public`, os arquivos SQL e a pasta `supabase`). Não envie o ZIP fechado. Confirme que `public/index.html` permaneceu na raiz correta.
4. Commit: `16FIT Beta 0.8.0 - Ultimate Performance Edition`.
5. A Cloudflare continua com o comando de deploy existente: `npx wrangler deploy --assets ./public --name 16fit --compatibility-date 2026-12-14`. Não crie outro projeto. Abra o site depois do deploy e use Perfil → Verificar atualização, caso veja uma versão antiga.

## 2. Ativar banco de dados, contas e administração

1. Crie um projeto em https://supabase.com/dashboard, se ainda não tiver um.
2. No SQL Editor, execute primeiro `cloud-setup.sql`, depois `cloud-upgrade-080.sql`. Ambos ficam fora de `public`. As migrações foram escritas para preservar registros existentes; faça backup do banco antes de executá-las em produção.
3. Em Project Settings/API, copie a URL do projeto e a chave pública anon (JWT legado). Preencha `public/cloud-config.js`. Nunca use service_role, secret key nem senha no frontend/GitHub.
4. Configure Authentication → URL Configuration com a URL HTTPS do 16FIT (o mesmo domínio Cloudflare). Habilite confirmação de e-mail e configure SMTP para produção. Publique novamente.
5. Entre em Conta, cadastre e confirme seu e-mail. Para tornar sua conta administradora, copie seu UUID de Authentication → Users e rode separadamente no SQL Editor: `insert into public.fit_admins(user_id) values ('SEU-UUID') on conflict do nothing;`.
6. Na aba Conta, acesse o painel administrativo. Use uma segunda conta comum para confirmar que ela não consegue executar os RPCs de administração nem consultar backups alheios.
7. O backup automático é opcional, unidirecional, enquanto a página está aberta; não use em dois aparelhos ao mesmo tempo. Restauração é manual. Fotos não são enviadas ao servidor. Não utilize uma mesma instalação local entre diferentes pessoas sem apagar/exportar seus dados primeiro.

### Google e recuperação de senha

Em Authentication → Providers, configure Google com Client ID e Client Secret criados no Google Cloud. Cadastre o callback informado pelo Supabase no Google, e autorize a URL do 16FIT nas Redirect URLs do Supabase. A recuperação de senha usa e-mail e precisa da URL de retorno autorizada. Teste ambos com conta de teste antes de divulgar. Referência: https://supabase.com/docs/guides/auth/social-login/auth-google e https://supabase.com/docs/guides/auth/passwords.

## 3. Notificações push (Android e iOS PWA)

1. Configure o OneSignal como Web Push no domínio HTTPS exato do 16FIT. Coloque apenas o App ID público em `public/push-config.js`.
2. Para enviar campanhas diretamente do painel, implante a Edge Function `supabase/functions/fit-push/index.ts` no seu projeto Supabase (CLI, a partir da raiz do ZIP): `supabase login`, `supabase link --project-ref SEU_PROJECT_REF`, `supabase functions deploy fit-push`.
3. Configure os segredos privados da função no painel Edge Functions → Secrets: `FIT_SITE_ORIGIN` = origem HTTPS do seu site sem barra final; `FIT_ONESIGNAL_APP_ID` = App ID; `FIT_ONESIGNAL_API_KEY` = chave REST do aplicativo. Não coloque segredos no GitHub.
4. No celular, instale o PWA, abra Perfil, prepare e autorize notificações. No iOS, requer iOS 16.4+ e instalação na tela inicial. Teste primeiro com um ambiente de teste separado e apenas uma inscrição.
5. Em Conta → painel administrativo, escreva título e mensagem. O envio atinge todos os inscritos no app OneSignal; o campo de data permite agendar a campanha. Confirme antes de enviar. A resposta indica aceitação pelo OneSignal, não entrega confirmada. Lembretes pessoais de escala continuam locais com a página ativa; não há agendador remoto individual nesta versão.

## 4. Módulos de performance

- Performance: mapa 3D local rotacionável, seleção por toque e histórico de séries. O modelo local é estilizado, não fotorrealista. Atlas detalhado opcional: exige rede, WebGL e bibliotecas externas; o carregador pode abrir um arquivo GLB obtido na fonte licenciada. O arquivo real não está incluído no ZIP: o ambiente não conseguiu obtê-lo. Écorché, https://github.com/Charleeh/ecorche, CC BY-SA 4.0; baseado em BodyParts3D (© DBCLS, CC BY 4.0) e Z-Anatomy (Gauthier Kervyn, CC BY-SA 4.0). Créditos também no app.
- Replay: grave ou importe corrida com rota GPS; selecione em Performance e exporte vídeo vertical 720 × 1280. MP4 ou WebM conforme MediaRecorder do navegador; traçado, sem mapa de ruas. Mantenha a tela aberta. A exportação ainda não foi testada em celular real.
- Relógios: importação GPX/TCX e tentativa de conexão a sensores BLE que disponibilizam o serviço padrão Heart Rate. A leitura ao vivo não foi testada com hardware. Não implica suporte ao Redmi Watch 5 Lite, Apple Watch ou qualquer marca específica; iOS pode não suportar Web Bluetooth. Saúde, sono, passos e sincronização automática por fabricante exigem aplicativos nativos ou APIs autorizadas.
- Clube: publicações de texto, curtidas, ranking por curtidas recebidas, denúncias e feedback privado. Dados são visíveis para usuários autenticados. Moderação inicial pelo painel. Não há seguidores, comentários, chat, mídia social ou ranking de desempenho físico. Não compartilhe dados sensíveis.
- Biblioteca: demonstrações esquemáticas existentes e links externos. Não há biblioteca completa de vídeos profissionais licenciados incorporados.
- Perfil: temas claro/escuro; logo, fotos, medidas, conquistas e transições anteriores preservados.

## 5. Verificação e limitações

- 4 testes do motor de treino passaram; sintaxe JavaScript validada.
- Teste de navegação das 12 telas no Chromium com viewport mobile, HTML inline e armazenamento simulado, sem rede externa: não houve erros de JavaScript. Não equivale a teste da implantação HTTPS real. O acesso ao servidor HTTP local foi bloqueado pelo ambiente.
- SQL, Edge Function, Google, OneSignal, Bluetooth, atlas WebGL externo e entrega push não foram testados ao vivo. Não declare a beta pronta para produção pública sem validar os serviços, revisar LGPD, segurança, consentimento, recuperação de conta e isolamento de dados. Admin inicial não inclui 2FA obrigatório, gerenciamento completo de contas, logs de auditoria nem métricas precisas de desinstalações.
- Sincronização bidirecional entre aparelhos, alertas remotos individuais, integração nativa com relógios, modelo anatômico detalhado embutido e acervo profissional de exercícios ainda estão pendentes.
