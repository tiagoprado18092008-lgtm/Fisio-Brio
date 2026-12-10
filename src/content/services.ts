import type { ImageSlot, L, Seo } from "./types";
import type { VisualKey } from "./images";

/*
 * Services — single source of truth for nav, footer, home and the
 * /[slug] service pages. Copy rules: PT-PT, close and professional tone,
 * no cure promises, no guaranteed results, no comparisons with other clinics.
 * EN fields stay "" until Phase 4 (UI falls back to PT).
 */

export type ServiceCategory = "tratamentos" | "movimento-mente";

export interface Service {
  slug: string;
  category: ServiceCategory;
  icon: string; // lucide icon name
  featured?: boolean; // highlighted on the home page
  title: L<string>;
  short: L<string>; // one sentence for cards
  intro: L<string>; // "O que é" — paragraphs separated by a blank line
  indications: L<string[]>; // "Para quem é indicado"
  benefits: L<string[]>;
  howItWorks: L<{ step: string; text: string }[]>; // first visit → plan → follow-up
  faq: L<{ q: string; a: string }[]>;
  professionals: string[]; // team slugs
  whatsappText: L<string>;
  seo: Seo;
  image: ImageSlot;
  /** Open-licence photo shown until the clinic photos exist (content/images.ts). */
  visual: VisualKey;
  /** Second photo, shown beside "O que é". */
  visualDetail: VisualKey;
  /**
   * No photographs on this service's page or cards (home physiotherapy: the
   * shoot has no home-visit pictures, client 2026-12-04 — an informative page).
   */
  photoFree?: boolean;
  /**
   * Show the clinic's equipment cards (content/equipment.ts) on this page —
   * the services the machines are used in (client 2026-12-05: on the service
   * pages, not on the home page).
   */
  equipment?: true;
}

export const categories: { id: ServiceCategory; title: L<string>; description: L<string> }[] = [
  {
    id: "tratamentos",
    title: { pt: "Tratamentos", en: "Treatments" },
    description: {
      pt: "Avaliação e tratamento da dor e do movimento, na clínica ou em sua casa.",
      en: "Assessment and treatment of pain and movement, at the clinic or in your home.",
    },
  },
  {
    id: "movimento-mente",
    title: { pt: "Movimento & Mente", en: "Movement & Mind" },
    description: {
      pt: "Exercício terapêutico orientado e acompanhamento psicológico, para a saúde física e emocional.",
      en: "Guided therapeutic exercise and psychological support, for physical and emotional health.",
    },
  },
];

const img = (slug: string, pt: string, en: string): ImageSlot => ({
  src: `/images/servicos/${slug}.jpg`,
  alt: { pt, en },
  ready: false,
});

