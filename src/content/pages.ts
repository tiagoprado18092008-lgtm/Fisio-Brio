import type { L, Seo } from "./types";

/*
 * Inner pages. Every text a page shows lives here (CMS-ready), in PT and EN.
 * Copy rules: PT-PT / UK English, close and professional; no invented facts;
 * gaps marked [CONFIRMAR]. Legal texts (privacy, cookies, legal notice) follow
 * the GDPR (RGPD) structure but still need a lawyer's sign-off.
 */

type Section = { title: string; paragraphs: string[] };

/** [Google title, Google description, WhatsApp title?, WhatsApp description?] — see `SeoText`. */
type SeoRow = [title: string, description: string, shareTitle?: string, shareDescription?: string];
const seo = (pt: SeoRow, en: SeoRow): Seo => ({
  pt: { title: pt[0], description: pt[1], shareTitle: pt[2], shareDescription: pt[3] },
  en: { title: en[0], description: en[1], shareTitle: en[2], shareDescription: en[3] },
});
const l = <T,>(pt: T, en: T): L<T> => ({ pt, en });

export interface PageContent {
  path: string;
  /** Breadcrumb / navigation label. */
  label: L<string>;
  /** h1, at most ~30 characters so it holds two lines. */
  title: L<string>;
  standfirst: L<string>;
  seo: Seo;
}

export const pages = {
  sobre: {
    path: "/sobre",
    label: l("A Clínica", "The Clinic"),
    title: l("A Clínica", "The Clinic"),
    standfirst: l(
      "Fisioterapia, osteopatia, pilates clínico e psicologia em Oldrões, Penafiel, com uma equipa jovem e próxima.",
      "Physiotherapy, osteopathy, clinical pilates and psychology in Oldrões, Penafiel, with a young, close-knit team.",
    ),
    seo: seo(
      [
        "A Clínica em Oldrões, Penafiel",
        "Conheça a Fisio Brio em Oldrões, Penafiel: quem somos, como trabalhamos, o espaço por dentro, as 5 estrelas no Google e como trabalhar connosco.",
        "A Clínica · Fisio Brio",
        "Quem somos, como trabalhamos e o espaço por dentro, em Oldrões, Penafiel.",
      ],
      [
        "The Clinic in Oldrões, Penafiel",
        "Get to know Fisio Brio in Oldrões, Penafiel: who we are, how we work, a look inside, our 5 stars on Google and how to work with us.",
        "The Clinic · Fisio Brio",
        "Who we are, how we work and a look inside, in Oldrões, Penafiel.",
      ],
    ),
  },
  servicos: {
    path: "/servicos",
    label: l("Serviços", "Services"),
    title: l("Sete formas de cuidar de si", "Seven ways to look after you"),
    standfirst: l(
      "Do tratamento da dor ao exercício orientado e ao apoio psicológico, no mesmo espaço e, quando é preciso, em sua casa.",
      "From treating pain to guided exercise and psychological support, in the same place and, when needed, in your own home.",
    ),
    seo: seo(
      [
        "Serviços de fisioterapia e saúde em Penafiel",
        "Fisioterapia, RPG, osteopatia, osteopatia pediátrica, fisioterapia ao domicílio, pilates clínico e psicologia na Fisio Brio, em Oldrões, Penafiel.",
        "Sete formas de cuidar de si · Fisio Brio",
        "Fisioterapia, RPG, osteopatia, pilates clínico, psicologia e fisioterapia ao domicílio em Penafiel.",
      ],
      [
        "Physiotherapy and health services in Penafiel",
        "Physiotherapy, Global Postural Reeducation, osteopathy, paediatric osteopathy, home physiotherapy, clinical pilates and psychology at Fisio Brio, Penafiel.",
        "Seven ways to look after you · Fisio Brio",
        "Physiotherapy, GPR, osteopathy, clinical pilates, psychology and home physiotherapy in Penafiel.",
      ],
    ),
  },
  equipa: {
    path: "/equipa",
    label: l("Equipa", "Team"),
    title: l("Quem cuida de si", "Who looks after you"),
    standfirst: l(
      "Fisioterapeutas e osteopatas a trabalhar lado a lado em Oldrões, com colegas que acompanham a osteopatia pediátrica e a psicologia.",
      "Physiotherapists and osteopaths working side by side in Oldrões, with colleagues who provide paediatric osteopathy and psychology.",
    ),
    seo: seo(
      [
        "Equipa de fisioterapia em Penafiel",
        "Conheça a Joana Mota, fisioterapeuta e osteopata, fundadora da clínica, e a Daniela Moreira, fisioterapeuta: a equipa da Fisio Brio em Oldrões, Penafiel.",
        "Quem cuida de si · Fisio Brio",
        "Conheça a Joana e a Daniela, as fisioterapeutas que cuidam de si na Fisio Brio, em Penafiel.",
      ],
      [
        "Physiotherapy team in Penafiel",
        "Meet Joana Mota, physiotherapist and osteopath and the clinic's founder, and Daniela Moreira, physiotherapist: the Fisio Brio team in Oldrões, Penafiel.",
        "Who looks after you · Fisio Brio",
        "Meet Joana and Daniela, the physiotherapists who look after you at Fisio Brio in Penafiel.",
      ],
    ),
  },
  contactos: {
    path: "/contactos",
    label: l("Contactos", "Contact"),
    title: l("Contactos", "Contact us"),
    standfirst: l(
      "Marque online, por WhatsApp ou por telefone, ou visite-nos na Rua de Carvalho de Baixo, em Oldrões, Penafiel.",
      "Book online, on WhatsApp or by phone, or visit us at Rua de Carvalho de Baixo, in Oldrões, Penafiel.",
    ),
    seo: seo(
      [
        "Contactos, horário e morada em Penafiel",
        "Marque consulta na Fisio Brio por WhatsApp, telefone ou email. Morada em Oldrões, Penafiel, horário de funcionamento e como chegar.",
        "Contactos · Fisio Brio",
        "WhatsApp, telefone, morada em Oldrões e horário. Fale connosco para marcar.",
      ],
      [
        "Contact, opening hours and address, Penafiel",
        "Book at Fisio Brio on WhatsApp, by phone or by email. Our address in Oldrões, Penafiel, opening hours and how to get here.",
        "Contact · Fisio Brio",
        "WhatsApp, phone, our address in Oldrões and opening hours. Get in touch to book.",
      ],
    ),
  },
  privacidade: {
    path: "/politica-de-privacidade",
    label: l("Política de privacidade", "Privacy policy"),
    title: l("Privacidade", "Privacy"),
    standfirst: l(
      "Como tratamos os seus dados pessoais quando nos contacta, é acompanhado na clínica ou visita este site.",
      "How we handle your personal data when you contact us, receive care at the clinic or visit this website.",
    ),
    seo: seo(
      ["Política de privacidade", "Política de privacidade da Fisio Brio: que dados tratamos, para quê, durante quanto tempo e os seus direitos."],
      ["Privacy policy", "Fisio Brio privacy policy: what data we process, why, for how long, and your rights."],
    ),
  },
  cookies: {
    path: "/politica-de-cookies",
    label: l("Política de cookies", "Cookie policy"),
    title: l("Cookies", "Cookies"),
    standfirst: l(
      "Que cookies usamos, para quê, durante quanto tempo e como pode mudar a sua escolha.",
      "Which cookies we use, why, for how long, and how to change your choice.",
    ),
    seo: seo(
      ["Política de cookies", "Que cookies usa o site da Fisio Brio, para que servem, quanto tempo ficam guardados e como pode mudar as suas preferências."],
      ["Cookie policy", "Which cookies the Fisio Brio website uses, what they do, how long they are kept and how to change your preferences."],
    ),
  },
  avisoLegal: {
    path: "/aviso-legal",
    label: l("Aviso legal", "Legal notice"),
    title: l("Aviso legal", "Legal notice"),
    standfirst: l(
      "Quem somos, as condições de utilização deste site e onde pode apresentar uma reclamação.",
      "Who we are, the terms of use of this website and where you can make a complaint.",
    ),
    seo: seo(
      ["Aviso legal", "Identificação da Fisio Brio Unipessoal, Lda., condições de utilização do site, Livro de Reclamações e entidades competentes."],
      ["Legal notice", "Fisio Brio Unipessoal, Lda. company details, website terms of use, Complaints Book and competent authorities."],
    ),
  },
} satisfies Record<string, PageContent>;

