// Fontes dos dados (consultadas em dez/2026):
// - Perfil no Google ("Nutricionista Caroline Piacheski"): endereço em Sapucaia do Sul, telefone, horários,
//   acessibilidade, formas de pagamento, nota 5,0 (10 avaliações), depoimentos, a foto do limão e a do atendimento
//   online, e a publicação do Método Constância que Emagrece (CRN2 21459D · atendimentos em Esteio, Sapucaia do Sul e online).
// - Página de links (inforempresa.com.br/nutricarolpiacheski): "Quem sou", serviços, diferencial, para quem é,
//   o que o paciente recebe e o Método Performance em Movimento.
// - Instagram @nutri_carolpiacheski: bio, logo (monograma "CP" em vinho com a estrela dourada), cores e o carrossel
//   "Quem é a Caroline fora das redes sociais" (formação, missão e as fotos dela com o livro TACO).

const googleProfile =
  "https://www.google.com/maps/place/Nutricionista+Caroline+Piacheski/@-29.8278765,-51.152848,17z/data=!4m6!3m5!1s0x95196fa5bf205ff9:0x4ae7a8cb4ba9ba4c!8m2!3d-29.8278765!4d-51.152848!16s%2Fg%2F11n3ntg7q_";

export const site = {
  name: "Caroline Piacheski",
  shortName: "Nutri Carol",
  role: "Nutricionista",
  fullRole: "Nutricionista esportiva em emagrecimento, hipertrofia e performance",
  city: "Sapucaia do Sul",
  state: "RS",
  region: "Sapucaia do Sul · Centro",
  neighborhood: "Centro",
  crn: "CRN2 21459D",
  credentials:
    "Nutricionista · CRN2 21459D · Pós-graduação em Nutrição Esportiva e em Terapia Cognitivo-Comportamental · Método Constância que Emagrece",
  phoneDisplay: "(51) 99370-5534",
  phoneLink: "5551993705534",
  telLink: "tel:+5551993705534",
  // TODO: confirmar um e-mail de contato com a profissional (fica de fora do site enquanto vazio).
  email: "",
  instagram: "https://www.instagram.com/nutri_carolpiacheski/",
  youtube: "",
  tiktok: "",
  threads: "",
  // Sem página no Facebook nem perfil no Doctoralia confirmados: os links ficam de fora enquanto vazios.
  facebook: "",
  doctoralia: "",
  googleReview: "",
  hours: [
    { days: "Segunda a quinta", time: "8h às 21h" },
    { days: "Sexta", time: "8h às 19h" },
    { days: "Sábado", time: "8h às 17h30" },
  ],
  hoursSchema: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday"], opens: "08:00", closes: "21:00" },
    { days: ["Friday"], opens: "08:00", closes: "19:00" },
    { days: ["Saturday"], opens: "08:00", closes: "17:30" },
  ],
  googleProfile,
  googleRating: {
    score: "5,0",
    count: 10,
  },
  geo: {
    latitude: -29.8278765,
    longitude: -51.152848,
  },
  streetAddress: "R. Mal. Deodoro, 99",
  postalCode: "93230-424",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=-29.8278765,-51.152848&z=17&hl=pt-BR&output=embed",
  mapsUrl: googleProfile,
  seo: {
    title: "Nutricionista em Sapucaia do Sul | Caroline Piacheski · Emagrecimento e Nutrição Esportiva",
    description:
      "Nutricionista em Sapucaia do Sul/RS. Caroline Piacheski (CRN2 21459D): nutrição esportiva para emagrecimento, hipertrofia e performance, com o Método Constância que Emagrece. Atendimento em Sapucaia do Sul, Esteio e online.",
    url: "https://studiotche.github.io/nutricionista-caroline-piacheski/",
    // Imagem de compartilhamento própria: o fundo do hero é largo e cortaria mal nas prévias de link.
    ogImage: "/assets/images/og-caroline-piacheski.webp",
  },
  hero: {
    eyebrow: "Nutrição esportiva · Sapucaia do Sul, Esteio e online",
    title: "Nutricionista em Sapucaia do Sul, Caroline Piacheski",
    titleHighlight: "Caroline Piacheski",
    floatingKicker: "Estratégia certa,",
    floatingTitle: "resultado real.",
    description:
      "Você não precisa de mais disciplina: precisa de uma estratégia alimentar que funcione na sua rotina. Emagrecimento, hipertrofia e performance com método, sem dietas restritivas e com acompanhamento semanal.",
  },
  about: {
    eyebrow: "Muito prazer, sou a Carol!",
    title: "Nutrição sem terrorismo, com estratégia",
    titleHighlight: "com estratégia",
    paragraphs: [
      "Sou Caroline Piacheski, nutricionista esportiva focada em emagrecimento, performance e hipertrofia. Me formei em Nutrição pela Uniasselvi, tenho pós-graduação em Nutrição Esportiva e em Terapia Cognitivo-Comportamental e sigo em constante atualização.",
      "Meu trabalho é ajudar quem já tentou de tudo, ou quem quer evoluir de forma estruturada, a ter resultado com método, e não na base da restrição ou da tentativa e erro. O plano alimentar não é engessado: ele parte da sua rotina, das suas preferências e dos seus objetivos.",
      "Sou mãe da Agatha, apaixonada por esporte (musculação, boxe, vôlei e, principalmente, futebol) e atendo em Sapucaia do Sul, em Esteio e online.",
    ],
    monogram: "CP",
    monogramCaption: "constância que emagrece",
  },
  trust: [
    "Método Constância que Emagrece · 90 dias",
    "Atendimento em Sapucaia do Sul, Esteio e online",
    "Nota 5,0 nas avaliações do Google",
  ],
  // Textos alternativos das quatro imagens que mudam por cliente.
  alts: {
    hero: "Nutricionista Caroline Piacheski, de blazer branco e blusa lilás, segurando o livro da tabela TACO junto à janela",
    about: "Nutricionista Caroline Piacheski, de blazer branco e vestido preto, segurando uma fatia de limão em frente ao rosto",
    consultorio:
      "Consulta online com a nutricionista Caroline Piacheski: notebook com a videochamada e a apresentação sobre suplementos",
    atendimento: "Nutricionista Caroline Piacheski, de blazer branco e blusa lilás, com o livro da tabela TACO, olhando pela janela",
  },
  assets: {
    logo: "/assets/images/logo-nutricionista-caroline-piacheski.svg",
    logoWhite: "/assets/images/logo-nutricionista-caroline-piacheski-branco.svg",
    hero: "/assets/images/hero-caroline-piacheski.webp",
    heroMobile: "/assets/images/hero-mobile-caroline-piacheski.webp",
    about: "/assets/images/sobre-caroline-piacheski.webp",
    processBg: "/assets/images/fundo-folhas-caroline-piacheski.webp",
    favicon: "/assets/images/favicon-caroline-piacheski.webp",
    consultorio: "/assets/images/atendimento-online-caroline-piacheski.webp",
    atendimento: "/assets/images/estudo-caroline-piacheski.webp",
  },
} as const;

