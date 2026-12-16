# Auditoria — Google Search Essentials

Data: 16 de dezembro de 2026

## Escopo

Avaliação do Guia do Primeiro Encontro segundo os Fundamentos da Pesquisa Google e as políticas de spam para pesquisa na web. Não é certificação do Google, garantia de indexação/ranking ou revisão de AdSense. Core Web Vitals com dados reais de usuários ainda não foram medidos.

## Resultado

**A prévia apresenta boa conformidade técnica e editorial. A produção está bloqueada porque `https://guiadoprimeiroencontro.com/` respondeu HTTP 503 “Service Unavailable” durante o teste.**

## Verificações aprovadas

- 18 páginas do sitemap testadas na cópia publicada, todas com HTTP 200.
- Títulos e descrições presentes e sem duplicatas.
- Um `h1` por página.
- Canonicals apontam para a URL final correspondente em `guiadoprimeiroencontro.com`.
- Nenhuma página pública do sitemap com `noindex`.
- Todas as imagens possuem atributo `alt`; imagens decorativas usam `alt` vazio.
- JSON-LD válido, com tipos `WebSite` e `Article`, sem avaliações ou classificações inventadas.
- Links internos rastreáveis com `href`.
- `robots.txt`, `sitemap-index.xml` e `sitemap-0.xml` acessíveis.
- Página inexistente retorna HTTP 404 e possui `noindex`.
- Conteúdo principal gerado em HTML estático; o quiz não bloqueia o acesso aos artigos.
- Layout responsivo, sem rolagem horizontal nos testes realizados.
- Nenhum script publicitário, iframe de terceiros, redirect enganoso, download executável ou funcionalidade falsa identificado.
- Formulário sem provedor informa indisponibilidade em vez de simular cadastro.
- Não foram encontrados cloaking, keyword stuffing, texto oculto para manipulação, link schemes, afiliados sem valor agregado ou geração artificial de páginas em escala.

## Bloqueador para produção

O domínio final retornou HTTP 503. Concluir a publicação na DigitalOcean App Platform, os registros no Cloudflare e os nameservers na GoDaddy. Depois, repetir os testes no domínio final, inclusive HTTPS, `www`, 404, robots e sitemap.

A prévia `mpmarketing-br.github.io` não deve ser enviada ao Search Console como propriedade principal. Quando o domínio final estiver ativo, evitar manter cópias públicas duplicadas sem necessidade; os canonicals já apontam para o domínio final.

## Recomendações contínuas

1. Revisar preços, endereços, acessibilidade e funcionamento dos locais periodicamente.
2. Preservar conteúdo original e útil; não criar dezenas de páginas de cidades ou artigos superficialmente equivalentes para ocupar palavras-chave.
3. Em futuros links pagos ou de afiliado, identificar comercialmente e usar `rel="sponsored"`.
4. Não adicionar avaliações, estrelas, autores, números de usuários ou resultados de quiz como prova social sem base real.
5. Após a produção, cadastrar o domínio no Search Console, enviar `https://guiadoprimeiroencontro.com/sitemap-index.xml` e acompanhar indexação, segurança e ações manuais.
6. Medir Core Web Vitals e experiência móvel no domínio final. As otimizações atuais reduzem peso, mas não substituem medição.
7. Se anúncios forem incluídos, fazer uma revisão separada das políticas do AdSense e de consentimento/cookies aplicável.

## Fontes oficiais

- https://developers.google.com/search/docs/essentials?hl=pt-br
- https://developers.google.com/search/docs/essentials/spam-policies?hl=pt-br