/* ── Page bodies ───────────────────────────────────────────────────────── */

export const about = {
  story: l(
    [
      "A Fisio Brio é uma clínica de fisioterapia, RPG, osteopatia, pilates clínico e psicologia em Oldrões, Penafiel, fundada em 2022 pela fisioterapeuta Joana Mota.",
      // Client copy 2026-12-10 (from here to the end).
      "Acompanhamos utentes de todas as idades e condições, porque cada pessoa é única e traz consigo uma história, um corpo e objetivos próprios. Por isso, não há tratamentos iguais: há planos pensados à medida, ajustados a cada fase da recuperação e a cada necessidade.",
      "Valorizamos a melhoria da qualidade de vida, a prevenção e o bem-estar, e não só a resolução da dor. Porque o objetivo vai além de acabar com o desconforto: é devolver confiança ao movimento, ensinar a cuidar do corpo e permitir que cada pessoa volte, com segurança, àquilo que mais gosta de fazer.",
      "Cada consulta começa por ouvir. O resto constrói-se juntos.",
    ],
    [
      "Fisio Brio is a physiotherapy, RPG, osteopathy, clinical pilates and psychology clinic in Oldrões, Penafiel, founded in 2022 by physiotherapist Joana Mota.",
      "We care for people of every age and condition, because each person is unique and brings their own story, body and goals. That is why no two treatments are the same: plans are tailored, adjusted to each stage of recovery and to each need.",
      "We value better quality of life, prevention and wellbeing, not only relief from pain. The aim goes beyond ending discomfort: it is to restore confidence in movement, teach people to look after their bodies and let each person return safely to what they love doing.",
      "Every appointment starts by listening. The rest we build together.",
    ],
  ),
  howTitle: l("Como trabalhamos", "How we work"),
  how: l(
    [
      {
        step: "Primeiro, ouvimos",
        text: "A primeira consulta é para perceber o que sente, a sua história e o que é importante para si, com uma avaliação completa.",
      },
      {
        step: "Depois, explicamos",
        text: "Dizemos o que encontrámos e propomos um plano, com a frequência das sessões e as técnicas mais adequadas.",
      },
      {
        step: "E acompanhamos",
        text: "Reavaliamos e ajustamos o plano à sua evolução, com exercícios para fazer entre sessões.",
      },
    ],
    [
      {
        step: "First, we listen",
        text: "The first appointment is about understanding how you feel, your history and what matters to you, with a full assessment.",
      },
      {
        step: "Then, we explain",
        text: "We tell you what we found and suggest a plan, with the frequency of sessions and the most suitable techniques.",
      },
      {
        step: "And we follow up",
        text: "We reassess and adjust the plan as you progress, with exercises to do between sessions.",
      },
    ],
  ),
  modalitiesTitle: l("Na clínica e em sua casa", "At the clinic and in your home"),
  modalities: l(
    [
      "Atendemos presencialmente na clínica, em Oldrões, de segunda a sábado.",
      "Fazemos fisioterapia ao domicílio, para quem não se pode deslocar.",
      "Não temos acordos com seguradoras.",
    ],
    [
      "We see patients in person at the clinic in Oldrões, Monday to Saturday.",
      "We offer home physiotherapy for people who cannot travel.",
      "We have no agreements with insurance companies.",
    ],
  ),
};

