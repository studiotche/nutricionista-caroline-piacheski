# Nutricionista Caroline Piacheski — Site Institucional

Site institucional estático, responsivo e otimizado para SEO local da **Caroline Piacheski** (CRN2 21459D), nutricionista esportiva em Sapucaia do Sul/RS (com atendimento também em Esteio e online), com dados estruturados (Schema.org) e conversão via WhatsApp.

Base: template Astro do Studio Tchê (mesma estrutura, classes e fontes Newsreader + DM Sans dos sites da [Lenara Limberger](https://github.com/studiotche/nutricionista-lenara-limberger) e da [Talia Guimarães](https://github.com/studiotche/nutricionista-talia-guimaraes)), com a paleta da identidade visual dela: vinho do monograma "CP" (`#6B0F24`; `#5A0B22` nos blocos escuros e `#8E1B3A` nos destaques dos títulos), creme rosado dos posts (`#F5ECE6`) e o dourado da estrela do logo (`#C9A27A`; `#E3C29B` sobre o vinho e caramelo `#8A5A34` nas etiquetas, para ter contraste). O token `--block` define o fundo dos blocos escuros (faixa de diferenciais, Sobre, contato e rodapé).

## Stack

- [Astro](https://astro.build/) 6
- TypeScript
- CSS com design tokens (`src/styles/global.css`)
- `@astrojs/sitemap`

## Conteúdo

Todos os dados estão em `src/data/site.ts`. Fontes usadas:

- Perfil no Google ("Nutricionista Caroline Piacheski"): endereço, telefone, horários, acessibilidade, formas de pagamento, nota 5,0 (10 avaliações), depoimentos, fotos e a publicação do Método Constância que Emagrece (com o CRN2 21459D e os atendimentos em Esteio, Sapucaia do Sul e online).
- Página de links ([inforempresa.com.br/nutricarolpiacheski](https://inforempresa.com.br/nutricarolpiacheski)): "Quem sou", serviços, diferencial e o que o paciente recebe.
- Instagram [@nutri_carolpiacheski](https://www.instagram.com/nutri_carolpiacheski/): bio, logo, cores e o carrossel "Quem é a Caroline fora das redes sociais" (formação, missão e as fotos com o livro TACO).

## Logo

Recriado em vetor a partir do logo dos posts dela: monograma "CP" com a estrela dourada, "Caroline Piacheski" e "Nutricionista | CRN2 – 21459D", em Cormorant Garamond (a fonte mais próxima da original). Versão horizontal no cabeçalho e branca no rodapé. Se ela tiver os arquivos originais do logo, vale substituir.

## Imagens que mudam por cliente

Em `public/assets/images/`:

| Imagem | Arquivo | Tamanho | Origem |
| --- | --- | --- | --- |
| Fundo do hero (desktop e celular) | `hero-caroline-piacheski.webp` · `hero-mobile-caroline-piacheski.webp` | 1920×1000 (lado esquerdo clareado para o texto) · 800×850 | Foto dela com o livro TACO (Instagram) |
| Prévia de link (Open Graph) | `og-caroline-piacheski.webp` | 1200×630 | Hero + logo |
| Sobre a profissional | `sobre-caroline-piacheski.webp` | 920×1200 | Foto do limão (Google) |
| Atendimento online | `atendimento-online-caroline-piacheski.webp` | 1160×760 | Google |
| Estudo (no lugar do atendimento) | `estudo-caroline-piacheski.webp` | 1160×760 | Foto dela com o livro TACO, recorte do rosto ao livro (Instagram) |
| Favicon | `favicon-caroline-piacheski.webp` | 256×256 | Monograma do logo |

## Pendências antes da publicação definitiva

- Confirmar o endereço de atendimento em **Esteio** (hoje o site só cita a cidade).
- Confirmar um **e-mail** de contato (campo `email`, hoje vazio).
- Fotos: as imagens vieram do Google e do Instagram, em resolução limitada (a do Sobre foi ampliada). Se ela tiver o ensaio original em alta, vale trocar o hero, o Sobre e a foto do estudo.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

O deploy no GitHub Pages roda pelo workflow `.github/workflows/astro.yml` a cada push na `main`.
