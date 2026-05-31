// ============================================================================
// CONFIGURAÇÃO CENTRAL DO SITE
// ----------------------------------------------------------------------------
// Edite este arquivo para atualizar dados de contato, endereço, OAB, etc.
// Os valores marcados com [PLACEHOLDER] precisam ser substituídos.
// ============================================================================

export const SITE = {
  // === IDENTIDADE ===
  brand: {
    name: "Alice Vargas Advogada",
    short: "AMV",
    lawyer: "Alice M. Vargas",                       // [PLACEHOLDER] Nome completo
    oab: "OAB/UF 000.000",                           // [PLACEHOLDER] Número OAB
    practice: "Direito de Família e Sucessões",
    foundedYear: 2020,                               // [PLACEHOLDER] Ano de fundação (para schema)
  },

  // === SEO / DOMÍNIO ===
  seo: {
    // Quando tiver o domínio, troque aqui. Esse valor é usado em sitemap, OG, canonical etc.
    url: "https://www.amvadvocacia.com.br",         // [PLACEHOLDER]
    locale: "pt_BR",
    twitterHandle: "",                              // opcional
    ogImage: "/og.jpg",                             // colocar 1200x630 em /public/og.jpg
  },

  // === CONTATO ===
  contact: {
    // Formato internacional sem espaços, ex: 5511999999999
    whatsappRaw: "5500000000000",                    // [PLACEHOLDER]
    whatsappDisplay: "(00) 00000-0000",              // [PLACEHOLDER]
    phone: "(00) 0000-0000",                         // [PLACEHOLDER]
    phoneRaw: "+550000000000",                       // [PLACEHOLDER] tel: link
    email: "contato@amvadvocacia.com.br",            // [PLACEHOLDER]
    hours: "Seg a Sex · 09h às 18h",                 // [PLACEHOLDER]
    hoursSchema: ["Mo-Fr 09:00-18:00"],              // ISO p/ schema.org
  },

  // === ENDEREÇO ===
  address: {
    line1: "Rua Exemplo, 000 — Sala 00",             // [PLACEHOLDER]
    line2: "Bairro · Cidade/UF — CEP 00000-000",     // [PLACEHOLDER]
    street: "Rua Exemplo, 000",                      // [PLACEHOLDER]
    city: "Cidade",                                  // [PLACEHOLDER]
    region: "UF",                                    // [PLACEHOLDER] sigla do estado
    postalCode: "00000-000",                         // [PLACEHOLDER]
    country: "BR",
    // Cole aqui o link completo do Google Maps do escritório.
    mapsUrl: "https://www.google.com/maps",          // [PLACEHOLDER]
    // Coordenadas opcionais (melhora SEO local).
    lat: 0,                                          // [PLACEHOLDER]
    lng: 0,                                          // [PLACEHOLDER]
  },

  // === IMAGENS ===
  // Placeholders Unsplash. Quando tiver as fotos reais, salve em /public e
  // troque os paths para /portrait.jpg etc.
  images: {
    heroPortrait:  "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=900&h=1125&fit=crop&q=80",
    aboutPortrait: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=900&h=1200&fit=crop&q=80",
    mapBackdrop:   "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&h=675&fit=crop&q=80",
  },

  // === ÁREAS DE ATUAÇÃO ===
  areas: [
    {
      n: "01",
      title: "Divórcio e dissolução de união estável",
      desc: "Consensual ou litigioso, judicial ou extrajudicial. Cuido da partilha de bens, alimentos e guarda em uma única estratégia.",
    },
    {
      n: "02",
      title: "Pensão Alimentícia",
      desc: "Fixação, revisão, exoneração e execução. Inclusive nos casos em que é preciso localizar bens em nome do devedor.",
    },
    {
      n: "03",
      title: "Guarda e Convivência",
      desc: "Guarda compartilhada ou unilateral, regulamentação de visitas e mudanças de cidade — sempre com foco no melhor interesse da criança.",
    },
    {
      n: "04",
      title: "Inventário",
      desc: "Inventário extrajudicial e judicial, inclusive com herdeiros em outras cidades ou países. Conduzo do levantamento de bens à formalização final.",
    },
    {
      n: "05",
      title: "União Estável",
      desc: "Formalização e dissolução de união estável, escolha de regime de bens e pactos antenupciais sob medida para o seu projeto de vida.",
    },
    {
      n: "06",
      title: "Testamento",
      desc: "Testamento, doação, holding familiar e estratégias para proteger o patrimônio e evitar litígios entre herdeiros.",
    },
  ],

  // === PROCESSO DE TRABALHO ===
  process: [
    {
      step: "01",
      title: "Agende sua consulta",
      body: "Entre em contato pelo WhatsApp e marque um horário para conversar sobre a sua situação. O atendimento pode ser online ou presencial.",
    },
    {
      step: "02",
      title: "Reunião inicial",
      body: "Neste primeiro momento, vamos entender os detalhes do seu caso, analisar documentos básicos e identificar os próximos passos mais adequados.",
    },
    {
      step: "03",
      title: "Planejamento estratégico",
      body: "Após a análise, apresento as melhores opções jurídicas para resolver a questão, focando sempre na proteção dos seus direitos e do seu patrimônio.",
    },
    {
      step: "04",
      title: "Ação e acompanhamento",
      body: "Iniciamos os procedimentos necessários (judiciais ou extrajudiciais). Você será informado(a) de cada andamento de forma clara e transparente.",
    },
  ],

  // === ARTIGOS PUBLICADOS ===
  articles: [
    { title: "O que acontece com a conta conjunta quando um dos titulares falece?", reads: "18,5K", topic: "Sucessões",
      img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=500&fit=crop&q=80" },
    { title: "Um familiar faleceu. Quem paga as despesas do funeral?", reads: "8.967", topic: "Sucessões",
      img: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=800&h=500&fit=crop&q=80" },
    { title: "4 dicas para localizar bens em nome do devedor de alimentos", reads: "2.740", topic: "Alimentos",
      img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&h=500&fit=crop&q=80" },
    { title: "Inventário extrajudicial com herdeiros à distância", reads: "468", topic: "Inventário",
      img: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=500&fit=crop&q=80" },
    { title: "5 motivos para formalizar a vida a dois", reads: "78", topic: "União Estável",
      img: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&h=500&fit=crop&q=80" },
    { title: "Qual a importância de formalizar o fim do relacionamento?", reads: "70", topic: "Divórcio",
      img: "https://images.unsplash.com/photo-1471107340929-a87cd0f5b5f3?w=800&h=500&fit=crop&q=80" },
  ],

  // === PERGUNTAS FREQUENTES ===
  faq: [
    {
      q: "Posso ser atendida(o) totalmente online?",
      a: "Sim. Boa parte dos meus atendimentos hoje é por videoconferência — inclusive divórcios, inventários e revisões de pensão. O atendimento presencial continua disponível para quem prefere.",
    },
    {
      q: "Quanto custa um divórcio ou inventário?",
      a: "Depende da complexidade, do volume de bens e do nível de consenso entre as partes. Na primeira conversa eu apresento o orçamento de forma transparente, com todas as variáveis explicadas. Não trabalho com surpresas.",
    },
    {
      q: "Inventário sempre precisa de processo judicial?",
      a: "Não. Quando todos os herdeiros são maiores, capazes e estão de acordo, o inventário pode ser feito em cartório (extrajudicial) — muito mais rápido e econômico, mesmo com herdeiros em outras cidades ou países.",
    },
    {
      q: "É possível negociar guarda e pensão de forma amigável?",
      a: "Sim, e quase sempre é o melhor caminho. Acordos bem feitos são mais duradouros, menos desgastantes e preservam o relacionamento entre as famílias — especialmente quando há filhos envolvidos.",
    },
    {
      q: "Como funciona o sigilo das informações?",
      a: "Tudo o que você me conta é coberto por sigilo profissional, garantido pela OAB e pela legislação brasileira. Inclusive a primeira conversa, mesmo que você decida não seguir comigo depois.",
    },
  ],
};

// ============================================================================
// HELPERS
// ============================================================================

/** Gera link do WhatsApp com mensagem pré-preenchida. */
export function waLink(message?: string): string {
  const text = encodeURIComponent(
    message || "Olá, Dra. Alice. Gostaria de falar sobre meu caso."
  );
  return `https://wa.me/${SITE.contact.whatsappRaw}?text=${text}`;
}

/** Schema.org JSON-LD para LegalService (essencial para SEO local de advogados). */
export function legalServiceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: SITE.brand.name,
    description: `Advocacia dedicada ao ${SITE.brand.practice}. Atendimento humanizado e estratégico em divórcio, pensão, inventário, guarda e planejamento sucessório.`,
    url: SITE.seo.url,
    image: `${SITE.seo.url}${SITE.seo.ogImage}`,
    telephone: SITE.contact.phoneRaw,
    email: SITE.contact.email,
    priceRange: "$$",
    foundingDate: String(SITE.brand.foundedYear),
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country,
    },
    geo:
      SITE.address.lat && SITE.address.lng
        ? {
            "@type": "GeoCoordinates",
            latitude: SITE.address.lat,
            longitude: SITE.address.lng,
          }
        : undefined,
    openingHoursSpecification: SITE.contact.hoursSchema.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
      description: h,
    })),
    areaServed: { "@type": "City", name: SITE.address.city },
    serviceType: SITE.areas.map((a) => a.title),
    founder: {
      "@type": "Person",
      name: SITE.brand.lawyer,
      jobTitle: "Advogada",
      identifier: SITE.brand.oab,
    },
  };
}

/** Schema.org JSON-LD para FAQPage — habilita rich snippets de FAQ no Google. */
export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: SITE.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