/** The clinic page (/sobre): one page, four sections, an in-page menu (client 2026-12-04). */
export const clinicPage = {
  nav: l(
    [
      { id: "sobre-nos", label: "Sobre nós" },
      { id: "galeria", label: "Galeria" },
      { id: "testemunhos", label: "Avaliações" },
      { id: "recrutamento", label: "Recrutamento" },
    ],
    [
      { id: "sobre-nos", label: "About us" },
      { id: "galeria", label: "Gallery" },
      { id: "testemunhos", label: "Reviews" },
      { id: "recrutamento", label: "Careers" },
    ],
  ),
  navLabel: l("Nesta página", "On this page"),
  aboutTitle: l({ light: "Sobre", strong: "nós" }, { light: "About", strong: "us" }),
  careersTitle: l({ light: "Trabalhe", strong: "connosco" }, { light: "Work", strong: "with us" }),
};

/** The team page (/equipa). Freelancers are described by field only, never by name or photo. */
export const teamPage = {
  bookWith: l("Marcar com {name}", "Book with {name}"),
  bookText: l("Olá! Gostaria de marcar uma consulta com {name}.", "Hello! I would like to book an appointment with {name}."),
  founder: l("Fundadora", "Founder"),
  areas: l("Áreas", "Areas"),
  quote: l(
    // The clinic's motto, in Joana's words (client 2026-12-10).
    "Mais do que tratar, cuidar de pessoas.",
    "More than treating: caring for people.",
  ),
  collabTitle: l({ light: "Especialidades", strong: "em colaboração" }, { light: "Specialities", strong: "in collaboration" }),
  collabText: l(
    "Na osteopatia pediátrica e na psicologia, a Fisio Brio trabalha com profissionais dedicados a cada área, no mesmo espaço e em articulação com a equipa.",
    "For paediatric osteopathy and psychology, Fisio Brio works with professionals dedicated to each field, in the same space and in coordination with the team.",
  ),
  collabServices: ["osteopatia-pediatrica", "psicologia"],
};

export const careers = {
  intro: l(
    [
      "A Fisio Brio é uma equipa jovem e multidisciplinar: fisioterapia, osteopatia, pilates clínico e psicologia no mesmo espaço, em Oldrões, Penafiel.",
      "Recebemos candidaturas espontâneas e guardamo-las para quando surgir uma oportunidade.",
    ],
    [
      "Fisio Brio is a young, multidisciplinary team: physiotherapy, osteopathy, clinical pilates and psychology in the same space, in Oldrões, Penafiel.",
      "We welcome speculative applications and keep them for when an opportunity comes up.",
    ],
  ),
  sendTitle: l("O que enviar", "What to send"),
  send: l(
    [
      "Currículo atualizado",
      "Número da cédula profissional, quando aplicável",
      "A sua área e o que gostaria de fazer na clínica",
      "Disponibilidade de horário",
      "Uma nota curta sobre si",
    ],
    [
      "An up-to-date CV",
      "Your professional licence number, where applicable",
      "Your field and what you would like to do at the clinic",
      "Your availability",
      "A short note about yourself",
    ],
  ),
  mailSubject: l("Candidatura — [a sua área]", "Application — [your field]"),
  mailBody: l(
    "Olá,\n\nGostaria de me candidatar a trabalhar na Fisio Brio.\n\nÁrea:\nDisponibilidade:\n\nEnvio em anexo o meu currículo.\n\nObrigado(a),\n",
    "Hello,\n\nI would like to apply to work at Fisio Brio.\n\nField:\nAvailability:\n\nPlease find my CV attached.\n\nKind regards,\n",
  ),
  privacyNote: l(
    "Os dados que nos enviar servem apenas para avaliar a sua candidatura e são tratados de acordo com a nossa política de privacidade.",
    "The data you send us is used only to assess your application and is handled in line with our privacy policy.",
  ),
};

