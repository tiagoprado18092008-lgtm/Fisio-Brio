import type { L } from "./types";
import type { PhotoKey } from "./images";

/*
 * The clinic's equipment (client 2026-12-05: "dá ênfase às máquinas que tem"),
 * shown on the service pages that use them (Fisioterapia) and on
 * /fisioterapia/equipamentos — not on the home page (client, same day).
 * Models are written exactly as they read on each device in the December 2026
 * shoot; a device whose model is not legible gets no name. No claims of results.
 * [CONFIRMAR] the two tall BTL machines in the therapy room (sala-terapias.jpg):
 * their model and what they are used for, so they can get a card of their own.
 */

type Split = L<{ light: string; strong: string }>;

export interface Equipment {
  id: string;
  /** Brand and model as printed on the device; empty when there is none to show. */
  model: string;
  name: L<string>;
  text: L<string>;
  photo: PhotoKey;
  /** object-position that keeps the device in the card's 4:3 crop. */
  position: string;
}

export const equipment = {
  title: {
    pt: { light: "As mãos primeiro,", strong: "a tecnologia a seguir" },
    en: { light: "Hands first,", strong: "technology alongside" },
  } satisfies Split,
  intro: {
    pt: "Ecografia, eletroestimulação e pressoterapia numa clínica equipada para complementar a terapia manual e o exercício. Usamos cada equipamento quando acrescenta algo ao seu caso.",
    en: "Ultrasound imaging, electrical stimulation and pressotherapy, in a clinic equipped to complement manual therapy and exercise. We use each piece of equipment when it adds something to your case.",
  } satisfies L<string>,
  /** Title of the same grid on the Equipamentos page. */
  pageTitle: {
    pt: { light: "Os equipamentos", strong: "da clínica" },
    en: { light: "The clinic’s", strong: "equipment" },
  } satisfies Split,
  items: [
    {
      id: "ecografia",
      model: "LOGIQ V2",
      name: { pt: "Ecografia", en: "Ultrasound imaging" },
      text: {
        pt: "Para ver músculos, tendões e articulações durante a consulta.",
        en: "To look at muscles, tendons and joints during the appointment.",
      },
      photo: "ecografo",
      position: "50% 40%",
    },
    {
      id: "eletroestimulacao",
      model: "Chattanooga Theta",
      name: { pt: "Eletroestimulação", en: "Electrical stimulation" },
      text: {
        pt: "Correntes elétricas suaves, em quatro canais, para aliviar a dor e estimular o músculo.",
        en: "Gentle electrical currents over four channels, to ease pain and stimulate muscle.",
      },
      photo: "theta",
      position: "50% 85%",
    },
    {
      id: "pressoterapia",
      model: "BTL Lymphastim",
      name: { pt: "Pressoterapia", en: "Pressotherapy" },
      text: {
        pt: "Compressão sequencial nas pernas, com botas próprias, para pernas pesadas e cansadas.",
        en: "Sequential compression of the legs with dedicated boots, for heavy, tired legs.",
      },
      photo: "pressoterapiaBotas",
      position: "50% 58%",
    },
    {
      id: "exercicio",
      model: "",
      name: { pt: "Exercício terapêutico", en: "Therapeutic exercise" },
      text: {
        pt: "Espaldar, bolas, elásticos, rolos e caneleiras na sala de exercício.",
        en: "Wall bars, balls, bands, foam rollers and ankle weights in the exercise room.",
      },
      photo: "elasticos",
      position: "50% 30%",
    },
  ] satisfies Equipment[],
};
