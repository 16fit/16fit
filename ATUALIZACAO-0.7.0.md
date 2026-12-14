# 16FIT 0.7.0 — Athlete Performance

Base: 0.6.1, logo original preservado. Envie a pasta public inteira à raiz do repositório existente; preserve cloud-config.js e push-config.js já configurados. Não altere o comando de deploy do Worker. Faça backup antes. O service worker usa cache novo.

Perfil: nome, nascimento, idade calculada, altura, objetivo e avatar local. Share: avatar circular com borda da cor escolhida, opção para ocultar. Performance: mapa SVG interativo frente/costas com contagem de séries em 7/30 dias; medalhas baseadas em histórico; medidas em cm e comparação de duas fotos; recordes de cargas; replay acelerado de traçado GPS com marcador; biblioteca com esquemas animados para algumas categorias e links de busca de vídeos externos.

Fotos comprimidas e guardadas separadamente no armazenamento local; não integram backup JSON ou nuvem. O perfil textual e medidas integram o backup manual existente. Não há CPF. Não há nova integração externa. Mapa muscular não é 3D fotorrealista; demonstrações não são vídeos profissionais nem específicas de todos os aparelhos. Replay não mostra ruas nem exporta vídeo. Ranking online e integração automática com relógios não foram implementados. Os serviços Supabase e OneSignal continuam dependentes de configuração anterior.

Validação: quatro testes existentes e sintaxe JS aprovados. O ambiente bloqueou navegação Chromium; não houve teste visual ou de interação em navegador.