export const reviewsPage = {
  howTitle: l("Como deixar a sua avaliação", "How to leave a review"),
  how: l(
    [
      "Abra o perfil da Fisio Brio no Google com o link desta secção.",
      "Escolha a opção para escrever uma avaliação e dê a sua classificação.",
      "Conte em poucas linhas como foi a sua experiência. Não precisa de partilhar detalhes de saúde.",
    ],
    [
      "Open the Fisio Brio profile on Google using the link in this section.",
      "Choose the option to write a review and give your rating.",
      "Describe your experience in a few lines. There is no need to share any health details.",
    ],
  ),
};

export const galleryPage = {
  title: l({ light: "Conheça", strong: "o espaço" }, { light: "Take a look", strong: "around" }),
  text: l(
    "Salas de tratamento individuais, uma sala de exercício ampla e equipamento atual, em Oldrões.",
    "Private treatment rooms, a spacious exercise room and up-to-date equipment, in Oldrões.",
  ),
  placesTitle: l("À volta da clínica", "Around the clinic"),
  placesText: l(
    "Oldrões e Penafiel, onde fica a clínica e onde vivem muitos dos nossos pacientes.",
    "Oldrões and Penafiel, where the clinic is and where many of our patients live.",
  ),
  instagramTitle: l("No Instagram", "On Instagram"),
  soonTitle: l("Fotografias da clínica em breve", "Clinic photos coming soon"),
  soonText: l(
    "Estamos a preparar uma sessão fotográfica com a equipa e os espaços da clínica. Até lá, acompanhe o dia a dia no Instagram.",
    "We are preparing a photo shoot of the team and the clinic. Until then, follow our day-to-day on Instagram.",
  ),
};

export const contactPage = {
  directionsTitle: l("Como chegar", "Getting here"),
  directions: l(
    "Estamos na Rua de Carvalho de Baixo, n.º 19, em Oldrões, Penafiel. O botão abaixo abre o percurso no Google Maps a partir de onde estiver.",
    "We are at Rua de Carvalho de Baixo, n.º 19, in Oldrões, Penafiel. The button below opens directions in Google Maps from wherever you are.",
  ),
  legalTitle: l("Dados da empresa", "Company details"),
  bookingTitle: { light: l("Marque", "Book"), strong: l("online", "online") },
  bookingText: l(
    "Escolha o serviço, o profissional e a hora que lhe dá jeito. Recebe a confirmação por email.",
    "Choose the service, the professional and a time that suits you. You will get a confirmation by email.",
  ),
  bookingFrameTitle: l("Marcação online da Fisio Brio", "Fisio Brio online booking"),
  bookingOpen: l("Abrir numa página à parte", "Open in a separate page"),
  emailText: l("Para pedidos de informação, documentos e candidaturas.", "For enquiries, documents and job applications."),
  emailAction: l("Enviar email", "Send an email"),
  mobileTitle: l("Telemóvel", "Mobile"),
  mobileText: l("O mesmo número do WhatsApp, também para chamadas.", "The same number as WhatsApp, for calls too."),};

/* ── Legal texts ───────────────────────────────────────────────────────── */

// [CONFIRMAR] lawyer review and publication date (client 2026-12-07: no pending text on the site).
const REVIEW = "07/12/2026";