export const specialties = [
  {
    number: "01",
    icon: "/assets/images/maca.svg",
    title: "Emagrecimento com Estratégia",
    text: "Perda de gordura com método, sem radicalismo: o Método Constância que Emagrece são 90 dias de plano individualizado, acompanhamento semanal e suporte pelo WhatsApp.",
  },
  {
    number: "02",
    icon: "/assets/images/corrida.svg",
    title: "Hipertrofia e Performance",
    text: "Ganho de massa muscular e mais rendimento nos treinos com planejamento eficiente, para quem treina e não vê o resultado que deveria.",
  },
  {
    number: "03",
    icon: "/assets/images/folha.svg",
    title: "Nutrição para Futebol",
    text: "Acompanhamento específico para atletas e praticantes de futebol, com estratégia alimentar para treino, jogo e recuperação.",
  },
] as const;

export const pillars = [
  {
    title: "Estratégia individualizada",
    text: "Um plano alimentar 100% personalizado, construído a partir da sua rotina, das suas preferências e do seu objetivo.",
    icon: "/assets/images/pessoas.svg",
  },
  {
    title: "Check-ins semanais",
    text: "Acompanhamento próximo, com ajustes constantes conforme a sua rotina e a sua evolução.",
    icon: "/assets/images/alvo.svg",
  },
  {
    title: "Suporte de verdade",
    text: "Orientação comportamental, organização das refeições e suporte direto pelo WhatsApp: você não recebe só uma dieta, recebe direção.",
    icon: "/assets/images/pagina.svg",
  },
] as const;

