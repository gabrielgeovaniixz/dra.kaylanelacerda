# Guia rápido de edição

Todo o conteúdo fica em `src/data/siteData.js`. As cores e fontes ficam no
bloco `:root` no topo de `src/index.css`.

## Contato, endereço e horários
Edite o objeto `contact`. Campos vazios (`""`) não aparecem no site.
O telefone também está no bloco JSON-LD do `index.html`.

## Tratamentos
Edite a lista `treatments`. Ela alimenta a seção Tratamentos e o agendamento.

## Antes e depois / depoimentos
As listas `results` e `testimonials` estão vazias, por isso as seções não
aparecem. Preencha somente com casos e depoimentos reais e autorizados;
há um modelo comentado acima de cada lista.

## Fotos (public/assets/images/)
- `kaylane-retrato-v2-*.webp` (cinco larguras, de 400 a 1210): retrato recortado
  da abertura (fundo transparente)
- `kaylane-jaleco.webp`: recorte da seção Tratamentos (fundo transparente)
- `kaylane-sobre.webp` e `kaylane-sobre-480.webp`: foto da seção Sobre
- `compartilhar.jpg`: imagem exibida ao compartilhar o link (1200x630)

## Antes de publicar
Na Vercel o endereço é detectado sozinho. Para fixar um domínio, preencha `siteUrl` em `siteData.js`.
O build gera o link canônico, a imagem de compartilhamento e o sitemap.

## Crédito do rodapé
Edite `credit` em `siteData.js`.
