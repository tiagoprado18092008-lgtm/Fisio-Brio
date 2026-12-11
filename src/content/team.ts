import type { ImageSlot, L } from "./types";

export interface TeamMember {
  slug: string;
  name: string;
  role: L<string>;
  /** Written by each physiotherapist (client 2026-12-10). Paragraphs separated by a blank line ("\n\n"). */
  bio: L<string>;
  /** Professional licence number (cédula). Optional, filled later. */
  cedula: string;
  founder?: boolean;
  photo: ImageSlot;
}

const photo = (slug: string, name: string, ready = false): ImageSlot => ({
  src: `/images/equipa/${slug}-v3.jpg`,
  alt: { pt: `Fotografia de ${name}`, en: `Photo of ${name}` },
  ready,
});

/**
 * Only the clinic’s own staff are shown. Freelance professionals (paediatric
 * osteopathy, psychology, and others) asked not to be listed by name or photo.
 */
export const team: TeamMember[] = [
  {
    slug: "joana-mota",
    name: "Joana Mota",
    role: { pt: "Fundadora · Fisioterapeuta e Osteopata", en: "Founder · Physiotherapist and Osteopath" },
    // Joana's own text (client 2026-12-10), first person.
    bio: {
      pt: "Sou fisioterapeuta, licenciada em 2019, e fundadora da FisioBrio, um projeto que nasceu em 2022 e que representa muito mais do que uma clínica: é a concretização da vontade de criar um espaço onde cada pessoa se sinta ouvida, compreendida e acompanhada de forma próxima e personalizada.\n\nAcredito que cada pessoa tem uma história, necessidades e objetivos diferentes. Por isso, procuro olhar para cada paciente de forma individualizada, compreender a origem das suas dificuldades e encontrar a abordagem terapêutica mais adequada para a ajudar a recuperar, melhorar e viver com mais qualidade. Para mim, cada processo é único e merece uma atenção particular, assente numa relação de confiança, proximidade e dedicação.\n\nAo longo do meu percurso profissional, tenho procurado aprofundar conhecimentos e desenvolver competências em diferentes áreas terapêuticas, realizando formação em Reeducação Postural Global (RPG), Pilates Clínico e, posteriormente, Osteopatia, pela Escola de Osteopatia de Madrid. Acredito que a formação contínua e a atualização de conhecimentos são fundamentais para evoluir enquanto profissional e proporcionar um acompanhamento cada vez mais completo e ajustado às necessidades de cada pessoa.\n\nNa FisioBrio, procuro colocar o conhecimento, a dedicação e a proximidade ao serviço de cada paciente, valorizando não só o tratamento da dor e da disfunção, mas também a prevenção, o equilíbrio e o bem-estar a longo prazo. O meu objetivo é olhar para além dos sintomas, compreender cada pessoa como um todo e contribuir para uma melhoria real e duradoura da sua qualidade de vida.\n\nContinuo a aprender e a evoluir todos os dias, porque acredito que cuidar dos outros exige dedicação, conhecimento e, acima de tudo, paixão pelo que fazemos.",
      en: "I am a physiotherapist, graduating in 2019, and the founder of FisioBrio, a project born in 2022 that means much more than a clinic: it is the realisation of a wish to create a place where every person feels heard, understood and supported in a close, personal way.\n\nI believe every person has a different story, different needs and different goals. That is why I look at each patient individually, try to understand where their difficulties come from and find the most suitable therapeutic approach to help them recover, improve and live better. For me, every process is unique and deserves particular attention, built on trust, closeness and dedication.\n\nThroughout my career I have sought to deepen my knowledge and build skills in different therapeutic areas, training in Global Postural Reeducation (RPG), Clinical Pilates and, later, Osteopathy at the Madrid School of Osteopathy. I believe continuous training and keeping up to date are essential to grow as a professional and to offer care that is ever more complete and suited to each person's needs.\n\nAt FisioBrio, I put knowledge, dedication and closeness at the service of each patient, valuing not only the treatment of pain and dysfunction but also prevention, balance and long-term wellbeing. My aim is to look beyond the symptoms, understand each person as a whole and contribute to a real and lasting improvement in their quality of life.\n\nI keep learning and growing every day, because I believe caring for others takes dedication, knowledge and, above all, passion for what we do.",
    },
    cedula: "3721",
    founder: true,
    photo: photo("joana-mota", "Joana Mota", true),
  },
  {
    slug: "daniela-moreira",
    name: "Daniela Moreira",
    role: { pt: "Fisioterapeuta", en: "Physiotherapist" },
    // Daniela's own text (client 2026-12-10), first person.
    bio: {
      pt: "Licenciada em 2024 pela Escola Superior de Saúde de Santa Maria. Exerço funções desde 2024, um percurso ainda recente, mas feito com a convicção de que a aprendizagem deve ser contínua e diferenciada. Acredito que a fisioterapia vai muito além de aliviar uma dor; é um caminho para devolver às pessoas o movimento, a confiança e a qualidade de vida.\n\nA fisioterapia nasceu de um gosto genuíno por ajudar o próximo e da vontade de fazer a diferença na vida de quem precisa. Há uma satisfação difícil de descrever em ver alguém voltar a caminhar sem dor, regressar ao desporto ou simplesmente fazer sem medo aquilo que parecia impossível. É esse o motivo que faz desta profissão uma vocação.\n\nFormação em Fisioterapia no Desporto, com especialização em futebol, e em Trigger Points: terapia manual, punção seca e eletropunção. Neste momento, a frequentar uma especialização em osteopatia pela Escuela de Osteopatía de Madrid.",
      en: "I graduated in 2024 from the Escola Superior de Saúde de Santa Maria and have been practising since then: a short career so far, but one shaped by the belief that learning should be continuous and specialised. I believe physiotherapy goes far beyond easing pain; it is a way of giving people back their movement, their confidence and their quality of life.\n\nPhysiotherapy grew out of a genuine wish to help others and to make a difference in the lives of those who need it. There is a satisfaction that is hard to describe in seeing someone walk again without pain, return to sport or simply do, without fear, what once seemed impossible. That is what makes this profession a vocation.\n\nTraining in Sports Physiotherapy, specialising in football, and in Trigger Points: manual therapy, dry needling and electro-acupuncture. Currently completing a specialisation in osteopathy at the Escuela de Osteopatía de Madrid.",
    },
    cedula: "13414",
    photo: photo("daniela-moreira", "Daniela Moreira", true),
  },
];

export function getMember(slug: string) {
  return team.find((m) => m.slug === slug);
}

/** Initials for the photo placeholder ("Joana Mota" → "JM"). */
export function initials(name: string) {
  const parts = name.split(" ").filter(Boolean);
  return ((parts[0]?.[0] ?? "") + (parts[parts.length - 1]?.[0] ?? "")).toUpperCase();
}
