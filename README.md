# 16FIT — beta 0.1.0

Aplicação web estática, sem build obrigatório, sem API de IA e sem servidor de dados. A identidade utiliza lettering esportivo em CSS e ícone geométrico original; não contém uma fonte tipográfica completa personalizada.

## Teste local (Windows / macOS / Linux)

Extraia o ZIP. Abra o terminal na pasta que contém `public` e execute `python -m http.server 8080 --directory public` (ou `py -m http.server 8080 --directory public` no Windows). Abra http://localhost:8080. Não abra o HTML diretamente: PWA, clipboard e GPS precisam de contexto seguro. GPS no celular requer HTTPS.

## GitHub

1. Em https://github.com/new crie um repositório `16fit` (privado ou público). Não inclua dados de treino ou backups pessoais.
2. Envie o conteúdo extraído, incluindo a pasta `public` inteira e README.md, por Add file > Upload files; faça commit na branch main. Alternativamente:

```sh
git init
git add .
git commit -m "16FIT beta 0.1.0"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/16fit.git
git push -u origin main
```

## Cloudflare Pages

1. Entre em https://dash.cloudflare.com/ e abra Workers & Pages.
2. Selecione a opção de criar um projeto Pages, conecte GitHub e autorize o repositório 16fit.
3. Branch de produção: `main`; Framework preset: None; Build command: deixe vazio (ou `exit 0`); Build output directory: `public`; Root directory: raiz do repositório. Nenhuma variável de ambiente.
4. Deploy. Abra a URL HTTPS `*.pages.dev` exibida. Os próximos commits disparam novas publicações.
5. No Chrome Android, menu > Instalar aplicativo ou Adicionar à tela inicial. O shell funciona offline após a primeira visita bem-sucedida.

Docs: https://developers.cloudflare.com/pages/get-started/git-integration/ e https://developers.cloudflare.com/pages/framework-guides/deploy-anything/. A Cloudflare recomenda Workers Static Assets para novos projetos; Pages continua documentado e é o caminho escolhido aqui.

## O que testar

- Perfil e escala alternada; gerador local de musculação, corrida leve e híbrido; ficha ABC de adaptação.
- Marcar séries, editar carga e reps, cronômetro, salvar sessão, recarregar e verificar histórico e XP.
- Importar texto `Supino reto 3x12` e `Leg press 3x15`; revisar e salvar. CSV simples com nome,séries,reps e JSON com lista de objetos name,sets,reps também aceitos. PDF digital e OCR JPG/PNG usam bibliotecas externas via CDN, internet necessária; não foram validados com documentos reais. PDF escaneado deve ser convertido em imagem. Não suporta DOCX/XLSX ainda.
- Corrida GPS em primeiro plano ou registro manual; distância e pace aproximados. Bloqueio de tela pode interromper GPS; não use como único instrumento de segurança.
- Share: escolher atividade, foto, cores, formato e exportar PNG; traçado GPS simplificado, sem mapa de ruas. O compartilhamento depende do navegador; download como alternativa.
- AI Connect: copiar prompt e abrir ChatGPT/Gemini/Claude; sem conexão direta, custos de API não incluídos.

## Limites e privacidade

Beta local: não há cadastro, autenticação, sincronização entre aparelhos, painel admin, integração Xiaomi/Health Connect, pagamentos, mapas cartográficos ou biblioteca de 500 exercícios. Cada navegador tem seus dados, mas pessoas que compartilham o mesmo perfil de navegador também compartilham esses dados. Limpar dados do site apaga o histórico. Backup exportável (a restauração não está implementada). Não usar para armazenamento de dados sensíveis em aparelho compartilhado. Fotos de compartilhamento ficam apenas em memória. OCR/PDF carregam código de terceiros via CDN; revise dependências e política de privacidade antes de lançamento comercial. GPS pode revelar hábitos, mesmo com recorte do traçado. Não publique o backup.

O motor possui catálogo pequeno e regras simplificadas, não validadas clinicamente nem por profissional de educação física. Revise cada ficha e interrompa exercício com dor. Não é um plano individual de corrida de longa distância.

## Testes

`node test.js` testa regras básicas e parser. `node --check public/app.js` verifica sintaxe. Testes manuais em dispositivos reais e integração externa são necessários antes de produção.