export const services: Service[] = [
  // ───────────────────────────── Tratamentos ─────────────────────────────
  {
    slug: "fisioterapia",
    category: "tratamentos",
    icon: "Activity",
    featured: true,
    title: { pt: "Fisioterapia", en: "Physiotherapy" },
    short: {
      pt: "Avaliação e tratamento da dor e das alterações do movimento, com um plano pensado para si.",
      en: "Assessment and treatment of pain and movement problems, with a plan designed around you.",
    },
    intro: {
      pt: "A fisioterapia avalia e trata a dor e as alterações do movimento que limitam o seu dia a dia: do trabalho ao desporto, das tarefas de casa ao simples gesto de pegar num neto ao colo.\n\nNa Fisio Brio, cada tratamento começa por perceber o que se passa e o que é importante para si. A partir daí combinamos exercício terapêutico, terapia manual e outros recursos da clínica num plano ajustado à sua condição e aos seus objetivos.\n\nAo longo do processo explicamos o que estamos a fazer e porquê, para que saiba como cuidar de si também fora das sessões.",
      en: "Physiotherapy assesses and treats the pain and movement problems that get in the way of your day: from work to sport, from housework to something as simple as picking up a grandchild.\n\nAt Fisio Brio, every treatment starts by understanding what is going on and what matters to you. From there we combine therapeutic exercise, manual therapy and the clinic's other resources in a plan suited to your condition and your goals.\n\nThroughout, we explain what we are doing and why, so that you also know how to look after yourself between sessions.",
    },
    indications: {
      pt: [
        "Dor lombar e cervical",
        "Tendinopatias (ombro, cotovelo, joelho, tendão de Aquiles)",
        "Entorses e outras lesões articulares",
        "Lesões desportivas",
        "Recuperação após cirurgia ortopédica",
        "Dor crónica",
        "Reabilitação funcional após lesão ou período de inatividade",
      ],
      en: [
        "Lower back and neck pain",
        "Tendinopathies (shoulder, elbow, knee, Achilles tendon)",
        "Sprains and other joint injuries",
        "Sports injuries",
        "Recovery after orthopaedic surgery",
        "Chronic pain",
        "Functional rehabilitation after an injury or a period of inactivity"
      ],
    },
    benefits: {
      pt: [
        "Plano de tratamento definido a partir da sua avaliação",
        "Exercícios que pode continuar a fazer em casa",
        "Ajuda a recuperar a confiança no movimento",
        "Acompanhamento próximo, com ajustes ao longo do tratamento",
      ],
      en: [
        "A treatment plan based on your assessment",
        "Exercises you can keep doing at home",
        "Help to regain confidence in moving",
        "Close follow-up, with adjustments along the way"
      ],
    },
    howItWorks: {
      pt: [
        {
          step: "Primeira consulta",
          text: "Conversamos sobre a sua queixa, a sua história e os seus objetivos, e fazemos uma avaliação física completa.",
        },
        {
          step: "Plano de tratamento",
          text: "Explicamos o que encontrámos e propomos um plano com a frequência de sessões e as técnicas mais adequadas.",
        },
        {
          step: "Acompanhamento",
          text: "Reavaliamos regularmente e ajustamos o plano à sua evolução, com exercícios para fazer entre sessões.",
        },
      ],
      en: [
        {
          "step": "First appointment",
          "text": "We talk about your complaint, your history and your goals, and carry out a full physical assessment."
        },
        {
          "step": "Treatment plan",
          "text": "We explain what we found and suggest a plan with the frequency of sessions and the most suitable techniques."
        },
        {
          "step": "Follow-up",
          "text": "We reassess regularly and adjust the plan to your progress, with exercises to do between sessions."
        }
      ],
    },
    faq: {
      pt: [
        {
          q: "Preciso de prescrição médica para marcar?",
          a: "Não é obrigatório. Pode marcar diretamente uma consulta de avaliação. Se tiver relatórios ou exames, traga-os: ajudam-nos a conhecer melhor a sua situação.",
        },
        {
          q: "Quantas sessões vou precisar?",
          a: "Depende de cada caso. Na primeira consulta fazemos uma avaliação e propomos um plano, que vamos ajustando conforme a sua evolução.",
        },
        {
          q: "Que roupa devo levar?",
          a: "Roupa confortável que permita movimentar-se e deixar a zona a tratar acessível, por exemplo calções ou calças de fato de treino.",
        },
      ],
      en: [
        {
          "q": "Do I need a doctor's referral to book?",
          "a": "No, it is not required. You can book an assessment directly. If you have reports or scans, bring them along: they help us understand your situation."
        },
        {
          "q": "How many sessions will I need?",
          "a": "It depends on each case. At the first appointment we carry out an assessment and suggest a plan, which we adjust as you progress."
        },
        {
          "q": "What should I wear?",
          "a": "Comfortable clothes that let you move and leave the area being treated accessible, such as shorts or tracksuit bottoms."
        }
      ],
    },
    professionals: ["joana-mota", "daniela-moreira", "vania-moreira"],
    whatsappText: {
      pt: "Olá! Gostaria de marcar uma consulta de Fisioterapia.",
      en: "Hello! I would like to book a physiotherapy appointment.",
    },
    seo: {
      pt: {
        title: "Fisioterapia em Penafiel: dor e lesões",
        description:
          "Fisioterapia em Oldrões, Penafiel: avaliação e tratamento da dor lombar e cervical, lesões desportivas, tendinopatias e recuperação depois de uma cirurgia.",
        shareTitle: "Fisioterapia em Penafiel · Fisio Brio",
        shareDescription: "Dor nas costas ou no pescoço, uma lesão ou uma cirurgia? Avaliamos e tratamos cada caso.",
      },
      en: {
        title: "Physiotherapy in Penafiel: pain and injuries",
        description:
          "Physiotherapy in Oldrões, Penafiel: assessment and treatment of lower back and neck pain, sports injuries, tendinopathies and recovery after surgery.",
        shareTitle: "Physiotherapy in Penafiel · Fisio Brio",
        shareDescription: "Back or neck pain, an injury or recovering from surgery? We assess and treat each case.",
      },
    },
    image: img("fisioterapia", "Sessão de fisioterapia na Fisio Brio", "Physiotherapy session at Fisio Brio"),
    visual: "fisioterapia",
    visualDetail: "fisioterapiaDetalhe",
    equipment: true,
  },
  {
    slug: "rpg",
    category: "tratamentos",
    icon: "PersonStanding",
    title: { pt: "RPG — Reeducação Postural Global", en: "GPR — Global Postural Reeducation" },
    short: {
      pt: "Trabalho postural por cadeias musculares, com posturas ativas e progressivas.",
      en: "Postural work through muscle chains, with active, progressive postures.",
    },
    intro: {
      pt: "A Reeducação Postural Global (RPG) é um método de fisioterapia que olha para a postura como um todo. Em vez de tratar apenas o sítio onde dói, trabalha as cadeias musculares que ligam diferentes partes do corpo.\n\nNas sessões, o fisioterapeuta orienta-o em posturas ativas, mantidas e progressivas, com atenção à respiração e ao alinhamento. É um trabalho calmo e exigente ao mesmo tempo, feito sempre ao seu ritmo.\n\nO objetivo é ajudar o corpo a encontrar um equilíbrio mais confortável e a reduzir as compensações que se foram instalando ao longo do tempo.",
      en: "Global Postural Reeducation (GPR, known in Portugal as RPG) is a physiotherapy method that looks at posture as a whole. Instead of treating only the spot that hurts, it works on the muscle chains that link different parts of the body.\n\nIn each session the physiotherapist guides you through active, sustained and progressive postures, paying attention to breathing and alignment. The work is calm and demanding at the same time, and always done at your pace.\n\nThe aim is to help the body find a more comfortable balance and to reduce the compensations that have built up over time.",
    },
    indications: {
      pt: [
        "Alterações posturais",
        "Escoliose",
        "Dores de coluna recorrentes",
        "Compensações e tensões musculares",
        "Desconforto associado a longos períodos sentado",
      ],
      en: [
        "Postural changes",
        "Scoliosis",
        "Recurring back pain",
        "Muscle compensations and tension",
        "Discomfort from long periods of sitting"
      ],
    },
    benefits: {
      pt: [
        "Maior consciência da sua postura no dia a dia",
        "Trabalho global, não apenas da zona com dor",
        "Sessões individuais, ao seu ritmo",
        "Complementa outros tratamentos de fisioterapia",
      ],
      en: [
        "Greater awareness of your posture in daily life",
        "Whole-body work, not only the painful area",
        "One-to-one sessions, at your pace",
        "Complements other physiotherapy treatments"
      ],
    },
    howItWorks: {
      pt: [
        {
          step: "Primeira consulta",
          text: "Avaliamos a sua postura, as suas queixas e a forma como o corpo se organiza em diferentes posições.",
        },
        {
          step: "Plano de tratamento",
          text: "Escolhemos as posturas de trabalho mais adequadas e definimos a frequência das sessões.",
        },
        {
          step: "Acompanhamento",
          text: "As posturas evoluem de forma progressiva, com reavaliações regulares e orientações para o dia a dia.",
        },
      ],
      en: [
        {
          "step": "First appointment",
          "text": "We assess your posture, your complaints and how your body organises itself in different positions."
        },
        {
          "step": "Treatment plan",
          "text": "We choose the most suitable working postures and agree how often the sessions will be."
        },
        {
          "step": "Follow-up",
          "text": "The postures progress gradually, with regular reassessments and advice for everyday life."
        }
      ],
    },
    faq: {
      pt: [
        {
          q: "A RPG é dolorosa?",
          a: "Não deve ser. As posturas são exigentes e podem provocar sensação de alongamento ou cansaço, mas são sempre ajustadas ao que consegue fazer.",
        },
        {
          q: "As sessões são individuais?",
          a: "Sim. Cada sessão é acompanhada de perto pelo fisioterapeuta, com as posturas adaptadas a si.",
        },
        {
          q: "Pode ser feita por crianças e adolescentes?",
          a: "Sim, a RPG pode ser indicada em idades jovens, por exemplo em casos de escoliose. A avaliação inicial ajuda a perceber se é a abordagem certa.",
        },
      ],
      en: [
        {
          "q": "Is GPR painful?",
          "a": "It should not be. The postures are demanding and may cause a stretching sensation or tiredness, but they are always adjusted to what you can do."
        },
        {
          "q": "Are the sessions one-to-one?",
          "a": "Yes. Each session is closely guided by the physiotherapist, with the postures adapted to you."
        },
        {
          "q": "Is it suitable for children and teenagers?",
          "a": "Yes, GPR can be appropriate at a young age, for example in cases of scoliosis. The first assessment helps us see whether it is the right approach."
        }
      ],
    },
    professionals: [], // [CONFIRMAR] who delivers RPG
    whatsappText: {
      pt: "Olá! Gostaria de saber mais sobre RPG e marcar uma avaliação.",
      en: "Hello! I would like to know more about GPR and book an assessment.",
    },
    seo: {
      pt: {
        title: "RPG – Reeducação Postural Global em Penafiel",
        description:
          "RPG em Oldrões, Penafiel: trabalho postural por cadeias musculares para alterações posturais, escoliose e dores de coluna recorrentes. Sessões individuais.",
        shareTitle: "RPG – Reeducação Postural Global · Fisio Brio",
        shareDescription: "Postura, escoliose e dores de coluna que voltam: sessões individuais de RPG em Penafiel.",
      },
      en: {
        title: "Global Postural Reeducation (GPR) in Penafiel",
        description:
          "Global Postural Reeducation in Oldrões, Penafiel: work on muscle chains for posture problems, scoliosis and recurring back pain. One-to-one sessions.",
        shareTitle: "Global Postural Reeducation · Fisio Brio",
        shareDescription: "Posture, scoliosis and back pain that keeps coming back: one-to-one GPR sessions in Penafiel.",
      },
    },
    image: img("rpg", "Sessão de Reeducação Postural Global", "Global Postural Reeducation session"),
    visual: "rpgDetalhe",
    visualDetail: "rpg",
  },
  {
    slug: "osteopatia",
    category: "tratamentos",
    icon: "Hand",
    featured: true,
    title: { pt: "Osteopatia", en: "Osteopathy" },
    short: {
      pt: "Terapia manual que avalia o corpo como um todo para tratar dor e tensões.",
      en: "Manual therapy that assesses the body as a whole to treat pain and tension.",
    },
    intro: {
      pt: "A osteopatia é uma terapia manual que avalia o corpo como um todo. Parte da ideia de que as estruturas do corpo estão ligadas entre si e que uma limitação numa zona pode refletir-se noutra.\n\nNa consulta, o osteopata usa as mãos para avaliar a mobilidade das articulações, dos músculos e de outros tecidos, e aplica técnicas manuais adaptadas a cada pessoa: mobilizações, técnicas de tecidos moles e manipulações suaves.\n\nNa Fisio Brio, a osteopatia trabalha lado a lado com a fisioterapia, para que tenha a abordagem mais adequada à sua situação.",
      en: "Osteopathy is a manual therapy that assesses the body as a whole. It starts from the idea that the body's structures are connected and that a restriction in one area can show up in another.\n\nDuring the appointment, the osteopath uses their hands to assess how the joints, muscles and other tissues move, and applies manual techniques suited to each person: mobilisations, soft-tissue techniques and gentle manipulations.\n\nAt Fisio Brio, osteopathy works side by side with physiotherapy, so that you get the approach that best suits your situation.",
    },
    indications: {
      pt: [
        "Dores lombares e cervicais",
        "Cefaleias de tensão",
        "Tensões musculares",
        "Limitações da mobilidade articular",
        "Desconforto associado ao stress ou à postura de trabalho",
      ],
      en: [
        "Lower back and neck pain",
        "Tension headaches",
        "Muscle tension",
        "Restricted joint mobility",
        "Discomfort linked to stress or working posture"
      ],
    },
    benefits: {
      pt: [
        "Abordagem global do corpo",
        "Técnicas manuais adaptadas à sua condição",
        "Pode complementar a fisioterapia e o exercício",
        "Consulta centrada nas suas queixas e objetivos",
      ],
      en: [
        "A whole-body approach",
        "Manual techniques adapted to your condition",
        "Can complement physiotherapy and exercise",
        "Appointments focused on your complaints and goals"
      ],
    },
    howItWorks: {
      pt: [
        {
          step: "Primeira consulta",
          text: "Ouvimos as suas queixas e a sua história clínica e fazemos uma avaliação manual e de mobilidade.",
        },
        {
          step: "Plano de tratamento",
          text: "Explicamos o que encontrámos e as técnicas que propomos, e tratamos já nessa consulta quando é indicado.",
        },
        {
          step: "Acompanhamento",
          text: "Definimos o espaçamento entre consultas e, se fizer sentido, articulamos com a fisioterapia ou o pilates clínico.",
        },
      ],
      en: [
        {
          "step": "First appointment",
          "text": "We listen to your complaints and medical history and carry out a manual and mobility assessment."
        },
        {
          "step": "Treatment plan",
          "text": "We explain what we found and the techniques we suggest, and start treatment in that appointment when appropriate."
        },
        {
          "step": "Follow-up",
          "text": "We agree the interval between appointments and, where it makes sense, combine it with physiotherapy or clinical pilates."
        }
      ],
    },
    faq: {
      pt: [
        {
          q: "Qual a diferença entre osteopatia e fisioterapia?",
          a: "Ambas tratam a dor e as limitações do movimento. A osteopatia centra-se sobretudo em técnicas manuais e numa avaliação global; a fisioterapia junta frequentemente o exercício terapêutico. Na avaliação indicamos a abordagem mais adequada.",
        },
        {
          q: "As técnicas são dolorosas?",
          a: "As técnicas são aplicadas de forma suave e ajustadas à sua tolerância. Pode haver algum desconforto ligeiro, e pode sempre pedir para parar.",
        },
        {
          q: "Com que frequência devo fazer consultas?",
          a: "Varia de pessoa para pessoa. Normalmente há algum intervalo entre consultas para o corpo responder ao tratamento; definimos isso consigo.",
        },
      ],
      en: [
        {
          "q": "What is the difference between osteopathy and physiotherapy?",
          "a": "Both treat pain and movement problems. Osteopathy focuses mainly on manual techniques and a whole-body assessment; physiotherapy often adds therapeutic exercise. After the assessment we suggest the most suitable approach."
        },
        {
          "q": "Are the techniques painful?",
          "a": "The techniques are applied gently and adjusted to your tolerance. There may be some mild discomfort, and you can always ask us to stop."
        },
        {
          "q": "How often should I come?",
          "a": "It varies from person to person. There is usually a gap between appointments so the body can respond to treatment; we agree this with you."
        }
      ],
    },
    professionals: ["joana-mota"],
    whatsappText: {
      pt: "Olá! Gostaria de marcar uma consulta de Osteopatia.",
      en: "Hello! I would like to book an osteopathy appointment.",
    },
    seo: {
      pt: {
        title: "Osteopatia em Penafiel: dor e mobilidade",
        description:
          "Osteopatia em Oldrões, Penafiel: terapia manual para dores lombares e cervicais, cefaleias de tensão e limitações de mobilidade. Marque a sua consulta.",
        shareTitle: "Osteopatia em Penafiel · Fisio Brio",
        shareDescription: "Terapia manual para dores lombares e cervicais, dores de cabeça de tensão e falta de mobilidade.",
      },
      en: {
        title: "Osteopathy in Penafiel: pain and mobility",
        description:
          "Osteopathy in Oldrões, Penafiel: manual therapy for lower back and neck pain, tension headaches and restricted mobility. Book your appointment.",
        shareTitle: "Osteopathy in Penafiel · Fisio Brio",
        shareDescription: "Manual therapy for lower back and neck pain, tension headaches and restricted movement.",
      },
    },
    image: img("osteopatia", "Consulta de osteopatia na Fisio Brio", "Osteopathy appointment at Fisio Brio"),
    visual: "osteopatiaMaos",
    // Client 2026-12-09: hands at the nape on top, the foot below.
    visualDetail: "mobilizacao",
  },
  {
    slug: "osteopatia-pediatrica",
    category: "tratamentos",
    icon: "Baby",
    title: { pt: "Osteopatia Pediátrica", en: "Paediatric Osteopathy" },
    short: {
      pt: "Abordagem manual suave, adaptada a bebés e crianças, em complemento ao pediatra.",
      en: "A gentle manual approach for babies and children, alongside their paediatrician.",
    },
    intro: {
      pt: "A osteopatia pediátrica é uma abordagem manual suave, adaptada ao corpo dos bebés e das crianças. As técnicas são delicadas e respeitam o ritmo e o conforto de cada criança.\n\nÉ sempre um complemento ao acompanhamento do pediatra, nunca uma alternativa. Se for necessário, orientamos a família para o médico ou outro profissional de saúde.\n\nNa consulta, os pais estão sempre presentes. Explicamos o que observamos e deixamos orientações simples para o dia a dia, como posições ao colo, ao brincar e ao dormir.",
      en: "Paediatric osteopathy is a gentle manual approach adapted to the bodies of babies and children. The techniques are delicate and respect each child's pace and comfort.\n\nIt always complements the care of the paediatrician and is never an alternative to it. When needed, we refer the family to the doctor or another health professional.\n\nParents are always present during the appointment. We explain what we observe and leave simple advice for everyday life, such as positions for holding, playing and sleeping.",
    },
    indications: {
      pt: [
        "Torcicolo do bebé",
        "Assimetrias cranianas posicionais (cabeça achatada de um lado)",
        "Preferência por virar a cabeça sempre para o mesmo lado",
        "Alterações posturais na infância",
      ],
      en: [
        "Torticollis in babies",
        "Positional head shape asymmetry (flat spot on one side)",
        "Always turning the head to the same side",
        "Postural changes in childhood"
      ],
    },
    benefits: {
      pt: [
        "Técnicas suaves, adaptadas à idade",
        "Pais presentes e envolvidos em todas as consultas",
        "Orientações práticas para casa",
        "Articulação com o acompanhamento pediátrico",
      ],
      en: [
        "Gentle techniques, adapted to age",
        "Parents present and involved in every appointment",
        "Practical advice for home",
        "Working alongside the paediatrician"
      ],
    },
    howItWorks: {
      pt: [
        {
          step: "Primeira consulta",
          text: "Conversamos com os pais sobre a gravidez, o parto e o desenvolvimento, e observamos o bebé ou a criança com calma.",
        },
        {
          step: "Plano de tratamento",
          text: "Explicamos o que observámos e propomos as consultas necessárias, sempre em articulação com o pediatra.",
        },
        {
          step: "Acompanhamento",
          text: "Acompanhamos a evolução e damos orientações simples para os pais aplicarem em casa.",
        },
      ],
      en: [
        {
          "step": "First appointment",
          "text": "We talk with the parents about the pregnancy, the birth and development, and observe the baby or child calmly."
        },
        {
          "step": "Treatment plan",
          "text": "We explain what we observed and suggest the appointments needed, always alongside the paediatrician."
        },
        {
          "step": "Follow-up",
          "text": "We follow progress and give parents simple advice to use at home."
        }
      ],
    },
    faq: {
      pt: [
        {
          q: "A partir de que idade pode o bebé ser observado?",
          a: "Os bebés podem ser observados desde as primeiras semanas de vida. Recomendamos que o pediatra tenha conhecimento da consulta.",
        },
        {
          q: "As técnicas são seguras para bebés?",
          a: "As técnicas usadas em pediatria são muito suaves e adaptadas à idade. A segurança e o conforto da criança estão sempre em primeiro lugar.",
        },
        {
          q: "O que devemos levar para a consulta?",
          a: "O boletim de saúde, relatórios ou exames que tenham, uma fralda e algo que acalme o bebé, como a chupeta ou um brinquedo.",
        },
      ],
      en: [
        {
          "q": "From what age can a baby be seen?",
          "a": "Babies can be seen from their first weeks of life. We recommend letting the paediatrician know about the appointment."
        },
        {
          "q": "Are the techniques safe for babies?",
          "a": "The techniques used with children are very gentle and adapted to age. The child's safety and comfort always come first."
        },
        {
          "q": "What should we bring?",
          "a": "The child's health record book, any reports or test results, a nappy and something that soothes the baby, such as a dummy or a toy."
        }
      ],
    },
    professionals: ["ana-rodrigues"],
    whatsappText: {
      pt: "Olá! Gostaria de marcar uma consulta de Osteopatia Pediátrica.",
      en: "Hello! I would like to book a paediatric osteopathy appointment.",
    },
    seo: {
      pt: {
        title: "Osteopatia Pediátrica em Penafiel",
        description:
          "Osteopatia pediátrica em Penafiel: abordagem manual suave para bebés e crianças, em complemento ao pediatra. Torcicolo, assimetrias cranianas e postura.",
        shareTitle: "Osteopatia pediátrica · Fisio Brio",
        shareDescription: "Abordagem manual suave para bebés e crianças, em complemento ao pediatra. Em Penafiel.",
      },
      en: {
        title: "Paediatric Osteopathy in Penafiel",
        description:
          "Paediatric osteopathy in Penafiel: a gentle manual approach for babies and children, alongside the paediatrician. Torticollis, head shape asymmetry, posture.",
        shareTitle: "Paediatric osteopathy · Fisio Brio",
        shareDescription: "A gentle manual approach for babies and children, alongside the paediatrician. In Penafiel.",
      },
    },
    image: img("osteopatia-pediatrica", "Consulta de osteopatia pediátrica", "Paediatric osteopathy appointment"),
    visual: "pediatrica",
    visualDetail: "pediatricaDetalhe",
  },
  {
    slug: "fisioterapia-ao-domicilio",
    category: "tratamentos",
    icon: "Home",
    title: { pt: "Fisioterapia ao Domicílio", en: "Home Physiotherapy" },
    short: {
      pt: "Fisioterapia em sua casa, para quem não se pode deslocar à clínica.",
      en: "Physiotherapy in your own home, for people who cannot travel to the clinic.",
    },
    intro: {
      pt: "Quando sair de casa não é possível, ou é demasiado difícil, levamos a fisioterapia até si. É uma resposta pensada para quem está a recuperar de uma cirurgia, para pessoas mais velhas e para quem tem mobilidade reduzida.\n\nO tratamento em casa tem uma vantagem: trabalhamos no ambiente onde a pessoa vive. Podemos treinar as transferências da cama para a cadeira, o subir e descer escadas ou a marcha no corredor, e adaptar os exercícios ao espaço e ao material disponíveis.\n\nIncluímos também a família ou o cuidador, com orientações simples para o dia a dia. Diga-nos a sua localidade e confirmamos se chegamos até si.",
      en: "When leaving home is not possible, or is too difficult, we bring physiotherapy to you. It is designed for people recovering from surgery, older people and anyone with reduced mobility.\n\nTreatment at home has one advantage: we work in the place where the person lives. We can practise getting from the bed to a chair, going up and down stairs or walking along the hallway, and adapt the exercises to the space and equipment available.\n\nWe also involve the family or carer, with simple advice for everyday life. Tell us your town and we will confirm whether we can reach you.",
    },
    indications: {
      pt: [
        "Recuperação pós-operatória (por exemplo, prótese da anca ou do joelho)",
        "Pessoas mais velhas com perda de força ou de equilíbrio",
        "Mobilidade reduzida ou dificuldade em deslocar-se",
        "Recuperação após internamento hospitalar",
        "Pessoas acamadas ou com grande dependência",
      ],
      en: [
        "Recovery after surgery (for example, hip or knee replacement)",
        "Older people losing strength or balance",
        "Reduced mobility or difficulty getting around",
        "Recovery after a hospital stay",
        "People who are bedbound or highly dependent"
      ],
    },
    benefits: {
      pt: [
        "Sem deslocações nem esperas",
        "Exercícios adaptados à casa e à rotina de cada pessoa",
        "Treino de tarefas reais, no próprio espaço",
        "Orientação à família e ao cuidador",
      ],
      en: [
        "No travelling and no waiting rooms",
        "Exercises adapted to each person's home and routine",
        "Practice of real tasks in their own space",
        "Guidance for family and carers"
      ],
    },
    howItWorks: {
      pt: [
        {
          step: "Primeira consulta",
          text: "Vamos a sua casa, conversamos consigo e com a família e avaliamos a mobilidade e as necessidades do dia a dia.",
        },
        {
          step: "Plano de tratamento",
          text: "Definimos objetivos concretos, a frequência das visitas e os exercícios adaptados ao espaço disponível.",
        },
        {
          step: "Acompanhamento",
          text: "Acompanhamos a evolução, ajustamos o plano e preparamos, quando possível, a passagem para a clínica.",
        },
      ],
      en: [
        {
          "step": "First appointment",
          "text": "We visit you at home, talk with you and your family, and assess mobility and everyday needs."
        },
        {
          "step": "Treatment plan",
          "text": "We set concrete goals, the frequency of visits and exercises adapted to the space available."
        },
        {
          "step": "Follow-up",
          "text": "We follow progress, adjust the plan and, when possible, prepare the move to sessions at the clinic."
        }
      ],
    },
    faq: {
      pt: [
        {
          q: "Em que zonas fazem domicílios?",
          a: "Envie-nos uma mensagem com a sua localidade e confirmamos se chegamos até si.",
        },
        {
          q: "Preciso de ter algum material em casa?",
          a: "Não é necessário. Levamos o material essencial e adaptamos os exercícios ao que existe em casa.",
        },
        {
          q: "Um familiar pode estar presente?",
          a: "Sim, e é até recomendado. Assim pode aprender a ajudar nos exercícios e nas tarefas do dia a dia.",
        },
      ],
      en: [
        {
          "q": "Which areas do you cover for home visits?",
          "a": "Send us a message with your town and we will confirm whether we can reach you."
        },
        {
          "q": "Do I need any equipment at home?",
          "a": "No. We bring the essential equipment and adapt the exercises to what you have at home."
        },
        {
          "q": "Can a family member be present?",
          "a": "Yes, and it is even recommended. That way they can learn to help with the exercises and everyday tasks."
        }
      ],
    },
    professionals: [], // [CONFIRMAR] who does home visits
    whatsappText: {
      pt: "Olá! Gostaria de saber mais sobre fisioterapia ao domicílio.",
      en: "Hello! I would like to know more about home physiotherapy.",
    },
    seo: {
      pt: {
        title: "Fisioterapia ao Domicílio em Penafiel",
        description:
          "Fisioterapia ao domicílio a partir da Fisio Brio, em Oldrões, Penafiel: recuperação depois de uma cirurgia, seniores e mobilidade reduzida, em sua casa.",
        shareTitle: "Fisioterapia ao domicílio · Fisio Brio",
        shareDescription: "A fisioterapia vai até sua casa: recuperação após cirurgia, seniores e mobilidade reduzida.",
      },
      en: {
        title: "Home Physiotherapy in Penafiel",
        description:
          "Home physiotherapy from Fisio Brio in Oldrões, Penafiel: recovery after surgery, older people and reduced mobility, in your own home.",
        shareTitle: "Home physiotherapy · Fisio Brio",
        shareDescription: "Physiotherapy comes to you: recovery after surgery, older people and reduced mobility.",
      },
    },
    image: img("fisioterapia-ao-domicilio", "Fisioterapia ao domicílio", "Home physiotherapy"),
    visual: "mobilizacao",
    visualDetail: "sala",
    photoFree: true,
  },

  // ─────────────────────────── Movimento & Mente ───────────────────────────
  {
    slug: "pilates-clinico",
    category: "movimento-mente",
    icon: "Dumbbell",
    featured: true,
    title: { pt: "Pilates Clínico", en: "Clinical Pilates" },
    short: {
      pt: "Pilates de solo orientado por fisioterapeuta, adaptado à condição de cada pessoa.",
      en: "Mat pilates guided by a physiotherapist and adapted to each person's condition.",
    },
    intro: {
      pt: "O pilates clínico é pilates de solo orientado por um fisioterapeuta. Usa os princípios do método Pilates (controlo, respiração, estabilidade e mobilidade) e adapta cada exercício à condição de quem o faz.\n\nAntes de começar, fazemos uma avaliação para conhecer a sua história, as suas queixas e os seus objetivos. É isso que nos permite escolher os exercícios certos, as progressões e as adaptações de que precisa.\n\nÉ uma forma segura de voltar a mexer-se com regularidade, seja depois de uma lesão, durante a gravidez ou para manter o corpo ativo ao longo dos anos. O formato das aulas é combinado consigo na primeira consulta.",
      en: "Clinical pilates is mat pilates guided by a physiotherapist. It uses the principles of the Pilates method (control, breathing, stability and mobility) and adapts each exercise to the condition of the person doing it.\n\nBefore you start, we carry out an assessment to understand your history, your complaints and your goals. That is what lets us choose the right exercises, progressions and adaptations for you.\n\nIt is a safe way to get moving regularly again, whether after an injury, during pregnancy or to stay active over the years. The class format is agreed with you at the first appointment.",
    },
    indications: {
      pt: [
        "Dor lombar",
        "Melhoria da postura",
        "Gravidez e pós-parto",
        "Prevenção de lesões",
        "Equilíbrio e força em seniores",
        "Continuação do tratamento de fisioterapia",
      ],
      en: [
        "Lower back pain",
        "Improving posture",
        "Pregnancy and postnatal recovery",
        "Injury prevention",
        "Balance and strength in older people",
        "Continuing physiotherapy treatment"
      ],
    },
    benefits: {
      pt: [
        "Exercícios escolhidos a partir de uma avaliação",
        "Orientação de um fisioterapeuta em cada aula",
        "Trabalho de força, mobilidade e controlo do movimento",
        "Progressão ao seu ritmo",
      ],
      en: [
        "Exercises chosen after an assessment",
        "A physiotherapist guiding every class",
        "Work on strength, mobility and movement control",
        "Progress at your own pace"
      ],
    },
    howItWorks: {
      pt: [
        {
          step: "Primeira consulta",
          text: "Fazemos uma avaliação individual para conhecer a sua condição, as suas queixas e o que quer alcançar.",
        },
        {
          step: "Plano de tratamento",
          text: "Definimos os exercícios, as adaptações e o formato de aulas mais adequado para si.",
        },
        {
          step: "Acompanhamento",
          text: "Os exercícios progridem à medida que ganha confiança, com reavaliações periódicas.",
        },
      ],
      en: [
        {
          "step": "First appointment",
          "text": "We carry out a one-to-one assessment to understand your condition, your complaints and what you want to achieve."
        },
        {
          "step": "Treatment plan",
          "text": "We choose the exercises, adaptations and class format that suit you best."
        },
        {
          "step": "Follow-up",
          "text": "The exercises progress as your confidence grows, with periodic reassessments."
        }
      ],
    },
    faq: {
      pt: [
        {
          q: "Preciso de experiência em pilates?",
          a: "Não. Os exercícios são ensinados e adaptados desde o início, qualquer que seja a sua experiência.",
        },
        {
          q: "Posso fazer pilates clínico durante a gravidez?",
          a: "Em muitos casos, sim, com exercícios adaptados a cada fase. Recomendamos que fale com o seu médico ou enfermeiro obstetra e fazemos sempre uma avaliação antes.",
        },
        {
          q: "O que devo levar?",
          a: "Roupa confortável que permita movimento e meias. Algumas pessoas preferem trazer uma garrafa de água.",
        },
      ],
      en: [
        {
          "q": "Do I need pilates experience?",
          "a": "No. The exercises are taught and adapted from the start, whatever your experience."
        },
        {
          "q": "Can I do clinical pilates during pregnancy?",
          "a": "In many cases, yes, with exercises adapted to each stage. We recommend speaking to your doctor or midwife, and we always carry out an assessment first."
        },
        {
          "q": "What should I bring?",
          "a": "Comfortable clothes you can move in, and socks. Some people like to bring a bottle of water."
        }
      ],
    },
    professionals: [], // [CONFIRMAR] who teaches pilates
    whatsappText: {
      pt: "Olá! Gostaria de saber mais sobre as aulas de Pilates Clínico.",
      en: "Hello! I would like to know more about the Clinical Pilates classes.",
    },
    seo: {
      pt: {
        title: "Pilates clínico com fisioterapeuta em Penafiel",
        description:
          "Pilates clínico em Oldrões, Penafiel, orientado por fisioterapeuta: dor lombar, postura, gravidez e pós-parto, prevenção de lesões e equilíbrio em seniores.",
        shareTitle: "Pilates clínico · Fisio Brio",
        shareDescription: "Pilates orientado por fisioterapeuta: dor lombar, postura, gravidez, pós-parto e equilíbrio.",
      },
      en: {
        title: "Physio-led clinical pilates in Penafiel",
        description:
          "Clinical pilates in Oldrões, Penafiel, guided by a physiotherapist: lower back pain, posture, pregnancy and postnatal recovery, injury prevention and balance.",
        shareTitle: "Clinical pilates · Fisio Brio",
        shareDescription: "Pilates guided by a physiotherapist: lower back pain, posture, pregnancy, postnatal and balance.",
      },
    },
    image: img("pilates-clinico", "Aula de pilates clínico", "Clinical pilates class"),
    visual: "pilates",
    visualDetail: "pilatesDetalhe",
  },
  {
    slug: "psicologia",
    category: "movimento-mente",
    icon: "Brain",
    title: { pt: "Psicologia", en: "Psychology" },
    short: {
      pt: "Acompanhamento psicológico num espaço seguro, para falar do que pesa.",
      en: "Psychological support in a safe space to talk about what weighs on you.",
    },
    intro: {
      pt: "A psicologia oferece um espaço seguro e confidencial para falar do que pesa: a ansiedade, o stress, as mudanças de humor ou uma fase da vida mais difícil.\n\nNa Fisio Brio, a psicologia integra uma visão global da saúde: a dor persistente, uma lesão que obriga a parar ou uma recuperação prolongada afetam também o bem-estar emocional, e esse impacto merece acompanhamento.\n\nAs consultas são marcadas com tempo, num ambiente calmo, e o acompanhamento é definido em conjunto consigo.",
      en: "Psychology offers a safe, confidential space to talk about what weighs on you: anxiety, stress, changes in mood or a harder stage of life.\n\nAt Fisio Brio, psychology is part of a whole-person view of health: persistent pain, an injury that forces you to stop or a long recovery also affect emotional wellbeing, and that impact deserves support.\n\nAppointments are unhurried, in a calm setting, and the support is planned together with you.",
    },
    indications: {
      pt: [
        "Ansiedade",
        "Stress",
        "Alterações do humor",
        "Dificuldades emocionais",
        "Adaptação à dor crónica",
        "Adaptação a uma lesão ou a uma recuperação longa",
      ],
      en: [
        "Anxiety",
        "Stress",
        "Mood changes",
        "Emotional difficulties",
        "Adjusting to chronic pain",
        "Adjusting to an injury or a long recovery"
      ],
    },
    benefits: {
      pt: [
        "Espaço confidencial e sem julgamentos",
        "Acompanhamento definido em conjunto consigo",
        "Articulação com a equipa de fisioterapia, quando faz sentido e com o seu consentimento",
        "Ferramentas para lidar com o dia a dia",
      ],
      en: [
        "A confidential, non-judgemental space",
        "Support planned together with you",
        "Joint work with the physiotherapy team, where it makes sense and with your consent",
        "Tools to cope with everyday life"
      ],
    },
    howItWorks: {
      pt: [
        {
          step: "Primeira consulta",
          text: "Um primeiro encontro para perceber o que o traz, o que está a viver e o que espera do acompanhamento.",
        },
        {
          step: "Plano de acompanhamento",
          text: "Definimos juntos os objetivos e a frequência das consultas.",
        },
        {
          step: "Acompanhamento",
          text: "Consultas regulares, com espaço para rever o caminho feito e ajustar o que for preciso.",
        },
      ],
      en: [
        {
          "step": "First appointment",
          "text": "A first meeting to understand what brings you here, what you are going through and what you hope for from the support."
        },
        {
          "step": "Support plan",
          "text": "Together we agree the goals and how often to meet."
        },
        {
          "step": "Follow-up",
          "text": "Regular appointments, with room to look back on the progress made and adjust what is needed."
        }
      ],
    },
    faq: {
      pt: [
        {
          q: "O que é falado na consulta é confidencial?",
          a: "Sim. A psicóloga está obrigada a sigilo profissional. Só partilhamos informação com outros profissionais com a sua autorização.",
        },
        {
          q: "Quanto tempo dura uma consulta?",
          a: "Na primeira consulta explicamos a duração das sessões e como funciona o acompanhamento.",
        },
        {
          q: "Preciso de estar numa situação grave para procurar ajuda?",
          a: "Não. Pode procurar acompanhamento sempre que sentir que algo não está bem ou quando precisar de apoio numa fase mais difícil.",
        },
      ],
      en: [
        {
          "q": "Is what I say in the appointment confidential?",
          "a": "Yes. The psychologist is bound by professional confidentiality. We only share information with other professionals with your permission."
        },
        {
          "q": "How long is an appointment?",
          "a": "At the first appointment we explain how long sessions last and how the support works."
        },
        {
          "q": "Does it have to be serious before I seek help?",
          "a": "No. You can seek support whenever you feel something is not right, or when you need help through a harder time."
        }
      ],
    },
    professionals: ["luisa-sousa"],
    whatsappText: {
      pt: "Olá! Gostaria de marcar uma consulta de Psicologia.",
      en: "Hello! I would like to book a psychology appointment.",
    },
    seo: {
      pt: {
        title: "Consultas de psicologia em Penafiel",
        description:
          "Consultas de psicologia em Oldrões, Penafiel: ansiedade, stress, alterações do humor e adaptação à dor crónica ou a uma lesão. Espaço seguro e confidencial.",
        shareTitle: "Psicologia · Fisio Brio",
        shareDescription: "Ansiedade, stress, humor em baixo ou viver com dor crónica: um espaço seguro e confidencial.",
      },
      en: {
        title: "Psychology appointments in Penafiel",
        description:
          "Psychology appointments in Oldrões, Penafiel: anxiety, stress, mood changes and adjusting to chronic pain or an injury. A safe, confidential space.",
        shareTitle: "Psychology · Fisio Brio",
        shareDescription: "Anxiety, stress, low mood or living with chronic pain: a safe, confidential space.",
      },
    },
    image: img("psicologia", "Consultório de psicologia da Fisio Brio", "Fisio Brio psychology room"),
    visual: "psicologia",
    visualDetail: "psicologiaDetalhe",
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function servicesByCategory(category: ServiceCategory) {
  return services.filter((s) => s.category === category);
}

export const featuredServices = services.filter((s) => s.featured); // [CONFIRMAR com a cliente]

/** Each service has its own page at /{slug}; /servicos is the overview. */
export const serviceHref = (slug: string) => `/${slug}`;
