import type { L } from "./types";

/*
 * Pictures. `photos` holds the clinic’s own shoot (December 2026, originals in
 * ../FISIO_BRIO_JPG_; web versions in /public/images re-exported from them on
 * 2026-12-07 at 2560px on the long edge — the home hero at 3840px wide, its
 * mobile crop at 2048px — as JPEG q92 4:4:4, so next/image never upscales on
 * retina screens or compresses an already compressed file) plus one
 * open-licence photo (`tratamento`) that is no longer shown.
 * `places` are open-licence photos of Penafiel, also no longer shown.
 * The image credits page was removed (client 2026-12-07) because every photo
 * on the site is the clinic's own. `tratamento` and three of the `places` are
 * CC BY: showing any of them again needs a visible credit (author, licence,
 * link) next to it.
 */

export interface Picture {
  src: string;
  width: number;
  height: number;
  alt: L<string>;
  credit: string;
  licence: string;
  source: string;
}

/** The clinic’s own photo shoot (December 2026). */
const OWN = "Fisio Brio";

const commons = (title: string, author: string) => `"${title}", ${author}, via Wikimedia Commons`;

export const photos = {
  tratamento: {
    src: "/images/fotos/tratamento.jpg",
    width: 1800,
    height: 1198,
    alt: { pt: "Fisioterapeuta trata as costas e o ombro de uma jovem deitada na marquesa", en: "A physiotherapist treats the back and shoulder of a young woman lying on a treatment table" },
    credit: commons("Child receiving physical therapy treatment for back pain in a comfortable clinic setting", "Shixart1985"),
    licence: "CC BY 2.0",
    source: "https://commons.wikimedia.org/w/index.php?curid=186239745",
  },
  /** Physiotherapy card and page header (client 2026-12-05: no foot photo — was Fisioterapia_01/02; now Osteopatia_01, 2560px). */
  fisioterapia: {
    src: "/images/servicos/fisioterapia.jpg",
    width: 2560,
    height: 1707,
    alt: { pt: "Fisioterapeuta da Fisio Brio a fazer uma ecografia à coxa de uma paciente", en: "A Fisio Brio physiotherapist carrying out an ultrasound scan of a patient’s thigh" },
    credit: OWN,
    licence: "",
    source: "",
  },
  /** Client 2026-12-10: the hands-at-the-head photo moved to Osteopatia (`osteopatiaMaos`); physiotherapy detail is now the ultrasound scanner (Osteopatia_02). */
  fisioterapiaDetalhe: {
    src: "/images/detalhe/fisioterapia-ecografo.jpg",
    width: 1707,
    height: 2560,
    alt: { pt: "Fisioterapeuta da Fisio Brio junto ao ecógrafo, com a sonda na mão", en: "A Fisio Brio physiotherapist beside the ultrasound scanner, probe in hand" },
    credit: OWN,
    licence: "",
    source: "",
  },
  rpg: {
    src: "/images/servicos/rpg.jpg",
    width: 2560,
    height: 1707,
    alt: { pt: "Fisioterapeuta a trabalhar a cervical de um paciente deitado na marquesa", en: "A physiotherapist working on the neck of a patient lying on the table" },
    credit: OWN,
    licence: "",
    source: "",
  },
  rpgDetalhe: {
    src: "/images/detalhe/rpg.jpg",
    width: 2560,
    height: 1707,
    alt: { pt: "Avaliação postural: mãos da fisioterapeuta na coluna lombar de um paciente de pé", en: "Postural assessment: the physiotherapist’s hands on a standing patient’s lower back" },
    credit: OWN,
    licence: "",
    source: "",
  },
  osteopatiaDetalhe: {
    src: "/images/detalhe/osteopatia.jpg",
    width: 1707,
    height: 2560,
    alt: { pt: "Técnica manual na cervical e no ombro de um paciente deitado", en: "A manual technique on the neck and shoulder of a patient lying down" },
    credit: OWN,
    licence: "",
    source: "",
  },
  /** Osteopathy header (client 2026-12-09: the old one, RPG_06, was wrong). RPG_05 cropped 3:2 around the hands at the nape. */
  osteopatiaNuca: {
    src: "/images/servicos/osteopatia-nuca.jpg",
    width: 2560,
    height: 1707,
    alt: { pt: "Osteopata com as mãos na nuca e no tórax de um paciente deitado", en: "An osteopath with her hands at the nape and chest of a patient lying down" },
    credit: OWN,
    licence: "",
    source: "",
  },
  /** Osteopathy header (client 2026-12-10, "era esta que falava"): RPG_04, the osteopath's hands under a patient's head. Replaces `osteopatiaNuca`. */
  osteopatiaMaos: {
    src: "/images/servicos/osteopatia-maos.jpg",
    width: 2560,
    height: 1707,
    alt: { pt: "Osteopata com as mãos sob a cabeça e a cervical de um paciente deitado", en: "An osteopath with her hands under the head and neck of a patient lying down" },
    credit: OWN,
    licence: "",
    source: "",
  },
  /** Pressotherapy boots and trousers on a patient (Osteopatia_03), for the equipment card. */
  pressoterapiaBotas: {
    src: "/images/detalhe/pressoterapia-botas.jpg",
    width: 1707,
    height: 2560,
    alt: { pt: "Botas e calças de pressoterapia colocadas numa paciente deitada", en: "Pressotherapy boots and trousers fitted on a patient lying down" },
    credit: OWN,
    licence: "",
    source: "",
  },
  osteopatiaManual: {
    src: "/images/detalhe/osteopatia-2.jpg",
    width: 2560,
    height: 1707,
    alt: { pt: "Técnica manual no tórax e na cervical de um paciente deitado", en: "A manual technique on the chest and neck of a patient lying down" },
    credit: OWN,
    licence: "",
    source: "",
  },
  pediatrica: {
    src: "/images/servicos/osteopatia-pediatrica.jpg",
    width: 2560,
    height: 1707,
    alt: { pt: "Bebé deitado na marquesa a olhar para a câmara durante uma técnica suave", en: "A baby lying on the table looking at the camera during a gentle technique" },
    credit: OWN,
    licence: "",
    source: "",
  },
  /** Client 2026-12-10: no faces of the freelance colleagues where it can be avoided — Pediátrica_03, hands only (was _01, her face). */
  pediatricaDetalhe: {
    src: "/images/detalhe/osteopatia-pediatrica-maos.jpg",
    width: 1707,
    height: 2560,
    alt: { pt: "Mãos da osteopata numa técnica suave na perna de um bebé", en: "The osteopath’s hands using a gentle technique on a baby’s leg" },
    credit: OWN,
    licence: "",
    source: "",
  },
  /** Hands mobilising an ankle joint. Header of /fisioterapia/musculo-esqueletica (client 2026-12-11) and Osteopatia detail; never on the main Fisioterapia page (no foot there). */
  mobilizacao: {
    src: "/images/servicos/mobilizacao.jpg",
    width: 2560,
    height: 1707,
    alt: { pt: "Mãos da fisioterapeuta a mobilizar o pé de uma paciente", en: "The physiotherapist’s hands mobilising a patient’s foot" },
    credit: OWN,
    licence: "",
    source: "",
  },
  pilates: {
    src: "/images/servicos/pilates-clinico.jpg",
    width: 2560,
    height: 1707,
    alt: { pt: "Fisioterapeuta a orientar um exercício de mobilidade na sala de exercício", en: "A physiotherapist guiding a mobility exercise in the exercise room" },
    credit: OWN,
    licence: "",
    source: "",
  },
  pilatesDetalhe: {
    src: "/images/detalhe/pilates.jpg",
    width: 1707,
    height: 2560,
    alt: { pt: "Exercício com bola orientado pela fisioterapeuta", en: "An exercise-ball workout guided by the physiotherapist" },
    credit: OWN,
    licence: "",
    source: "",
  },
  /** Client 2026-12-10: the psychologist (freelance) without her face — Psicologia_04 (was _02). */
  psicologia: {
    src: "/images/servicos/psicologia-consulta.jpg",
    width: 2560,
    height: 1707,
    alt: { pt: "Mãos da psicóloga e da paciente sobre a mesa do consultório, com papel e lápis", en: "The psychologist’s and patient’s hands on the consulting-room table, with paper and pencil" },
    credit: OWN,
    licence: "",
    source: "",
  },
  psicologiaDetalhe: {
    src: "/images/detalhe/psicologia.jpg",
    width: 1707,
    height: 2560,
    alt: { pt: "Mãos da psicóloga e da paciente sobre a mesa, com um caderno", en: "The psychologist’s and patient’s hands on the table, with a notebook" },
    credit: OWN,
    licence: "",
    source: "",
  },
  pressoterapia: {
    src: "/images/detalhe/pressoterapia.jpg",
    width: 2560,
    height: 1707,
    alt: { pt: "Paciente deitada com botas de pressoterapia", en: "A patient lying down wearing pressotherapy boots" },
    credit: OWN,
    licence: "",
    source: "",
  },
  equipa: {
    src: "/images/clinica/equipa-v2.jpg",
    width: 2560,
    height: 1707,
    alt: { pt: "Joana Mota e Daniela Moreira, fisioterapeutas da Fisio Brio", en: "Joana Mota and Daniela Moreira, physiotherapists at Fisio Brio" },
    credit: OWN,
    licence: "",
    source: "",
  },
  equipaEntrada: {
    src: "/images/clinica/equipa-entrada-v2.jpg",
    width: 1707,
    height: 2560,
    alt: { pt: "Joana Mota e Daniela Moreira à entrada da clínica", en: "Joana Mota and Daniela Moreira at the clinic entrance" },
    credit: OWN,
    licence: "",
    source: "",
  },
  fachada: {
    src: "/images/clinica/fachada.jpg",
    width: 2560,
    height: 1707,
    alt: { pt: "Fachada da Fisio Brio em Oldrões, Penafiel", en: "The Fisio Brio building in Oldrões, Penafiel" },
    credit: OWN,
    licence: "",
    source: "",
  },
  fachadaFrente: {
    src: "/images/clinica/fachada-frente.jpg",
    width: 2560,
    height: 1707,
    alt: { pt: "Entrada da Fisio Brio, com o logótipo na montra", en: "The Fisio Brio entrance, with the logo on the window" },
    credit: OWN,
    licence: "",
    source: "",
  },
  ginasio: {
    src: "/images/clinica/ginasio.jpg",
    width: 2560,
    height: 1707,
    alt: { pt: "Sala de exercício com espaldar, bolas e elásticos", en: "The exercise room with wall bars, balls and bands" },
    credit: OWN,
    licence: "",
    source: "",
  },
  espaco: {
    src: "/images/clinica/espaco.jpg",
    width: 2560,
    height: 1707,
    alt: { pt: "Sala de espera e sala de exercício da clínica", en: "The clinic’s waiting area and exercise room" },
    credit: OWN,
    licence: "",
    source: "",
  },
  sala: {
    src: "/images/clinica/sala.jpg",
    width: 2560,
    height: 1707,
    alt: { pt: "Sala de tratamento com marquesa elétrica", en: "A treatment room with an electric table" },
    credit: OWN,
    licence: "",
    source: "",
  },
  salaEquipamento: {
    src: "/images/clinica/sala-equipamento.jpg",
    width: 2560,
    height: 1707,
    alt: { pt: "Sala de tratamento com equipamentos de eletroterapia", en: "A treatment room with electrotherapy equipment" },
    credit: OWN,
    licence: "",
    source: "",
  },
  espaldar: {
    src: "/images/clinica/espaldar.jpg",
    width: 2560,
    height: 1707,
    alt: { pt: "Espaldar com elásticos e caneleiras na sala de exercício", en: "Wall bars with bands and ankle weights in the exercise room" },
    credit: OWN,
    licence: "",
    source: "",
  },
  toalhas: {
    src: "/images/clinica/toalhas.jpg",
    width: 2560,
    height: 1707,
    alt: { pt: "Toalhas enroladas sobre a marquesa, prontas para a consulta", en: "Rolled towels on the table, ready for the appointment" },
    credit: OWN,
    licence: "",
    source: "",
  },
  ecografo: {
    src: "/images/clinica/ecografo.jpg",
    width: 1707,
    height: 2560,
    alt: { pt: "Ecógrafo da clínica", en: "The clinic’s ultrasound scanner" },
    credit: OWN,
    licence: "",
    source: "",
  },
  eletroterapia: {
    src: "/images/clinica/eletroterapia.jpg",
    width: 2560,
    height: 1707,
    alt: { pt: "Aparelho de eletroestimulação sobre a bancada", en: "An electrostimulation device on the counter" },
    credit: OWN,
    licence: "",
    source: "",
  },
  rececao: {
    src: "/images/clinica/rececao.jpg",
    width: 1707,
    height: 2560,
    alt: { pt: "Balcão da receção", en: "The reception desk" },
    credit: OWN,
    licence: "",
    source: "",
  },
  bolas: {
    src: "/images/clinica/bolas.jpg",
    width: 1707,
    height: 2560,
    alt: { pt: "Bolas de exercício na sala de exercício, com o logótipo na montra", en: "Exercise balls in the exercise room, with the logo on the window" },
    credit: OWN,
    licence: "",
    source: "",
  },
  salaTratamento: {
    src: "/images/clinica/sala-tratamento.jpg",
    width: 2560,
    height: 1707,
    alt: { pt: "Sala de tratamento com marquesa e secretária", en: "A treatment room with a treatment table and a desk" },
    credit: OWN,
    licence: "",
    source: "",
  },
  anatomia: {
    src: "/images/clinica/anatomia.jpg",
    width: 2560,
    height: 1707,
    alt: { pt: "Modelo anatómico de um crânio sobre a bancada da sala de tratamento", en: "An anatomical skull model on the treatment-room counter" },
    credit: OWN,
    licence: "",
    source: "",
  },
  /* Added 2026-12-05: equipment close-ups and rooms not used before. */
  salaExercicio: {
    src: "/images/clinica/sala-exercicio.jpg",
    width: 2560,
    height: 1707,
    alt: { pt: "Sala de exercício ampla, com espaldar, bolas e o logótipo na montra", en: "The spacious exercise room, with wall bars, balls and the logo on the window" },
    credit: OWN,
    licence: "",
    source: "",
  },
  salaClara: {
    src: "/images/clinica/sala-clara.jpg",
    width: 2560,
    height: 1707,
    alt: { pt: "Sala de tratamento luminosa, com marquesa e secretária", en: "A bright treatment room with a treatment table and a desk" },
    credit: OWN,
    licence: "",
    source: "",
  },
  salaBancada: {
    src: "/images/clinica/sala-bancada.jpg",
    width: 2560,
    height: 1707,
    alt: { pt: "Sala de tratamento com bancada e toalhas arrumadas", en: "A treatment room with a counter and neatly stored towels" },
    credit: OWN,
    licence: "",
    source: "",
  },
  fachadaLado: {
    src: "/images/clinica/fachada-lado.jpg",
    width: 1707,
    height: 2560,
    alt: { pt: "Edifício da Fisio Brio visto de lado, com o logótipo na montra", en: "The Fisio Brio building from the side, with the logo on the window" },
    credit: OWN,
    licence: "",
    source: "",
  },
  salaTerapias: {
    src: "/images/clinica/sala-terapias.jpg",
    width: 1707,
    height: 2560,
    alt: { pt: "Sala de terapias com equipamentos BTL e marquesa", en: "The therapy room with BTL equipment and a treatment table" },
    credit: OWN,
    licence: "",
    source: "",
  },
  theta: {
    src: "/images/clinica/theta.jpg",
    width: 1707,
    height: 2560,
    alt: { pt: "Eletroestimulador Chattanooga Theta com os cabos dos quatro canais", en: "The Chattanooga Theta electrical stimulator with its four channel leads" },
    credit: OWN,
    licence: "",
    source: "",
  },
  lymphastim: {
    src: "/images/clinica/lymphastim.jpg",
    width: 1707,
    height: 2560,
    alt: { pt: "Aparelho de pressoterapia BTL Lymphastim", en: "The BTL Lymphastim pressotherapy unit" },
    credit: OWN,
    licence: "",
    source: "",
  },
  elasticos: {
    src: "/images/clinica/elasticos.jpg",
    width: 1707,
    height: 2560,
    alt: { pt: "Espaldar com elásticos, caneleiras, rolos e bolas na sala de exercício", en: "Wall bars with bands, ankle weights, foam rollers and balls in the exercise room" },
    credit: OWN,
    licence: "",
    source: "",
  },
  /* Neurological physiotherapy (client 2026-12-10: generic photos, no faces).
   * Pexels licence: free use, no attribution required. */
  neurologicaBanda: {
    src: "/images/servicos/neurologica-banda.jpg",
    width: 2560,
    height: 1707,
    alt: { pt: "Fisioterapeuta apoia o braço de uma pessoa num exercício com banda elástica", en: "A physiotherapist supports a person’s arm during a resistance-band exercise" },
    credit: "Pexels",
    licence: "Pexels License",
    source: "https://www.pexels.com/photo/4506166/",
  },
  neurologicaMaos: {
    src: "/images/detalhe/neurologica-maos.jpg",
    width: 1700,
    height: 3019,
    alt: { pt: "Mãos a trabalhar plasticina num exercício de motricidade fina", en: "Hands working therapy putty in a fine-motor exercise" },
    credit: "Pexels",
    licence: "Pexels License",
    source: "https://www.pexels.com/photo/30483024/",
  },
  equipaRetrato: {
    src: "/images/clinica/equipa-retrato-v2.jpg",
    width: 1707,
    height: 2560,
    alt: { pt: "Joana Mota e Daniela Moreira, lado a lado e sorridentes", en: "Joana Mota and Daniela Moreira side by side, smiling" },
    credit: OWN,
    licence: "",
    source: "",
  },
  /** Home hero (client's choice, 2026-12-05): Servicos_Pilates_02 at full width (lg+).
   *  3840px wide because the frame is 100vw: a 1920px screen at 2x asks for 3840w. */
  heroPilates: {
    src: "/images/servicos/hero-pilates-v2.jpg",
    width: 3840,
    height: 2560,
    alt: { pt: "Fisioterapeuta da Fisio Brio ajoelhada a corrigir o agachamento de uma paciente na sala de exercício", en: "A Fisio Brio physiotherapist kneeling to correct a patient’s squat in the exercise room" },
    credit: OWN,
    licence: "",
    source: "",
  },
  /** The same photo below lg, cropped around the physiotherapist so her face sits
   *  between the header and the headline. */
  heroPilatesMobile: {
    src: "/images/servicos/hero-pilates-mobile-v2.jpg",
    width: 2048,
    height: 2860,
    alt: { pt: "Fisioterapeuta da Fisio Brio ajoelhada a corrigir o agachamento de uma paciente na sala de exercício", en: "A Fisio Brio physiotherapist kneeling to correct a patient’s squat in the exercise room" },
    credit: OWN,
    licence: "",
    source: "",
  },
} satisfies Record<string, Picture>;