export const privacy: L<Section[]> = l(
  [
    {
      title: "Quem é o responsável",
      paragraphs: [
        "O responsável pelo tratamento dos seus dados pessoais é a Fisio Brio Unipessoal, Lda., NIF 516953567, com sede na Rua de Carvalho de Baixo, n.º 19, 4575-264 Oldrões, Penafiel. Para qualquer questão sobre os seus dados, contacte-nos pelo email fisiobrio2022@gmail.com ou pelo telefone 255 093 487 (chamada para a rede fixa nacional).",
      ],
    },
    {
      title: "Que dados tratamos",
      paragraphs: [
        "Dados de identificação e contacto que nos dá quando nos contacta ou marca uma consulta: nome, telefone, email e a informação que decidir partilhar na mensagem.",
        "Dados de saúde recolhidos durante o acompanhamento clínico. São uma categoria especial de dados (artigo 9.º do RGPD) e só são usados para prestar os cuidados que nos pede, por profissionais sujeitos a sigilo profissional.",
        "Dados de faturação, quando aplicável (nome e NIF).",
        "Dados enviados em candidaturas de emprego (currículo e informação profissional).",
        "Estatísticas de visitas, recolhidas sem cookies: a página vista, o site ou a campanha de onde chegou, o país e a cidade aproximados (deduzidos do endereço IP, que não é guardado), o tipo de dispositivo, o navegador e os cliques para ligar, enviar WhatsApp ou marcar. Não nos permitem saber quem é.",
        "Dados de navegação recolhidos pela Google, apenas se aceitar os cookies de medição (ver a política de cookies).",
      ],
    },
    {
      title: "Para que os usamos e com que fundamento",
      paragraphs: [
        "Responder aos seus pedidos de informação: diligências pré-contratuais a seu pedido e interesse legítimo em responder a quem nos contacta (artigo 6.º, n.º 1, alíneas b) e f), do RGPD).",
        "Marcar e gerir consultas e prestar cuidados de saúde: execução do contrato de prestação de serviços (artigo 6.º, n.º 1, alínea b)) e, para os dados de saúde, a prestação de cuidados de saúde por profissionais sujeitos a sigilo (artigo 9.º, n.º 2, alínea h)).",
        "Faturação e cumprimento de obrigações legais, fiscais e regulatórias: obrigação legal (artigo 6.º, n.º 1, alínea c)).",
        "Avaliar candidaturas de emprego: diligências pré-contratuais a seu pedido (artigo 6.º, n.º 1, alínea b)).",
        "Contar as visitas sem cookies, para sabermos como as pessoas chegam ao site e o que procuram: interesse legítimo da clínica em conhecer e melhorar o seu site (artigo 6.º, n.º 1, alínea f)). Pode opor-se ativando a opção «Não rastrear» (Do Not Track) no seu navegador, que respeitamos.",
        "Medir visitas com o Google Analytics e o resultado dos anúncios da clínica: o seu consentimento (artigo 6.º, n.º 1, alínea a)), que pode retirar a qualquer momento.",
        "Não tomamos decisões automatizadas nem fazemos definição de perfis com efeitos sobre si.",
      ],
    },
    {
      title: "Com quem partilhamos",
      paragraphs: [
        "Não vendemos os seus dados. Podem ser tratados, em nosso nome e segundo as nossas instruções, por prestadores que nos ajudam a funcionar: a plataforma de marcação online, o fornecedor de alojamento do site, o gabinete de contabilidade, o Umami Cloud (estatísticas de visitas sem cookies) e a Google (Tag Manager, Analytics e Maps), esta apenas nos termos da política de cookies.",
        "Quando escolhe falar connosco por WhatsApp, a mensagem é tratada também pela WhatsApp Ireland Limited, de acordo com as condições dessa plataforma.",
        "Podemos ainda comunicar dados a entidades públicas quando a lei o exige (por exemplo, a Autoridade Tributária ou a Entidade Reguladora da Saúde).",
      ],
    },
    {
      title: "Transferências para fora da União Europeia",
      paragraphs: [
        "Alguns destes prestadores (como a Google, a Meta, dona do WhatsApp, e o Umami Cloud) podem tratar dados fora do Espaço Económico Europeu. Nesses casos, a transferência assenta em garantias previstas no RGPD, como o Quadro de Privacidade de Dados UE-EUA ou cláusulas contratuais-tipo aprovadas pela Comissão Europeia.",
      ],
    },
    {
      title: "Durante quanto tempo",
      paragraphs: [
        "Guardamos os dados apenas pelo tempo necessário para a finalidade para que foram recolhidos:",
        "Pedidos de informação que não resultam em consulta: o tempo necessário para responder e dar seguimento ao pedido.",
        "Registos clínicos: pelo prazo de conservação exigido por lei para a informação de saúde.",
        "Documentos de faturação: 10 anos, como exige a lei fiscal portuguesa.",
        "Candidaturas: pelo tempo necessário ao processo de recrutamento, ou até nos pedir que as eliminemos.",
        "A sua escolha sobre cookies: no seu navegador, até a apagar.",
      ],
    },
    {
      title: "Segurança",
      paragraphs: [
        "Aplicamos medidas técnicas e organizativas adequadas para proteger os seus dados contra perda, acesso não autorizado ou divulgação, incluindo o acesso restrito aos profissionais que deles precisam e o dever de sigilo profissional.",
      ],
    },
    {
      title: "Crianças",
      paragraphs: [
        "Os dados de bebés e crianças acompanhados na clínica (por exemplo, na osteopatia pediátrica) são-nos dados pelos pais ou representantes legais, que exercem os direitos em nome delas.",
      ],
    },
    {
      title: "Os seus direitos",
      paragraphs: [
        "Pode pedir acesso aos seus dados, a sua retificação, apagamento, limitação do tratamento ou portabilidade, e opor-se ao tratamento baseado em interesse legítimo. Quando o tratamento se baseia no consentimento, pode retirá-lo a qualquer momento, sem afetar o tratamento já feito.",
        "Para exercer estes direitos, escreva para fisiobrio2022@gmail.com. Respondemos no prazo de um mês, como prevê o RGPD. Alguns direitos têm limites legais, por exemplo quanto à conservação obrigatória de registos clínicos e fiscais.",
        "Se considerar que os seus dados não estão a ser tratados corretamente, pode apresentar reclamação à Comissão Nacional de Proteção de Dados (CNPD), em www.cnpd.pt.",
      ],
    },
    {
      title: "Alterações a esta política",
      paragraphs: [`Esta política pode ser atualizada. A versão em vigor é sempre a publicada nesta página. Última atualização: ${REVIEW}`],
    },
  ],
  [
    {
      title: "Who is responsible",
      paragraphs: [
        "The controller of your personal data is Fisio Brio Unipessoal, Lda., tax number (NIF) 516953567, registered at Rua de Carvalho de Baixo, n.º 19, 4575-264 Oldrões, Penafiel, Portugal. For any question about your data, contact us at fisiobrio2022@gmail.com or on +351 255 093 487 (call to a Portuguese landline).",
      ],
    },
    {
      title: "What data we process",
      paragraphs: [
        "Identification and contact details you give us when you contact us or book an appointment: name, phone number, email and any information you choose to share in your message.",
        "Health data collected during your care. This is a special category of data (Article 9 GDPR) and is used only to provide the care you ask for, by professionals bound by professional confidentiality.",
        "Billing details, where applicable (name and tax number).",
        "Data sent with job applications (CV and professional information).",
        "Visit statistics, collected without cookies: the page viewed, the site or campaign you came from, your approximate country and city (worked out from your IP address, which is not stored), device type, browser and clicks to call, send a WhatsApp message or book. They do not tell us who you are.",
        "Browsing data collected by Google, only if you accept analytics cookies (see the cookie policy).",
      ],
    },
    {
      title: "Why we use it and on what legal basis",
      paragraphs: [
        "Replying to your enquiries: steps taken at your request before entering into a contract, and our legitimate interest in replying to people who contact us (Article 6(1)(b) and (f) GDPR).",
        "Booking and managing appointments and providing healthcare: performance of the service contract (Article 6(1)(b)) and, for health data, the provision of healthcare by professionals bound by confidentiality (Article 9(2)(h)).",
        "Billing and compliance with legal, tax and regulatory obligations: legal obligation (Article 6(1)(c)).",
        "Assessing job applications: steps taken at your request before entering into a contract (Article 6(1)(b)).",
        "Counting visits without cookies, so we know how people reach the site and what they look for: the clinic's legitimate interest in understanding and improving its website (Article 6(1)(f)). You can object by turning on your browser's Do Not Track setting, which we honour.",
        "Measuring visits with Google Analytics and the results of the clinic's ads: your consent (Article 6(1)(a)), which you can withdraw at any time.",
        "We do not make automated decisions or carry out profiling that affects you.",
      ],
    },
    {
      title: "Who we share it with",
      paragraphs: [
        "We do not sell your data. It may be processed on our behalf, and under our instructions, by providers that help us operate: the online booking platform, the website hosting provider, our accountants, Umami Cloud (cookieless visit statistics) and Google (Tag Manager, Analytics and Maps), the latter only as described in the cookie policy.",
        "When you choose to contact us on WhatsApp, your message is also processed by WhatsApp Ireland Limited under that platform's terms.",
        "We may also disclose data to public authorities when the law requires it (for example, the Portuguese Tax Authority or the Health Regulatory Authority, ERS).",
      ],
    },
    {
      title: "Transfers outside the European Union",
      paragraphs: [
        "Some of these providers (such as Google, Meta, which owns WhatsApp, and Umami Cloud) may process data outside the European Economic Area. In those cases the transfer relies on safeguards provided for in the GDPR, such as the EU-US Data Privacy Framework or standard contractual clauses approved by the European Commission.",
      ],
    },
    {
      title: "How long we keep it",
      paragraphs: [
        "We keep data only for as long as needed for the purpose it was collected for:",
        "Enquiries that do not lead to an appointment: as long as needed to reply and follow up.",
        "Clinical records: for the retention period required by law for health information.",
        "Billing documents: 10 years, as required by Portuguese tax law.",
        "Job applications: for as long as the recruitment process needs, or until you ask us to delete them.",
        "Your cookie choice: in your browser, until you delete it.",
      ],
    },
    {
      title: "Security",
      paragraphs: [
        "We apply appropriate technical and organisational measures to protect your data against loss, unauthorised access or disclosure, including restricting access to the professionals who need it and the duty of professional confidentiality.",
      ],
    },
    {
      title: "Children",
      paragraphs: [
        "Data about babies and children seen at the clinic (for example, in paediatric osteopathy) is provided by their parents or legal guardians, who exercise the children's rights on their behalf.",
      ],
    },
    {
      title: "Your rights",
      paragraphs: [
        "You can ask for access to your data, its rectification, erasure, restriction of processing or portability, and object to processing based on legitimate interest. Where processing is based on consent, you can withdraw it at any time without affecting processing already carried out.",
        "To exercise these rights, write to fisiobrio2022@gmail.com. We reply within one month, as the GDPR requires. Some rights have legal limits, for example regarding the mandatory retention of clinical and tax records.",
        "If you believe your data is not being handled correctly, you can lodge a complaint with the Portuguese Data Protection Authority (CNPD) at www.cnpd.pt.",
      ],
    },
    {
      title: "Changes to this policy",
      paragraphs: [`This policy may be updated. The version in force is always the one published on this page. Last updated: ${REVIEW}`],
    },
  ],
);

