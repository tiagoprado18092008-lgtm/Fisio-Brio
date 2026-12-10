import type { L } from "./types";

/**
 * General FAQ, shown only on the home page (client 2026-12-04: no FAQ page, no
 * FAQ on /contactos, and fewer questions). Service FAQs live in services.ts.
 * Only facts confirmed by the client; no policies are invented.
 */
export const generalFaq: L<{ q: string; a: string }[]> = {
  pt: [
    {
      q: "Como posso marcar uma consulta?",
      a: "Online, aqui no site (a forma mais rápida), ou por WhatsApp para o 913 628 058 ou por telefone para o 255 093 487 (chamada para a rede fixa nacional).",
    },
    {
      q: "Qual é o horário da clínica?",
      a: "De segunda a sexta, das 9h00 às 20h00, e ao sábado, das 9h00 às 13h00. Ao domingo estamos encerrados.",
    },
    {
      q: "Fazem tratamentos ao domicílio?",
      a: "Sim. Fazemos fisioterapia ao domicílio. Diga-nos a sua localidade e confirmamos se chegamos até si.",
    },
    {
      q: "Têm acordos com seguradoras?",
      a: "Não. De momento não temos acordos com seguradoras.",
    },
    {
      q: "Quanto custa uma consulta?",
      a: "Não publicamos preços no site. Pergunte-nos por WhatsApp ou por telefone e explicamos tudo antes de marcar.",
    },
  ],
  en: [
    {
      q: "How can I book an appointment?",
      a: "Online, right here on the site (the quickest way), or on WhatsApp at +351 913 628 058 or by phone on +351 255 093 487 (call to a Portuguese landline).",
    },
    {
      q: "What are the clinic's opening hours?",
      a: "Monday to Friday from 9am to 8pm, and Saturday from 9am to 1pm. We are closed on Sundays.",
    },
    {
      q: "Do you offer home treatment?",
      a: "Yes. We offer home physiotherapy. Tell us where you live and we will confirm whether we can reach you.",
    },
    {
      q: "Do you have agreements with insurance companies?",
      a: "No. At the moment we have no agreements with insurance companies.",
    },
    {
      q: "How much does an appointment cost?",
      a: "We do not publish prices on the website. Ask us on WhatsApp or by phone and we will explain everything before you book.",
    },
  ],
};
