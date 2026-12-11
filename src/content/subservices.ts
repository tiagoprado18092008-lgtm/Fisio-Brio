import type { VisualKey } from "./images";
import type { L, Seo } from "./types";

/*
 * Areas inside a service, each with its own page at /{service}/{slug}.
 * Today only Fisioterapia has them (chosen by the client, 2026-12-03).
 * Copy rules as in services.ts: PT-PT / UK English, no cure promises,
 * no invented facts; what the clinic must confirm is marked [CONFIRMAR].
 */

export interface SubService {
  parent: string;
  slug: string;
  title: L<string>;
  short: L<string>;
  intro: L<string>;
  indications: L<string[]>;
  howItWorks: L<{ step: string; text: string }[]>;
  faq: L<{ q: string; a: string }[]>;
  seo: Seo;
  whatsappText: L<string>;
  visual: VisualKey;
  visualDetail: VisualKey;
  /** Show the clinic's equipment cards (content/equipment.ts) on this page. */
  equipment?: true;
}

export const subServices: SubService[] = [
  {
    parent: "fisioterapia",
    slug: "musculo-esqueletica",
    title: { pt: "Fisioterapia músculo-esquelética", en: "Musculoskeletal physiotherapy" },
    short: {
      pt: "Dor nas costas, no pescoço ou nas articulações que limita o seu dia a dia.",
      en: "Back, neck or joint pain that gets in the way of your daily life.",
    },
    intro: {
      pt: "É a área da fisioterapia que trata a dor e as limitações dos músculos, articulações, tendões e ligamentos. Pode surgir de um esforço, de uma má postura mantida durante muito tempo, de uma queda ou sem causa aparente.\n\nComeçamos por perceber onde dói, quando dói e o que o impede de fazer. A partir daí combinamos terapia manual, exercício terapêutico e, quando faz sentido, os equipamentos da clínica.\n\nO objetivo é aliviar a dor, recuperar o movimento e dar-lhe ferramentas para cuidar de si entre as sessões.",
      en: "This is the area of physiotherapy that treats pain and limitations in muscles, joints, tendons and ligaments. It can start with a strain, a posture held for too long, a fall, or for no obvious reason.\n\nWe start by understanding where it hurts, when it hurts and what it stops you doing. From there we combine manual therapy, therapeutic exercise and, when it makes sense, the clinic's equipment.\n\nThe aim is to ease pain, restore movement and give you tools to look after yourself between sessions.",
    },
    indications: {
      pt: ["Dor lombar e ciática", "Dor cervical e tensão no pescoço", "Dor no ombro", "Dor no joelho ou na anca", "Tendinopatias", "Rigidez articular"],
      en: ["Lower back pain and sciatica", "Neck pain and tension", "Shoulder pain", "Knee or hip pain", "Tendinopathies", "Joint stiffness"],
    },
    howItWorks: {
      pt: [
        { step: "Avaliação", text: "Conversamos sobre a sua queixa e avaliamos o movimento, a força e a postura." },
        { step: "Tratamento", text: "Terapia manual e exercício ajustados ao que encontrámos, explicados passo a passo." },
        { step: "Autonomia", text: "Exercícios simples para casa e reavaliações para acompanhar a evolução." },
      ],
      en: [
        { step: "Assessment", text: "We talk about your complaint and assess movement, strength and posture." },
        { step: "Treatment", text: "Manual therapy and exercise tailored to our findings, explained step by step." },
        { step: "Independence", text: "Simple exercises for home and reassessments to follow your progress." },
      ],
    },
    faq: {
      pt: [
        { q: "Preciso de exames antes da primeira sessão?", a: "Não é obrigatório. Se já tiver exames ou relatórios, traga-os: ajudam-nos a conhecer melhor o seu caso." },
        { q: "Quantas sessões vou precisar?", a: "Depende da queixa e da sua evolução. Na avaliação inicial damos-lhe uma estimativa e vamos ajustando." },
      ],
      en: [
        { q: "Do I need scans before the first session?", a: "It isn't required. If you already have scans or reports, bring them: they help us understand your case." },
        { q: "How many sessions will I need?", a: "It depends on the complaint and your progress. We give you an estimate at the first assessment and adjust as we go." },
      ],
    },
    seo: {
      pt: {
        title: "Fisioterapia músculo-esquelética em Penafiel",
        description:
          "Fisioterapia para dor lombar, cervical, no ombro, no joelho ou na anca, na Fisio Brio, em Oldrões, Penafiel. Avaliação, terapia manual e exercício.",
        shareTitle: "Fisioterapia músculo-esquelética · Fisio Brio",
        shareDescription: "Dor lombar, cervical, no ombro, joelho ou anca: avaliação e tratamento em Penafiel.",
      },
      en: {
        title: "Musculoskeletal physiotherapy in Penafiel",
        description:
          "Physiotherapy for lower back, neck, shoulder, knee or hip pain at Fisio Brio in Oldrões, Penafiel. Assessment, manual therapy and exercise.",
        shareTitle: "Musculoskeletal physiotherapy · Fisio Brio",
        shareDescription: "Lower back, neck, shoulder, knee or hip pain: assessment and treatment in Penafiel.",
      },
    },
    whatsappText: {
      pt: "Olá! Gostaria de marcar fisioterapia para uma dor músculo-esquelética.",
      en: "Hello! I would like to book physiotherapy for musculoskeletal pain.",
    },
    // Client 2026-12-10: the standing-back photo is RPG's own; not here too.
    visual: "mobilizacao", // client 2026-12-11: joint mobilisation (ankle) — the chest/neck photo read as osteopathy
    visualDetail: "salaClara",
  },
  {
    parent: "fisioterapia",
    slug: "desportiva",
    title: { pt: "Fisioterapia desportiva", en: "Sports physiotherapy" },
    short: {
      pt: "Lesões do desporto e um regresso à atividade planeado com tempo.",
      en: "Sports injuries and a carefully planned return to activity.",
    },
    intro: {
      pt: "Para quem pratica desporto, de forma amadora ou federada, e se lesionou ou sente dor ao treinar. Avaliamos a lesão, o gesto desportivo e a carga de treino.\n\nO tratamento passa por recuperar a mobilidade e a força e por voltar ao desporto de forma progressiva, com etapas claras e critérios para avançar.\n\nTambém trabalhamos a prevenção: identificar o que pode estar a sobrecarregar o corpo antes de surgir uma nova lesão.",
      en: "For people who play sport, recreationally or competitively, and have been injured or feel pain when training. We assess the injury, the sporting movement and the training load.\n\nTreatment focuses on restoring mobility and strength and returning to sport progressively, with clear stages and criteria for moving on.\n\nWe also work on prevention: spotting what may be overloading the body before a new injury appears.",
    },
    indications: {
      pt: ["Entorses do tornozelo", "Lesões musculares", "Tendinopatias", "Dor no joelho do corredor", "Dor no ombro em desportos de lançamento", "Regresso ao treino após paragem"],
      en: ["Ankle sprains", "Muscle injuries", "Tendinopathies", "Runner's knee pain", "Shoulder pain in throwing sports", "Returning to training after a break"],
    },
    howItWorks: {
      pt: [
        { step: "Avaliação", text: "Lesão, gesto desportivo, treino e objetivos: o que quer voltar a fazer e quando." },
        { step: "Recuperação", text: "Terapia manual, exercício e controlo da carga para recuperar mobilidade e força." },
        { step: "Regresso", text: "Retorno progressivo ao treino e à competição, com critérios em cada etapa." },
      ],
      en: [
        { step: "Assessment", text: "Injury, sporting movement, training and goals: what you want to get back to, and when." },
        { step: "Recovery", text: "Manual therapy, exercise and load management to restore mobility and strength." },
        { step: "Return", text: "A gradual return to training and competition, with criteria at each stage." },
      ],
    },
    faq: {
      pt: [
        { q: "Posso continuar a treinar durante o tratamento?", a: "Muitas vezes sim, com adaptações. Na avaliação dizemos-lhe o que pode manter e o que deve pausar." },
        { q: "Acompanham atletas de clubes?", a: "Acompanhamos atletas de qualquer nível. Se o seu clube tiver equipa médica, articulamo-nos com ela sempre que necessário." },
      ],
      en: [
        { q: "Can I keep training during treatment?", a: "Often yes, with some changes. At the assessment we tell you what you can keep doing and what to pause." },
        { q: "Do you work with club athletes?", a: "We work with athletes at every level. If your club has a medical team, we coordinate with them whenever needed." },
      ],
    },
    seo: {
      pt: {
        title: "Fisioterapia desportiva em Penafiel",
        description:
          "Recuperação de lesões desportivas e regresso ao treino na Fisio Brio, em Oldrões, Penafiel: avaliação, tratamento e exercício orientado, passo a passo.",
        shareTitle: "Fisioterapia desportiva · Fisio Brio",
        shareDescription: "Lesionou-se a treinar? Recuperação e regresso ao treino, passo a passo, em Penafiel.",
      },
      en: {
        title: "Sports physiotherapy in Penafiel",
        description:
          "Sports injury recovery and return to training at Fisio Brio in Oldrões, Penafiel: assessment, treatment and guided exercise, step by step.",
        shareTitle: "Sports physiotherapy · Fisio Brio",
        shareDescription: "Injured while training? Recovery and return to sport, step by step, in Penafiel.",
      },
    },
    whatsappText: {
      pt: "Olá! Gostaria de marcar fisioterapia desportiva.",
      en: "Hello! I would like to book sports physiotherapy.",
    },
    visual: "pilates",
    visualDetail: "espaldar",
  },
  {
    parent: "fisioterapia",
    slug: "pos-operatoria",
    title: { pt: "Reabilitação pós-operatória", en: "Post-operative rehabilitation" },
    short: {
      pt: "Recuperação depois de uma cirurgia, em articulação com o seu médico.",
      en: "Recovery after surgery, in step with your surgeon's guidance.",
    },
    intro: {
      pt: "Depois de uma cirurgia ortopédica, como ao joelho, à anca, ao ombro ou à coluna, a fisioterapia ajuda a recuperar o movimento, a força e a confiança para as tarefas do dia a dia.\n\nSeguimos as indicações do cirurgião e os prazos de cada fase. Começamos pelo que é possível em segurança e vamos progredindo à medida que o corpo responde.\n\nSe for difícil vir à clínica nas primeiras semanas, podemos começar em sua casa, com a fisioterapia ao domicílio.",
      en: "After orthopaedic surgery, such as on the knee, hip, shoulder or spine, physiotherapy helps you regain movement, strength and confidence for everyday tasks.\n\nWe follow your surgeon's instructions and the timing of each phase. We start with what is safe and progress as your body responds.\n\nIf coming to the clinic is hard in the first weeks, we can start at your home with home physiotherapy.",
    },
    indications: {
      pt: ["Prótese do joelho ou da anca", "Reconstrução de ligamentos", "Cirurgia ao ombro", "Cirurgia à coluna", "Fraturas operadas", "Artroscopias"],
      en: ["Knee or hip replacement", "Ligament reconstruction", "Shoulder surgery", "Spinal surgery", "Surgically treated fractures", "Arthroscopies"],
    },
    howItWorks: {
      pt: [
        { step: "Avaliação", text: "Lemos o relatório cirúrgico e as indicações do médico e avaliamos o seu ponto de partida." },
        { step: "Fases", text: "Mobilidade, força e marcha, respeitando os prazos de cicatrização de cada fase." },
        { step: "Autonomia", text: "Treino das tarefas do dia a dia e exercícios para continuar em casa." },
      ],
      en: [
        { step: "Assessment", text: "We read the surgical report and your surgeon's instructions and assess your starting point." },
        { step: "Phases", text: "Mobility, strength and walking, respecting the healing time of each phase." },
        { step: "Independence", text: "Practising everyday tasks and exercises to continue at home." },
      ],
    },
    faq: {
      pt: [
        { q: "Quando devo começar a fisioterapia depois da cirurgia?", a: "Depende da cirurgia e das indicações do seu médico. Fale connosco assim que tiver alta e combinamos o início." },
        { q: "Preciso de prescrição médica?", a: "Traga as indicações do cirurgião ou o relatório da cirurgia: são essenciais para planear a reabilitação em segurança." },
      ],
      en: [
        { q: "When should I start physiotherapy after surgery?", a: "It depends on the operation and your surgeon's instructions. Get in touch once you are discharged and we will agree a start date." },
        { q: "Do I need a referral?", a: "Please bring your surgeon's instructions or the surgical report: they are essential to plan your rehabilitation safely." },
      ],
    },
    seo: {
      pt: {
        title: "Reabilitação pós-operatória em Penafiel",
        description:
          "Fisioterapia depois de cirurgia ao joelho, anca, ombro ou coluna, na Fisio Brio, em Oldrões, Penafiel, ou em sua casa. Seguimos as indicações do cirurgião.",
        shareTitle: "Reabilitação pós-operatória · Fisio Brio",
        shareDescription: "Foi operado(a)? Fisioterapia após cirurgia ao joelho, anca, ombro ou coluna, na clínica ou em casa.",
      },
      en: {
        title: "Post-operative rehabilitation in Penafiel",
        description:
          "Physiotherapy after knee, hip, shoulder or spinal surgery at Fisio Brio in Oldrões, Penafiel, or at home. We follow your surgeon's instructions.",
        shareTitle: "Post-operative rehab · Fisio Brio",
        shareDescription: "Had surgery? Physiotherapy after knee, hip, shoulder or spinal surgery, at the clinic or at home.",
      },
    },
    whatsappText: {
      pt: "Olá! Fui operado(a) e gostaria de marcar reabilitação pós-operatória.",
      en: "Hello! I have had surgery and would like to book post-operative rehabilitation.",
    },
    visual: "pilatesDetalhe",
    visualDetail: "sala",
  },
  // Added on the client's request (2026-12-10). Copy kept general: no named
  // techniques or conditions the clinic hasn't listed. [CONFIRMAR] who delivers it.
  {
    parent: "fisioterapia",
    slug: "neurologica",
    title: { pt: "Fisioterapia neurológica", en: "Neurological physiotherapy" },
    short: {
      pt: "Recuperar movimento, equilíbrio e autonomia depois de uma lesão ou doença neurológica.",
      en: "Regaining movement, balance and independence after a neurological injury or condition.",
    },
    intro: {
      pt: "É a área da fisioterapia que acompanha pessoas com alterações do sistema nervoso, como depois de um AVC ou em doenças neurológicas que afetam o movimento, o equilíbrio e a coordenação.\n\nAvaliamos o que a pessoa consegue fazer hoje e o que é mais importante recuperar: andar com mais segurança, levantar-se sozinha, usar melhor o braço ou a mão nas tarefas do dia a dia.\n\nO plano é feito à medida e revisto com regularidade, com a família sempre que ajuda. Quando a deslocação é difícil, podemos acompanhar em casa, com a fisioterapia ao domicílio.",
      en: "This is the area of physiotherapy that supports people with changes in the nervous system, such as after a stroke or with neurological conditions that affect movement, balance and coordination.\n\nWe assess what the person can do today and what matters most to regain: walking more safely, getting up unaided, making better use of the arm or hand in everyday tasks.\n\nThe plan is tailored and reviewed regularly, with the family involved whenever it helps. When travelling is difficult, we can continue at home with home physiotherapy.",
    },
    indications: {
      pt: ["Depois de um AVC", "Doença de Parkinson", "Esclerose múltipla", "Alterações do equilíbrio e quedas", "Dificuldade na marcha", "Lesões de nervos periféricos"],
      en: ["After a stroke", "Parkinson's disease", "Multiple sclerosis", "Balance problems and falls", "Difficulty walking", "Peripheral nerve injuries"],
    },
    howItWorks: {
      pt: [
        { step: "Avaliação", text: "Movimento, força, equilíbrio e marcha, e os objetivos da pessoa e da família." },
        { step: "Treino", text: "Exercício orientado e treino das tarefas do dia a dia, ajustados a cada fase." },
        { step: "Autonomia", text: "Estratégias e exercícios para casa, com reavaliações para acompanhar a evolução." },
      ],
      en: [
        { step: "Assessment", text: "Movement, strength, balance and walking, and the goals of the person and their family." },
        { step: "Training", text: "Guided exercise and practice of everyday tasks, adjusted to each stage." },
        { step: "Independence", text: "Strategies and exercises for home, with reassessments to follow progress." },
      ],
    },
    faq: {
      pt: [
        { q: "Preciso de relatório médico?", a: "Ajuda muito. Traga os relatórios e exames que tiver: permitem-nos planear o acompanhamento com segurança." },
        { q: "Um familiar pode assistir às sessões?", a: "Sim, e muitas vezes é útil: assim aprende a ajudar nos exercícios e nas tarefas do dia a dia." },
      ],
      en: [
        { q: "Do I need a medical report?", a: "It helps a great deal. Bring any reports and scans you have: they let us plan care safely." },
        { q: "Can a family member attend the sessions?", a: "Yes, and it is often useful: they learn how to help with the exercises and everyday tasks." },
      ],
    },
    seo: {
      pt: {
        title: "Fisioterapia neurológica em Penafiel",
        description:
          "Fisioterapia depois de um AVC ou em doenças neurológicas, na Fisio Brio, em Oldrões, Penafiel, ou em casa: movimento, equilíbrio, marcha e autonomia.",
        shareTitle: "Fisioterapia neurológica · Fisio Brio",
        shareDescription: "Movimento, equilíbrio e autonomia após um AVC ou doença neurológica, em Penafiel.",
      },
      en: {
        title: "Neurological physiotherapy in Penafiel",
        description:
          "Physiotherapy after a stroke or with neurological conditions at Fisio Brio in Oldrões, Penafiel, or at home: movement, balance, walking and independence.",
        shareTitle: "Neurological physiotherapy · Fisio Brio",
        shareDescription: "Movement, balance and independence after a stroke or neurological condition, in Penafiel.",
      },
    },
    whatsappText: {
      pt: "Olá! Gostaria de marcar fisioterapia neurológica.",
      en: "Hello! I would like to book neurological physiotherapy.",
    },
    visual: "neurologicaBanda",
    visualDetail: "neurologicaMaos",
  },
  {
    parent: "fisioterapia",
    slug: "equipamentos",
    title: { pt: "Eletroterapia, pressoterapia e ecografia", en: "Electrotherapy, pressotherapy and ultrasound" },
    short: {
      pt: "Os equipamentos da clínica, usados como complemento ao tratamento.",
      en: "The clinic's equipment, used alongside your treatment.",
    },
    intro: {
      pt: "Além das mãos e do exercício, a Fisio Brio dispõe de equipamentos que podem complementar o tratamento. Usamo-los quando acrescentam algo ao seu caso, nunca como substituto da avaliação e do exercício.\n\nA ecografia permite observar músculos, tendões e articulações durante a consulta. A eletroterapia usa correntes elétricas suaves, por exemplo para o alívio da dor ou para estimular o músculo. A pressoterapia aplica compressão nas pernas com botas próprias.\n\nNa avaliação explicamos se algum destes recursos faz sentido para si e porquê.",
      en: "Alongside hands-on work and exercise, Fisio Brio has equipment that can complement treatment. We use it when it adds something to your case, never as a substitute for assessment and exercise.\n\nUltrasound imaging lets us look at muscles, tendons and joints during the appointment. Electrotherapy uses gentle electrical currents, for example to ease pain or stimulate muscle. Pressotherapy applies compression to the legs with dedicated boots.\n\nAt the assessment we explain whether any of these suits you, and why.",
    },
    indications: {
      pt: ["Observação de músculos e tendões por ecografia", "Alívio da dor", "Estimulação muscular", "Sensação de pernas pesadas", "Complemento à recuperação de lesões"],
      en: ["Looking at muscles and tendons with ultrasound", "Pain relief", "Muscle stimulation", "Heavy, tired legs", "Support for injury recovery"],
    },
    howItWorks: {
      pt: [
        { step: "Avaliação", text: "Decidimos consigo se algum equipamento faz sentido no seu plano." },
        { step: "Aplicação", text: "Explicamos o que vai sentir e ajustamos a intensidade ao seu conforto." },
        { step: "Integração", text: "Os equipamentos entram como complemento à terapia manual e ao exercício." },
      ],
      en: [
        { step: "Assessment", text: "Together we decide whether any equipment belongs in your plan." },
        { step: "Application", text: "We explain what you will feel and adjust the intensity to your comfort." },
        { step: "Integration", text: "Equipment complements manual therapy and exercise." },
      ],
    },
    faq: {
      pt: [
        { q: "A eletroterapia dói?", a: "Não deve doer. Sente um formigueiro ou contração ligeira, e a intensidade é ajustada ao seu conforto." },
        { q: "Posso marcar só pressoterapia?", a: "Fale connosco: avaliamos primeiro se é indicada para si." },
      ],
      en: [
        { q: "Does electrotherapy hurt?", a: "It shouldn't. You feel a tingling or a light contraction, and the intensity is adjusted to your comfort." },
        { q: "Can I book pressotherapy on its own?", a: "Get in touch: we first check whether it suits you." },
      ],
    },
    seo: {
      pt: {
        title: "Equipamentos de fisioterapia em Penafiel",
        description:
          "Ecógrafo, eletroterapia, pressoterapia e material de exercício na Fisio Brio, em Oldrões, Penafiel, usados como complemento ao tratamento manual.",
        shareTitle: "Os nossos equipamentos · Fisio Brio",
        shareDescription: "As mãos primeiro, a tecnologia a seguir: ecografia, eletroterapia e pressoterapia em Penafiel.",
      },
      en: {
        title: "Physiotherapy equipment in Penafiel",
        description:
          "Ultrasound imaging, electrotherapy, pressotherapy and exercise equipment at Fisio Brio in Oldrões, Penafiel, used alongside hands-on treatment.",
        shareTitle: "Our equipment · Fisio Brio",
        shareDescription: "Hands first, technology alongside: ultrasound, electrotherapy and pressotherapy in Penafiel.",
      },
    },
    whatsappText: {
      pt: "Olá! Gostaria de saber mais sobre os equipamentos de fisioterapia.",
      en: "Hello! I would like to know more about your physiotherapy equipment.",
    },
    visual: "salaEquipamento",
    // Pressotherapy in use: the device close-ups (ecógrafo included) are in the equipment grid below.
    visualDetail: "salaTerapias",
    equipment: true,
  },
];

export function subServicesOf(parent: string) {
  return subServices.filter((s) => s.parent === parent);
}

export function getSubService(parent: string, slug: string) {
  return subServices.find((s) => s.parent === parent && s.slug === slug);
}

export const subServiceHref = (s: SubService) => `/${s.parent}/${s.slug}`;