export const cookiesPolicy: L<Section[]> = l(
  [
    {
      title: "O que são cookies",
      paragraphs: [
        "Cookies e tecnologias semelhantes (como o armazenamento local do navegador) são pequenos ficheiros ou registos guardados no seu dispositivo quando visita um site.",
      ],
    },
    {
      title: "Os que usamos sempre (necessários)",
      paragraphs: [
        "fisiobrio-consent (armazenamento local, Fisio Brio): guarda a escolha que fez no aviso de cookies, aceitar ou recusar, para não lha voltarmos a perguntar. Fica no seu navegador até o apagar. Não serve para mais nada e não precisa de consentimento.",
      ],
    },
    {
      title: "Contagem de visitas sem cookies",
      paragraphs: [
        "Contamos as visitas com o Umami Cloud, que não usa cookies, não guarda nada no seu dispositivo e não guarda o seu endereço IP. Regista a página vista, o site ou a campanha de onde chegou, o país e a cidade aproximados, o tipo de dispositivo, o navegador e os cliques para ligar, enviar WhatsApp ou marcar. Não nos permite saber quem é.",
        "Por não usar cookies, funciona seja qual for a sua escolha no aviso de cookies. Se o seu navegador tiver ativa a opção «Não rastrear» (Do Not Track), a sua visita não é contada.",
      ],
    },
    {
      title: "Os que só usamos se aceitar (medição)",
      paragraphs: [
        "Se aceitar, carregamos o Google Tag Manager, que por sua vez carrega o Google Analytics para contar visitas e medir o resultado dos anúncios da clínica, incluindo cliques para ligar, enviar WhatsApp ou marcar online. O fornecedor é a Google Ireland Limited.",
        "_ga e _ga_<ID> (Google Analytics): distinguem visitantes e sessões; duram até 2 anos.",
        "_gcl_au (Google Ads), se a medição de anúncios estiver ativa: associa visitas a anúncios; dura até 90 dias.",
        "Se recusar, nenhum destes cookies é criado e os scripts da Google não são carregados.",
      ],
    },
    {
      title: "Conteúdos de terceiros",
      paragraphs: [
        "O mapa da página inicial e da página de contactos é fornecido pelo Google Maps. Só é carregado se aceitar os cookies ou se carregar no botão para mostrar o mapa; nesse momento a Google pode guardar os seus próprios cookies.",
        "Os botões de WhatsApp, Instagram e Facebook levam-no para essas plataformas, que aplicam as suas próprias políticas de cookies e privacidade.",
      ],
    },
    {
      title: "Como mudar a sua escolha",
      paragraphs: [
        "Pode mudar ou retirar o seu consentimento a qualquer momento em \"Preferências de cookies\", no rodapé de todas as páginas. Pode também apagar os dados deste site nas definições do seu navegador; o aviso de cookies volta a aparecer na próxima visita.",
        `Mais informação sobre os seus dados na política de privacidade. Última atualização: ${REVIEW}`,
      ],
    },
  ],
  [
    {
      title: "What cookies are",
      paragraphs: [
        "Cookies and similar technologies (such as the browser's local storage) are small files or records stored on your device when you visit a website.",
      ],
    },
    {
      title: "Cookies we always use (necessary)",
      paragraphs: [
        "fisiobrio-consent (local storage, Fisio Brio): stores the choice you made in the cookie notice, accept or decline, so we do not ask again. It stays in your browser until you delete it. It is used for nothing else and does not require consent.",
      ],
    },
    {
      title: "Visit counting without cookies",
      paragraphs: [
        "We count visits with Umami Cloud, which uses no cookies, stores nothing on your device and does not keep your IP address. It records the page viewed, the site or campaign you came from, your approximate country and city, device type, browser and clicks to call, send a WhatsApp message or book. It does not tell us who you are.",
        "Because it uses no cookies, it runs whatever you choose in the cookie notice. If your browser has Do Not Track turned on, your visit is not counted.",
      ],
    },
    {
      title: "Cookies we use only if you accept (analytics)",
      paragraphs: [
        "If you accept, we load Google Tag Manager, which in turn loads Google Analytics to count visits and measure the results of the clinic's ads, including clicks to call, send a WhatsApp message or book online. The provider is Google Ireland Limited.",
        "_ga and _ga_<ID> (Google Analytics): distinguish visitors and sessions; last up to 2 years.",
        "_gcl_au (Google Ads), if ad measurement is enabled: links visits to ads; lasts up to 90 days.",
        "If you decline, none of these cookies is set and Google's scripts are not loaded.",
      ],
    },
    {
      title: "Third-party content",
      paragraphs: [
        "The map on the home and contact pages is provided by Google Maps. It only loads if you accept cookies or press the button to show the map; at that point Google may set its own cookies.",
        "The WhatsApp, Instagram and Facebook buttons take you to those platforms, which apply their own cookie and privacy policies.",
      ],
    },
    {
      title: "How to change your choice",
      paragraphs: [
        "You can change or withdraw your consent at any time under \"Cookie settings\" in the footer of every page. You can also delete this site's data in your browser settings; the cookie notice will appear again on your next visit.",
        `More about your data in the privacy policy. Last updated: ${REVIEW}`,
      ],
    },
  ],
);

