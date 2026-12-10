import type { ImageSlot, L } from "./types";
import type { VisualKey } from "./images";

/*
 * Home page copy (v3, warm and photographic). Titles are written as a light
 * first part and a strong second part ({ light, strong }).
 * Facts only: no years, patient counts, ratings or prices.
 */

type Split = L<{ light: string; strong: string }>;

export const home = {
  hero: {
    titleLines: { pt: ["Cuidamos de si", "com brio."], en: ["We care for you,", "with brio."] } satisfies L<string[]>,
    /** The word of the title set on a cyan highlight box (must appear in titleLines). */
    highlight: { pt: "brio", en: "brio" },
    standfirst: {
      pt: "Fisioterapia, RPG, osteopatia, pilates clínico e psicologia em Oldrões, Penafiel. Avaliamos cada caso com tempo e acompanhamos a recuperação na clínica ou no domicílio, dos bebés aos seniores.",
      en: "Physiotherapy, RPG, osteopathy, clinical pilates and psychology in Oldrões, Penafiel. We assess each case thoroughly and support your recovery at the clinic or at home, from babies to older adults.",
    },
    secondary: { pt: "Conhecer os serviços", en: "Explore our services" },
    /** Shown until the clinic's own hero photo exists. */
    visual: "tratamento" as VisualKey,
    image: {
      src: "/images/clinica/hero.jpg",
      alt: { pt: "Sala de tratamento da Fisio Brio em Oldrões", en: "Treatment room at Fisio Brio in Oldrões" },
      ready: false,
    } satisfies ImageSlot,
    badge: { pt: "Clínica e domicílio", en: "Clinic and home visits" },
    /**
     * Hero video (from the videographer). Put the file in /public/video/ and set
     * src, e.g. "/video/hero.mp4" (16:9 or 4:5, muted, ~10–20 s loop). Empty =
     * the treatment photograph is shown.
     */
    video: { src: "" },
    facts: {
      pt: [
        { value: "7", label: "especialidades no mesmo espaço" },
        { value: "Todas as idades", label: "dos bebés aos seniores" },
        { value: "Seg. a sáb.", label: "consultas até às 20h00 nos dias úteis" },
      ],
      en: [
        { value: "7", label: "specialities under one roof" },
        { value: "All ages", label: "from babies to older adults" },
        { value: "Mon to Sat", label: "appointments until 8pm on weekdays" },
      ],
    } satisfies L<{ value: string; label: string }[]>,
  },

  services: {
    title: { pt: { light: "Sete especialidades,", strong: "uma só equipa" }, en: { light: "Seven specialities,", strong: "one team" } } satisfies Split,
    intro: {
      pt: "Cada acompanhamento começa com uma avaliação individual. Quando um caso beneficia de mais do que uma abordagem, a equipa articula o tratamento no mesmo espaço.",
      en: "Every course of care starts with an individual assessment. When a case benefits from more than one approach, the team coordinates treatment under one roof.",
    },
    help: {
      pt: { title: "Não sabe que consulta marcar?", text: "Descreva-nos a sua situação por WhatsApp. Indicamos a especialidade mais adequada para começar.", action: "Pedir orientação por WhatsApp" },
      en: { title: "Not sure which appointment to book?", text: "Describe your situation on WhatsApp and we will recommend the most suitable speciality to start with.", action: "Ask for advice on WhatsApp" },
    },
    helpWhatsapp: { pt: "Olá! Gostaria de orientação sobre que consulta marcar. A minha situação é a seguinte:", en: "Hello! I would like advice on which appointment to book. My situation is as follows:" },
  },

  why: {
    title: { pt: { light: "A sua saúde", strong: "merece tempo" }, en: { light: "Your health", strong: "deserves time" } } satisfies Split,
    visual: "ginasio" as VisualKey,
    items: {
      pt: [
        {
          title: "Um plano feito para si",
          text: "Cada tratamento começa com uma avaliação cuidada e vai sendo ajustado à sua evolução. Explicamos sempre o que fazemos e porquê.",
        },
        {
          title: "Várias especialidades, um só lugar",
          text: "Fisioterapia, osteopatia, pilates clínico e psicologia lado a lado. Se precisar de outra abordagem, ela está na porta ao lado.",
        },
        {
          title: "Na clínica ou em sua casa",
          text: "Em Oldrões, onde é tratado pelo nome. E quando não pode vir, vamos nós a sua casa.",
        },
        {
          title: "Espaço preparado para o movimento",
          text: "Uma clínica equipada para avaliar, tratar e treinar o movimento, com espaço próprio para o exercício e o pilates.",
        },
      ],
      en: [
        {
          title: "A plan made for you",
          text: "Every treatment starts with a careful assessment and is adjusted as you progress. We always explain what we are doing and why.",
        },
        {
          title: "Several specialities, one place",
          text: "Physiotherapy, osteopathy, clinical pilates and psychology side by side. If you need a different approach, it is right next door.",
        },
        {
          title: "At the clinic or at home",
          text: "In Oldrões, where we know you by name. And when you cannot come to us, we come to your home.",
        },
        {
          title: "A space designed for movement",
          text: "A clinic equipped to assess, treat and train movement, with its own space for exercise and pilates.",
        },
      ],
    } satisfies L<{ title: string; text: string }[]>,
  },

  /**
   * Home "what you can expect" (client 2026-12-07, reference: a centred title, an
   * accordion of four points, three photos). Only true statements: the licence
   * numbers live on each team profile, nothing here is a promise of results.
   * `visuals`: two landscape photos stacked, then one tall one; none of them is
   * used elsewhere on the home page.
   */
  advantages: {
    title: { pt: { light: "O que pode esperar", strong: "da Fisio Brio" }, en: { light: "What you can expect", strong: "from Fisio Brio" } } satisfies Split,
    visuals: ["rpg", "ginasio", "equipaEntrada"] as VisualKey[],
    items: {
      pt: [
        {
          title: "Avaliação antes de tratar",
          text: "A primeira consulta começa por ouvir a sua história e avaliar o movimento. Só depois definimos o tratamento, com objetivos que revemos consigo ao longo do caminho.",
        },
        {
          title: "Um plano feito para si",
          text: "Nada de protocolos iguais para todos: o plano é ajustado à sua condição, à sua rotina e à forma como evolui de sessão para sessão. Explicamos sempre o que fazemos e porquê.",
        },
        {
          title: "Equipa com cédula profissional",
          text: "É acompanhado por fisioterapeutas habilitadas, com a cédula profissional indicada no perfil de cada uma. Sabe sempre quem o trata.",
        },
        {
          title: "Várias especialidades, um só lugar",
          text: "Fisioterapia, RPG, osteopatia, pilates clínico e psicologia na mesma clínica, em Oldrões. Quando o seu caso pede outra abordagem, ela está na porta ao lado.",
        },
      ],
      en: [
        {
          title: "Assessment before treatment",
          text: "Your first appointment starts by listening to your history and assessing how you move. Only then do we plan the treatment, with goals we review with you along the way.",
        },
        {
          title: "A plan made for you",
          text: "No one-size-fits-all protocols: the plan is adjusted to your condition, your routine and how you progress from session to session. We always explain what we are doing and why.",
        },
        {
          title: "Registered physiotherapists",
          text: "You are seen by qualified physiotherapists, each with the professional licence number shown on her profile. You always know who is treating you.",
        },
        {
          title: "Several specialities, one place",
          text: "Physiotherapy, RPG, osteopathy, clinical pilates and psychology in the same clinic in Oldrões. When your case calls for a different approach, it is right next door.",
        },
      ],
    } satisfies L<{ title: string; text: string }[]>,
  },

  homeVisit: {
    title: { pt: { light: "Fisioterapia", strong: "ao domicílio" }, en: { light: "Physiotherapy", strong: "at home" } } satisfies Split,
    text: {
      pt: "Para quem está em recuperação pós-operatória, tem mobilidade reduzida ou dificuldade em deslocar-se. O tratamento decorre em casa, adaptado ao espaço e à rotina, com orientação à família ou ao cuidador.",
      en: "For people recovering from surgery, with reduced mobility or who find it difficult to travel. Treatment takes place at home, adapted to the space and daily routine, with guidance for family members or carers.",
    },
    points: {
      pt: ["Recuperação depois de uma cirurgia", "Seniores e mobilidade reduzida", "Orientação à família e ao cuidador"],
      en: ["Recovery after surgery", "Older adults and reduced mobility", "Guidance for family and carers"],
    } satisfies L<string[]>,
    /** Shown at the foot of the "how it works" card (the steps come from the service's howItWorks). */
    area: { pt: "Diga-nos a sua localidade", en: "Tell us where you live" }, // [CONFIRMAR área] — not named until the client confirms
    whatsappText: { pt: "Olá! Gostaria de saber mais sobre fisioterapia ao domicílio.", en: "Hello! I would like to know more about home physiotherapy." },
    more: { pt: "Saber mais sobre o domicílio", en: "More about home visits" },
  },

  /**
   * Situations people come with (2026-12-04, replaces the age profiles: the
   * shoot has no photos of older adults and the age cards repeated pictures).
   * Each one has its own photograph. Client 2026-12-07: shown only on /servicos
   * (removed from home), and only 4 — one per service: "Depois de uma cirurgia"
   * was dropped (post-op already sits in the physio areas on that page).
   */
  situations: {
    title: { pt: { light: "O acompanhamento certo", strong: "para cada situação" }, en: { light: "The right care", strong: "for every situation" } } satisfies Split,
    intro: {
      pt: "Do desporto à gravidez, do trabalho ao computador à ansiedade: escolha o que mais se parece consigo e veja como podemos ajudar.",
      en: "From sport to pregnancy, desk work to anxiety: choose what sounds most like you and see how we can help.",
    },
    items: {
      pt: [
        {
          id: "desporto",
          label: "Desporto e lesões",
          text: "Entorses, tendinopatias e lesões musculares, com um regresso à atividade planeado de forma progressiva.",
          href: "/fisioterapia/desportiva",
          linkLabel: "Ver Fisioterapia Desportiva",
          visual: "pressoterapia",
        },
        {
          id: "gravidez",
          label: "Gravidez e pós-parto",
          text: "Exercício adaptado a cada fase da gravidez e à recuperação depois do parto, sempre com avaliação prévia.",
          href: "/pilates-clinico",
          linkLabel: "Ver Pilates Clínico",
          visual: "pilatesDetalhe",
        },
        {
          id: "escritorio",
          label: "Trabalho ao computador",
          text: "Tensão cervical, dor lombar e dores de cabeça associadas a longas horas de trabalho sentado.",
          href: "/osteopatia",
          linkLabel: "Ver Osteopatia",
          visual: "osteopatiaDetalhe",
        },
        {
          id: "ansiedade",
          label: "Ansiedade e stress",
          text: "Acompanhamento psicológico confidencial para a ansiedade, o stress e o impacto emocional da dor ou de uma lesão.",
          href: "/psicologia",
          linkLabel: "Ver Psicologia",
          visual: "psicologiaDetalhe",
        },
      ],
      en: [
        {
          id: "desporto",
          label: "Sport and injuries",
          text: "Sprains, tendinopathies and muscle injuries, with a gradual, planned return to activity.",
          href: "/fisioterapia/desportiva",
          linkLabel: "See Sports Physiotherapy",
          visual: "pressoterapia",
        },
        {
          id: "gravidez",
          label: "Pregnancy and postnatal",
          text: "Exercise adapted to each stage of pregnancy and to recovery after birth, always after an assessment.",
          href: "/pilates-clinico",
          linkLabel: "See Clinical Pilates",
          visual: "pilatesDetalhe",
        },
        {
          id: "escritorio",
          label: "Desk work",
          text: "Neck tension, lower back pain and headaches linked to long hours of sitting at a desk.",
          href: "/osteopatia",
          linkLabel: "See Osteopathy",
          visual: "osteopatiaDetalhe",
        },
        {
          id: "ansiedade",
          label: "Anxiety and stress",
          text: "Confidential psychological support for anxiety, stress and the emotional impact of pain or injury.",
          href: "/psicologia",
          linkLabel: "See Psychology",
          visual: "psicologiaDetalhe",
        },
      ],
    } satisfies L<{ id: string; label: string; text: string; href: string; linkLabel: string; visual: VisualKey }[]>,
  },

  team: {
    title: { pt: { light: "Uma equipa", strong: "multidisciplinar" }, en: { light: "A multidisciplinary", strong: "team" } } satisfies Split,
    lead: {
      pt: "Fisioterapeutas, osteopatas e psicóloga a trabalhar em conjunto em Oldrões. A clínica foi fundada por Joana Mota, fisioterapeuta e osteopata.",
      en: "Physiotherapists, osteopaths and a psychologist working together in Oldrões. The clinic was founded by Joana Mota, physiotherapist and osteopath.",
    },
    photoSoon: { pt: "Fotografia em breve", en: "Photo coming soon" },
  },

  reviews: {
    title: { pt: { light: "5 estrelas", strong: "no Google" }, en: { light: "5 stars", strong: "on Google" } } satisfies Split,
    /* Client 2026-12-05: stars only — no written reviews exist, so nothing to
       "read" and no review count; just the Google mark and a small link. */
    text: {
      pt: "A classificação que os pacientes deram à Fisio Brio.",
      en: "The rating patients have given Fisio Brio.",
    },
    ratingLabel: { pt: "Classificação da clínica", en: "Clinic rating" },
    ask: {
      pt: "Se já foi nosso paciente, a sua avaliação ajuda outras pessoas a decidir.",
      en: "If you have been a patient of ours, your review helps others decide.",
    },
    /**
     * Trust audit 2026-12-07 (client: "melhora esta secção"): beside the rating,
     * credentials anyone can check. The numbers are filled in from team.ts
     * (cédulas) and contact.ts (ERS registration): never typed here.
     */
    credentials: {
      pt: {
        cedulas: { title: "Fisioterapeutas com cédula profissional", detail: "Cédulas n.º {numbers}" },
        ers: { title: "Clínica registada na ERS", detail: "Entidade Reguladora da Saúde, registo n.º {number}" },
      },
      en: {
        cedulas: { title: "Physiotherapists with a professional licence", detail: "Licence no. {numbers}" },
        ers: { title: "Registered with the ERS", detail: "Portuguese Health Regulation Authority, registration no. {number}" },
      },
    },
  },

  faq: {
    title: { pt: { light: "Perguntas", strong: "frequentes" }, en: { light: "Frequently asked", strong: "questions" } } satisfies Split,
    intro: { pt: "As dúvidas mais comuns antes de marcar.", en: "The most common questions before booking." },
    help: {
      pt: { title: "Não encontrou a sua pergunta?", text: "Fale connosco por WhatsApp ou telefone, ou marque já online. Respondemos dentro do horário da clínica." },
      en: { title: "Didn't find your question?", text: "Talk to us on WhatsApp or by phone, or book online now. We reply during clinic opening hours." },
    },
  },

  contact: {
    title: { pt: "Marque a sua consulta", en: "Book your appointment" },
    sentence: {
      pt: "Marque online, aqui no site, ou por WhatsApp e telefone. Se não souber qual a especialidade indicada, descreva-nos a situação e orientamos.",
      en: "Book online, right here on the site, or on WhatsApp and by phone. If you are unsure which speciality is right for you, describe your situation and we will advise.",
    },
    closeTitle: { pt: { light: "Contactos", strong: "e localização" }, en: { light: "Contact", strong: "and location" } } satisfies Split,
    /** The closing booking card's panel (CtaBand, client 2026-12-07): one row per way to book. */
    channels: {
      pt: {
        heading: "Como prefere marcar?",
        online: { title: "Marcar online", text: "Escolha o dia e a hora" },
        whatsapp: { title: "WhatsApp", text: "Respondemos dentro do horário da clínica" },
        phone: { title: "Telefone" },
        email: { title: "Email" },
      },
      en: {
        heading: "How would you like to book?",
        online: { title: "Book online", text: "Choose the day and time" },
        whatsapp: { title: "WhatsApp", text: "We reply during clinic opening hours" },
        phone: { title: "Phone" },
        email: { title: "Email" },
      },
    },
    cards: {
      pt: {
        whatsapp: { title: "WhatsApp", text: "Envie-nos uma mensagem. Respondemos dentro do horário da clínica.", action: "Enviar mensagem" },
        phone: { title: "Telefone", text: "Ligue durante o horário da clínica para tirar dúvidas e marcar.", action: "Ligar" },
        visit: { title: "Visite-nos", text: "Em Oldrões, Penafiel.", action: "Como chegar" },
      },
      en: {
        whatsapp: { title: "WhatsApp", text: "Send us a message. We reply during clinic opening hours.", action: "Send a message" },
        phone: { title: "Phone", text: "Call during clinic opening hours to ask questions and book.", action: "Call" },
        visit: { title: "Visit us", text: "In Oldrões, Penafiel.", action: "Get directions" },
      },
    },
  },
};