// Avaliações reais do perfil da Caroline no Google (nota 5,0 · 10 avaliações).
// Textos dos pacientes, só com ajustes de pontuação e digitação, e sem os emojis.
export const testimonials: {
  name: string;
  city?: string;
  dateTime?: string;
  text: string;
  profile?: string;
}[] = [
  {
    name: "Ivana Cardoso",
    text: "Essa nutri é maravilhosa e tem todo o meu coração! Em apenas 1 mês, perdi muitas medidas e já consigo perceber uma diferença enorme. Ela sempre explicou tudo com muito carinho, tirou todas as minhas dúvidas e montou uma dieta dentro do que eu realmente gosto de comer, sem deixar de ser saudável. Parei de focar apenas no peso e comecei a perceber a evolução nas roupas: do tamanho 48 fui para o 42!",
    profile: site.googleProfile,
  },
  {
    name: "Mariza Garcia",
    text: "Ter a Carol me orientando e apoiando foi fundamental para alcançar meu objetivo. Uma profissional dedicada e sempre disposta a te ajudar, e esse apoio faz toda a diferença.",
    profile: site.googleProfile,
  },
  {
    name: "Thais Deichsel dos Santos",
    text: "Trabalho excelente! Sempre compartilha dicas muito úteis no Instagram. Tenho diabetes e, ultimamente, tenho alcançado resultados positivos aplicando as orientações que ela passa. Profissional competente e muito dedicada. Recomendo!",
    profile: site.googleProfile,
  },
  {
    name: "Franciele Martins",
    text: "Super nutricionista, bem atenciosa, profissional excelente. Está me cuidando e ajudando muito, já tive ótimos resultados, e ainda cuida da alimentação da minha filha. Super recomendo, podem confiar!",
    profile: site.googleProfile,
  },
  {
    name: "Kely Rodrigues",
    text: "A Carol me ajudou muito no meu trajeto de emagrecimento. Ela é uma excelente pessoa, profissional e comprometida com seus pacientes.",
    profile: site.googleProfile,
  },
  {
    name: "Agatha Rodrigues",
    text: "Profissional acolhedora e humana, não faz terrorismo alimentar.",
    profile: site.googleProfile,
  },
];

export const locations = [
  {
    city: "Sapucaia do Sul",
    address: "R. Mal. Deodoro, 99",
    district: "Centro · Sapucaia do Sul/RS · CEP 93230-424",
    note: "Também atende em Esteio e online, para todo o Brasil · Estacionamento com acessibilidade para cadeira de rodas",
    type: "Presencial e online · Hora marcada",
  },
] as const;

export const faqs = [
  [
    "Onde acontecem as consultas?",
    "Presencialmente na R. Mal. Deodoro, 99, no Centro de Sapucaia do Sul/RS, e também em Esteio. Quem preferir pode fazer todo o acompanhamento online, de qualquer lugar.",
  ],
  [
    "Quais são os dias e horários?",
    "De segunda a quinta, das 8h às 21h; sexta, das 8h às 19h; e sábado, das 8h às 17h30, sempre com hora marcada.",
  ],
  [
    "Como faço para agendar?",
    `É só chamar no WhatsApp ${site.phoneDisplay} e escolher o melhor horário e a modalidade (presencial ou online).`,
  ],
  [
    "Como funciona o Método Constância que Emagrece?",
    "São 90 dias de acompanhamento nutricional para mulheres que treinam, tentam comer melhor e não conseguem emagrecer: plano alimentar individualizado, acompanhamento semanal, Radar da Constância, materiais educativos exclusivos, encontros individuais mensais e suporte pelo WhatsApp.",
  ],
  [
    "Atende quem quer ganhar massa muscular ou joga futebol?",
    "Sim. A Carol é nutricionista esportiva e acompanha hipertrofia, performance e atletas e praticantes de futebol, com estratégia alimentar para treino, jogo e recuperação.",
  ],
  [
    "Quais são as formas de pagamento?",
    "No consultório, você pode pagar com cartão de crédito, de débito ou por aproximação. Os valores da consulta e do acompanhamento são informados pelo WhatsApp.",
  ],
] as const;

export const whatsappUrl = `https://wa.me/${site.phoneLink}?text=${encodeURIComponent("Olá, Carol! Gostaria de mais informações para agendar uma consulta.")}`;