export const legalNotice: L<Section[]> = l(
  [
    {
      title: "Identificação",
      paragraphs: [
        "Este site pertence à Fisio Brio Unipessoal, Lda., NIF 516953567, com sede na Rua de Carvalho de Baixo, n.º 19, 4575-264 Oldrões, Penafiel. Email: fisiobrio2022@gmail.com. Telefone: 255 093 487 (chamada para a rede fixa nacional).",
        "Estabelecimento prestador de cuidados de saúde registado na Entidade Reguladora da Saúde (ERS) com o n.º E161766.",
      ],
    },
    {
      title: "Informação de saúde",
      paragraphs: [
        "Os conteúdos deste site são informativos e não substituem uma consulta, um diagnóstico ou um tratamento por um profissional de saúde. Cada situação é avaliada individualmente.",
        "Em caso de urgência, ligue 112. Para aconselhamento clínico, pode contactar a linha SNS 24 pelo 808 24 24 24.",
      ],
    },
    {
      title: "Reclamações",
      paragraphs: [
        "Pode apresentar uma reclamação no Livro de Reclamações, em formato físico na clínica ou em formato eletrónico em www.livroreclamacoes.pt.",
        "Pode também dirigir-se à Entidade Reguladora da Saúde (ERS), em www.ers.pt, que supervisiona os estabelecimentos de saúde.",
        "Em caso de litígio de consumo, pode recorrer a uma entidade de resolução alternativa de litígios. A lista destas entidades está disponível no Portal do Consumidor, em www.consumidor.gov.pt.",
      ],
    },
    {
      title: "Utilização do site",
      paragraphs: [
        "Os textos, o logótipo e o desenho deste site pertencem à Fisio Brio e não podem ser reproduzidos sem autorização.",
        "Fazemos o possível para manter a informação correta e atualizada, mas horários, serviços e condições podem mudar. Confirme sempre connosco antes de se deslocar.",
        "Este site contém ligações para sites de terceiros (Google, WhatsApp, Instagram, Facebook, plataforma de marcação). Não somos responsáveis pelos seus conteúdos nem pelas suas políticas.",
      ],
    },
    {
      title: "Lei aplicável",
      paragraphs: [`Estas condições regem-se pela lei portuguesa. Última atualização: ${REVIEW}`],
    },
  ],
  [
    {
      title: "Company details",
      paragraphs: [
        "This website belongs to Fisio Brio Unipessoal, Lda., tax number (NIF) 516953567, registered at Rua de Carvalho de Baixo, n.º 19, 4575-264 Oldrões, Penafiel, Portugal. Email: fisiobrio2022@gmail.com. Phone: +351 255 093 487 (call to a Portuguese landline).",
        "Healthcare provider registered with the Portuguese Health Regulatory Authority (ERS) under no. E161766.",
      ],
    },
    {
      title: "Health information",
      paragraphs: [
        "The content of this website is for information only and does not replace an appointment, diagnosis or treatment by a health professional. Every situation is assessed individually.",
        "In an emergency, call 112. For clinical advice in Portugal, you can call the SNS 24 helpline on 808 24 24 24.",
      ],
    },
    {
      title: "Complaints",
      paragraphs: [
        "You can make a complaint in the Complaints Book (Livro de Reclamações), on paper at the clinic or online at www.livroreclamacoes.pt.",
        "You can also contact the Health Regulatory Authority (ERS) at www.ers.pt, which supervises healthcare providers.",
        "For consumer disputes, you can use an alternative dispute resolution body. The list of these bodies is available on the Portuguese Consumer Portal at www.consumidor.gov.pt.",
      ],
    },
    {
      title: "Use of this website",
      paragraphs: [
        "The text, logo and design of this website belong to Fisio Brio and may not be reproduced without permission.",
        "We do our best to keep information accurate and up to date, but opening hours, services and conditions may change. Please check with us before travelling.",
        "This website contains links to third-party sites (Google, WhatsApp, Instagram, Facebook, the booking platform). We are not responsible for their content or policies.",
      ],
    },
    {
      title: "Governing law",
      paragraphs: [`These terms are governed by Portuguese law. Last updated: ${REVIEW}`],
    },
  ],
);
