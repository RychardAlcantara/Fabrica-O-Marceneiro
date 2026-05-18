# Fábrica O Marceneiro — Landing Page

Landing page premium para captação de clientes de marcenaria, reformas e finalização de móveis planejados. Design moderno e sofisticado com paleta inspirada em madeira nogueira, carvão e detalhes em dourado.

## Stack

- **React 19** + **TypeScript**
- **TanStack Start** (full-stack com SSR)
- **Vite 7** (build)
- **Tailwind CSS v4** (design tokens em `src/styles.css`)
- **shadcn/ui** + **Radix UI** (componentes base)
- **Lucide React** (ícones)

## Estrutura

```
src/
├── assets/                 # Imagens (hero, antes/depois, logo)
├── components/
│   ├── landing/            # Seções da landing page
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── Services.tsx
│   │   ├── Problems.tsx
│   │   ├── BeforeAfter.tsx     # Slider interativo
│   │   ├── Differentials.tsx
│   │   ├── Testimonials.tsx
│   │   ├── FinalCTA.tsx
│   │   ├── Footer.tsx
│   │   └── WhatsAppFloat.tsx   # Botão flutuante
│   └── ui/                 # Componentes shadcn
├── lib/
│   └── whatsapp.ts         # Configuração do WhatsApp
├── routes/                 # Rotas (TanStack Router)
│   ├── __root.tsx
│   └── index.tsx
└── styles.css              # Design tokens (cores, gradientes, fontes)
```

## Como rodar

```bash
bun install
bun run dev
```

### Scripts

- `bun run dev` — servidor de desenvolvimento
- `bun run build` — build de produção
- `bun run preview` — preview do build
- `bun run lint` — checagem com ESLint
- `bun run format` — formatação com Prettier

## Configuração do WhatsApp

Edite `src/lib/whatsapp.ts` para inserir o número real:

```ts
export const WHATSAPP_NUMBER = "5511999999999"; // DDI + DDD + número
export const WHATSAPP_MESSAGE = "Olá! Vim pelo site e gostaria de solicitar um orçamento.";
```

## Identidade visual

Todas as cores, gradientes e sombras são definidas como tokens semânticos em `src/styles.css` (formato OKLCH). Para alterar a paleta, edite as variáveis em `:root` — todos os componentes se atualizam automaticamente.

- **Tipografia:** Playfair Display (títulos) + Inter (corpo)
- **Paleta:** carvão escuro, madeira nogueira, dourado premium

## Seções da landing

1. **Hero** — headline impactante + CTA
2. **Serviços** — grid com os serviços de marcenaria e reforma
3. **Problemas** — dores do cliente (marceneiro que abandonou, etc.)
4. **Antes e Depois** — slider comparativo interativo
5. **Diferenciais** — por que escolher a Fábrica O Marceneiro
6. **Depoimentos** — prova social estilo Google Reviews
7. **CTA Final** — captura de leads
8. **Footer** + **WhatsApp flutuante**

## SEO

Meta tags, Open Graph e Twitter Card configurados em `src/routes/__root.tsx`.

## Deploy

Projeto pronto para deploy via Lovable (Cloudflare Workers). Basta publicar pelo botão **Publish** no editor.
