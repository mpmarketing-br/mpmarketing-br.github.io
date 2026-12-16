# Prompt — publicar na DigitalOcean e configurar Cloudflare/GoDaddy

Preciso publicar o site estático `guiadoprimeiroencontro.com` usando **DigitalOcean App Platform**, como já fizemos em outros projetos. O código está em `https://github.com/mpmarketing-br/mpmarketing-br.github.io`. O GitHub deve ser usado apenas como repositório de código-fonte, não como hospedagem de produção. O build já foi validado e a pasta publicável é `dist/`.

Arquitetura desejada:
- DigitalOcean App Platform: hospedagem e deploy.
- Cloudflare: gerenciamento do DNS.
- GoDaddy: registradora do domínio e alteração dos nameservers.
- GitHub: somente código e histórico; não configurar GitHub Pages.

Use minhas sessões já autenticadas no navegador. Nunca peça, leia, copie ou armazene senhas, cookies, tokens ou códigos MFA. Se houver login, MFA, captcha ou autorização OAuth, pare e peça que eu conclua manualmente.

## Regras de segurança

1. Comece em modo somente leitura e mostre o estado atual do domínio, do DNS e dos apps DigitalOcean relacionados.
2. Não altere outros domínios, apps, projetos, repositórios ou serviços.
3. Não apague nem altere registros MX, TXT, SPF, DKIM, DMARC ou outros registros de e-mail e verificação.
4. Antes de excluir ou substituir um registro existente, mostre qual é e peça minha confirmação específica.
5. Se houver um site ativo no domínio, alerte-me sobre possível indisponibilidade antes da mudança.
6. Não crie nem exclua repositórios no GitHub. Não configure nem desative o GitHub Pages.
7. Não compre recursos nem altere planos. Use um recurso Static Site elegível ao plano gratuito se disponível; se houver cobrança, mostre o valor e peça autorização antes de criar.
8. Não configure registros para `mpmarketing-br.github.io` e não use os IPs do GitHub Pages.
9. Ao final, informe exatamente o que foi alterado, o que está pendente e os resultados dos testes. Não afirme que algo funcionou sem verificar.

## Etapa 1 — Preparar o domínio no Cloudflare

1. Abra `https://dash.cloudflare.com/`.
2. Adicione `guiadoprimeiroencontro.com` como uma zona no plano Free, caso ainda não exista.
3. Revise os registros encontrados pela varredura antes de continuar.
4. Preserve registros existentes de e-mail, verificações e serviços não relacionados.
5. Anote os dois nameservers atribuídos pelo Cloudflare; não presuma quais são.
6. Mostre os registros existentes e qualquer conflito antes de prosseguir.

## Etapa 2 — Criar o app na DigitalOcean

1. Abra `https://cloud.digitalocean.com/apps` e verifique se já existe um app para este site. Não crie duplicata sem antes mostrar o app existente.
2. Escolha **Create App → GitHub** e selecione somente `mpmarketing-br/mpmarketing-br.github.io`.
3. Se a autorização OAuth do GitHub for necessária, pare e peça que eu conclua manualmente.
4. Nome sugerido: `guia-do-primeiro-encontro`.
5. Configure o recurso como **Static Site**, não como Web Service.
6. Use:
   - Source directory/root: `/`
   - Production branch: `main`
   - Framework: `Astro` ou Node.js estático, conforme as opções disponíveis
   - Build command: `npm ci && npm run build`
   - Output directory: `dist`
   - Node.js, se solicitado: `22`
   - Deploy automatically on push: ativado
7. Não configure segredos nem variáveis de newsletter; elas não existem nesta versão.
8. Revise o plano e qualquer cobrança antes de criar o app.
9. Inicie o deploy e acompanhe os logs até o resultado real.
10. Informe a URL `*.ondigitalocean.app` gerada e qualquer erro exato de build.

## Etapa 3 — Adicionar os domínios na DigitalOcean

1. No app, abra **Settings → Domains** ou a área equivalente.
2. Adicione `guiadoprimeiroencontro.com`.
3. Adicione também `www.guiadoprimeiroencontro.com`.
4. Informe que o DNS é gerenciado externamente no Cloudflare.
5. Copie os alvos DNS exibidos pela DigitalOcean. Não presuma o hostname nem invente registros.
6. Mostre os registros solicitados antes de criá-los no Cloudflare.

## Etapa 4 — Criar os registros no Cloudflare

1. Na zona `guiadoprimeiroencontro.com`, abra **DNS → Records**.
2. Crie exatamente os registros solicitados pela DigitalOcean, normalmente:
   - `CNAME` para `@` apontando ao hostname `*.ondigitalocean.app` informado, usando o flattening do Cloudflare;
   - `CNAME` para `www` apontando ao hostname informado.
3. Use `DNS only`, sem nuvem laranja, durante a validação e emissão do certificado.
4. Se existirem registros A, AAAA ou CNAME conflitantes para `@` ou `www`, mostre-os e peça confirmação antes de substituí-los.
5. Preserve todos os registros de e-mail e verificação.
6. Volte à DigitalOcean, solicite a validação e aguarde o certificado TLS.
7. Não ative proxy no Cloudflare sem antes confirmar compatibilidade e necessidade.

## Etapa 5 — Alterar os nameservers na GoDaddy

1. Abra `https://dcc.godaddy.com/domains/` e selecione somente `guiadoprimeiroencontro.com`.
2. Mostre os nameservers atuais antes de alterá-los.
3. Substitua-os pelos dois nameservers atribuídos pelo Cloudflare.
4. Salve e conclua qualquer verificação de titularidade. Se houver MFA ou confirmação por e-mail, peça que eu faça manualmente.
5. Volte ao Cloudflare e solicite uma nova verificação dos nameservers.
6. Não presuma que a propagação terminou; informe o estado real da zona.

## Etapa 6 — Verificação final

Teste e informe status HTTP, redirecionamentos e validade do HTTPS:

- `https://guiadoprimeiroencontro.com/`
- `https://www.guiadoprimeiroencontro.com/`
- `https://guiadoprimeiroencontro.com/privacidade/`
- `https://guiadoprimeiroencontro.com/termos/`
- a URL `*.ondigitalocean.app` gerada.

Confirme que as páginas carregam sem erros de recursos e que domínio raiz e `www` apresentam o mesmo site. Teste também um novo deploy automático apenas se eu autorizar um commit de verificação. Se algo falhar, informe o erro exato e não altere registros não relacionados para tentar contorná-lo.
