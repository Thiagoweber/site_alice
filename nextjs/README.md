# AMV Advocacia — Landing Page (Next.js)

Site institucional da **AMV Advocacia**, dedicada ao Direito de Família e Sucessões.

Stack:

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS** (tokens) + CSS global (componentes nomeados)
- **next/font** com Cormorant Garamond + Manrope + JetBrains Mono (auto-hospedadas)

---

## 🚀 Como rodar localmente

```bash
cd nextjs
npm install        # ou: pnpm install / yarn
npm run dev        # http://localhost:3000
```

Build de produção:

```bash
npm run build
npm start
```

---

## ✍️ Onde editar o conteúdo

**Quase tudo está em um único arquivo: [`lib/site.ts`](./lib/site.ts)**.
Lá ficam:

- Nome da advogada, OAB, ano de fundação
- WhatsApp, telefone, e-mail, horário
- Endereço completo (rua, cidade, UF, CEP, link do Google Maps)
- URL do site (usada por SEO, sitemap e Open Graph)
- Lista de áreas de atuação
- Etapas do processo de trabalho
- Artigos publicados
- Perguntas frequentes

Todos os campos marcados com `[PLACEHOLDER]` precisam ser substituídos pelos dados reais antes do site ir ao ar.

> Os componentes leem esse arquivo, então mudar um número de telefone em `lib/site.ts` atualiza nav, hero, contato, footer e WhatsApp flutuante de uma só vez.

---

## 🖼 Imagens (placeholders)

Os retratos hoje são placeholders visuais. Substitua por imagens reais em `public/`:

| Onde | Arquivo sugerido | Proporção | Componente |
| --- | --- | --- | --- |
| Foto do Hero | `public/portrait.jpg` | 4:5 (ex.: 800×1000) | `components/Hero.tsx` |
| Retrato editorial (Sobre) | `public/portrait-editorial.jpg` | 3:4 (ex.: 900×1200) | `components/About.tsx` |
| Open Graph (compartilhamento) | `public/og.jpg` | 1200×630 | `app/layout.tsx` |
| Favicon | `public/favicon.ico` + `public/icon.svg` + `public/apple-touch-icon.png` | — | `app/layout.tsx` |

Quando substituir, troque o `<div className="ph">…</div>` pelo `<Image />` do Next:

```tsx
import Image from "next/image";

<Image
  src="/portrait.jpg"
  alt="Dra. Alice Vargas — Advogada de Família e Sucessões"
  fill
  className="object-cover rounded-lg"
  priority
/>
```

---

## 🔍 SEO — o que já está pronto

- **Metadata API** completa em `app/layout.tsx`: title template, description, keywords, authors, Open Graph, Twitter cards, robots, canonical, theme-color, ícones, viewport.
- **JSON-LD** com schema `LegalService` (essencial para advogados aparecerem bem no Google) **e** schema `FAQPage` (habilita rich snippet da seção de perguntas frequentes). Veja `lib/site.ts → legalServiceJsonLd()` e `faqJsonLd()`.
- **`app/sitemap.ts`** e **`app/robots.ts`** gerados automaticamente — acessíveis em `/sitemap.xml` e `/robots.txt`.
- Fontes auto-hospedadas via `next/font` (sem flash de fonte, melhor LCP).
- HTML semântico, `<h1>` único, hierarquia correta, `alt` em tudo que for imagem real.
- Cores com contraste AA, foco visível, atalhos de teclado nos accordions.

### Próximos passos quando você for ativar o SEO:

1. **Domínio**: atualize `SITE.seo.url` em `lib/site.ts` com o domínio definitivo.
2. **Google Search Console**: cadastre o domínio e descomente o bloco `verification` em `app/layout.tsx`.
3. **OG image**: crie uma imagem 1200×630 (com o monograma AMV + nome da advogada) e salve em `public/og.jpg`.
4. **Endereço real**: preencher `SITE.address` — inclusive `lat`/`lng` (pegue do Google Maps clicando com o botão direito no endereço → coordenadas). Isso melhora muito o SEO local.
5. **Endpoint do formulário**: hoje o form de contato só simula o envio. Você pode plugar o [Resend](https://resend.com), [Formspree](https://formspree.io) ou criar uma route handler `app/api/contact/route.ts`. Veja o `// TODO` em `components/Contact.tsx`.
6. **Analytics**: adicionar [Vercel Analytics](https://vercel.com/docs/analytics) ou Google Analytics 4 — basta um `<Script>` no layout.

---

## 📦 Deploy

A forma mais simples é Vercel:

1. Subir o projeto para um repositório (GitHub/GitLab).
2. Importar em [vercel.com/new](https://vercel.com/new).
3. Apontar o domínio.

Não precisa de banco de dados nem servidor extra.

---

## 📁 Estrutura

```
nextjs/
├─ app/
│  ├─ layout.tsx         ← Metadata SEO + fontes + JSON-LD
│  ├─ page.tsx           ← Página inicial (composição de componentes)
│  ├─ globals.css        ← Estilos globais
│  ├─ sitemap.ts         ← /sitemap.xml dinâmico
│  └─ robots.ts          ← /robots.txt dinâmico
├─ components/
│  ├─ Nav.tsx            ← Header sticky + menu mobile
│  ├─ Hero.tsx
│  ├─ Trust.tsx          ← Faixa de credibilidade
│  ├─ About.tsx
│  ├─ Areas.tsx          ← Áreas de atuação (grade escura)
│  ├─ Process.tsx        ← Accordion das etapas
│  ├─ Articles.tsx       ← Cards de artigos publicados
│  ├─ FAQ.tsx            ← Accordion de perguntas frequentes
│  ├─ CtaBand.tsx        ← Faixa de chamada para ação
│  ├─ Contact.tsx        ← Info + form + mapa
│  ├─ Footer.tsx
│  ├─ WhatsappFloat.tsx  ← Botão flutuante de WhatsApp
│  ├─ Monogram.tsx       ← Logo AMV
│  └─ Icons.tsx          ← SVGs inline
├─ lib/
│  └─ site.ts            ← ★ DADOS CENTRAIS (edite aqui)
├─ public/               ← (criar) imagens, favicon, og.jpg
├─ tailwind.config.ts
├─ next.config.mjs
├─ tsconfig.json
└─ package.json
```

---

## ⚖️ Conformidade com a OAB

O rodapé já contém o aviso exigido pelo **Provimento 205/2021 do CFOAB**.
Antes de publicar, revise junto com a Dra. Alice se:

- O OAB está correto.
- Não há promessas de resultado.
- Não há valores anunciados.
- Não há depoimentos de clientes com identificação.

---

## ✅ Checklist antes de publicar

- [ ] Preencher todos os `[PLACEHOLDER]` em `lib/site.ts`
- [ ] Substituir foto do hero (`public/portrait.jpg`)
- [ ] Substituir retrato editorial (`public/portrait-editorial.jpg`)
- [ ] Criar imagem Open Graph (`public/og.jpg`)
- [ ] Adicionar favicon
- [ ] Conectar formulário de contato a um endpoint real
- [ ] Atualizar `SITE.seo.url` com o domínio final
- [ ] Verificar OAB e disclaimer no footer
- [ ] Testar no celular real
- [ ] Submeter `sitemap.xml` ao Google Search Console
