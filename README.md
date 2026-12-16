# Guia do Primeiro Encontro

Site editorial estático para **guiadoprimeiroencontro.com**, construído com Astro, CSS próprio e JavaScript apenas nas interações. Não usa framework de interface, fontes remotas, rastreadores ou banco de dados.

## Conteúdo

- 24 sugestões em São Paulo, Rio de Janeiro, Belo Horizonte e Curitiba;
- filtros por categoria e faixa de preço;
- cinco artigos, incluindo 50 ideias de primeiro encontro;
- quiz de cinco perguntas, processado localmente;
- checklist gratuito, adaptado para impressão em uma página A4;
- newsletter com consentimento e endpoint configurável;
- SEO básico, sitemap, Open Graph, página 404, Termos e Condições e Política de Privacidade;
- ilustrações SVG autorais para capas editoriais e quiz;
- seis fotografias do Unsplash e Pexels, otimizadas em WebP e documentadas em `IMAGE_CREDITS.md` e `/creditos/`.

## Rodar localmente

Requer Node.js 22.12 ou superior.

```bash
npm install
npm run dev
```

O Astro informa o endereço local, normalmente `http://localhost:4321`.

## Verificar e publicar

```bash
npm run check
npm run build
npm run preview
```

A publicação fica em `dist/`. A produção usa DigitalOcean App Platform, com o repositório GitHub apenas como código-fonte. O domínio `guiadoprimeiroencontro.com` usa Cloudflare para DNS e GoDaddy como registradora. O workflow do GitHub Pages permanece disponível apenas como prévia técnica, não como destino de produção.

## Ativar a newsletter

1. Copie `.env.example` para `.env`.
2. Configure `PUBLIC_NEWSLETTER_ENDPOINT` com a URL HTTPS de uma API do provedor de e-mail ou de uma função serverless própria.
3. A API deve aceitar `POST` com JSON e CORS para o domínio do site:

```json
{
  "email": "pessoa@exemplo.com",
  "source": "home-newsletter",
  "consent": true,
  "consentAt": "2026-12-16T12:00:00.000Z",
  "consentText": "Concordo em receber os conteúdos e posso cancelar quando quiser.",
  "policyVersion": "2026-12-16",
  "policyUrl": "https://guiadoprimeiroencontro.com/privacidade/"
}
```

Uma resposta `2xx` confirma o envio. Recomenda-se double opt-in, rate limiting no servidor e descadastro em um clique. Não coloque chaves secretas em variáveis `PUBLIC_*`. Sem o endpoint, a interface informa claramente que o cadastro não está conectado e não mostra sucesso falso.

`PUBLIC_QUIZ_ENDPOINT` está reservado para uso futuro; as respostas do quiz não são enviadas atualmente.

## Editar conteúdo

Todo o conteúdo estruturado está em `src/data/content.ts`:

- `cities`: cidades e sugestões;
- `articles`: artigos e seções;
- `quizQuestions` e `quizProfiles`: perguntas e resultados.

Os preços são estimativas editoriais. Revise locais, endereços, horários, valores e acessibilidade antes de publicar e periodicamente depois disso. Ao adicionar links patrocinados ou de afiliado, identifique a relação comercial no conteúdo.

## Dados legais e publicação

`src/data/legal.ts` reúne os dados do controlador e da hospedagem exibidos nas páginas legais. A controladora informada e autorizada para esta versão é Loja da Cidade LTDA, CNPJ 39.930.872/0001-94. A hospedagem de produção é a DigitalOcean App Platform. `legalPreview` está desativado; os avisos de homologação não aparecem e as páginas legais podem ser indexadas. A newsletter permanece inativa até que um provedor real, seus processos de consentimento, descadastro e retenção sejam configurados.

## Estrutura

- `src/pages/`: rotas estáticas e páginas dinâmicas de cidades/artigos;
- `src/components/`: cabeçalho, cartões, formulário e rodapé;
- `src/styles/global.css`: design responsivo e estilos de impressão;
- `public/downloads/`: checklist gratuito;
- `public/`: favicon, imagem social e robots.txt.