export const places = {
  oldroes: {
    src: "/images/lugar/oldroes.jpg",
    width: 1102,
    height: 588,
    alt: { pt: "Igreja Paroquial de Oldrões, Penafiel", en: "Oldrões parish church, Penafiel" },
    credit: '"Igreja Paroquial De Oldrões", Homemfilosifico, via Wikimedia Commons',
    licence: "CC0",
    source: "https://commons.wikimedia.org/w/index.php?curid=168825313",
  },
  rua: {
    src: "/images/lugar/penafiel-rua.jpg",
    width: 1800,
    height: 2400,
    alt: { pt: "Rua estreita em pedra no centro histórico de Penafiel", en: "A narrow stone street in Penafiel's historic centre" },
    credit: '"Penafiel - Portugal (51822578445)", Paulo Gomes, via Wikimedia Commons',
    licence: "CC BY 2.0",
    source: "https://commons.wikimedia.org/w/index.php?curid=115011388",
  },
  sameiro: {
    src: "/images/lugar/sameiro.jpg",
    width: 1800,
    height: 1200,
    alt: { pt: "Jardim e Santuário do Sameiro, em Penafiel", en: "Sameiro garden and sanctuary in Penafiel" },
    credit: '"Penafiel Sameiro", Rsf228, via Wikimedia Commons',
    licence: "CC BY 4.0",
    source: "https://commons.wikimedia.org/w/index.php?curid=40291053",
  },
  avelada: {
    src: "/images/lugar/avelada.jpg",
    width: 1800,
    height: 1202,
    alt: { pt: "Quinta da Avelada, no concelho de Penafiel", en: "Quinta da Avelada, in the municipality of Penafiel" },
    credit: '"Quinta da Avelada, Penafiel", Gilles Messian, via Wikimedia Commons',
    licence: "CC BY 2.0",
    source: "https://commons.wikimedia.org/w/index.php?curid=44360654",
  },
} satisfies Record<string, Picture>;

export type PhotoKey = keyof typeof photos;
export type PlaceKey = keyof typeof places;
export type VisualKey = PhotoKey | PlaceKey;

/** Look up any picture (photo or place) by key. */
export function visual(key: VisualKey): Picture {
  return key in photos ? photos[key as PhotoKey] : places[key as PlaceKey];
}
