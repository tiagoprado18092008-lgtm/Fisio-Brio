import type { L } from "./types";

/*
 * Extra structure for the service pages (2026-12-04, client: "o que é" was too
 * plain). Kept beside services.ts, keyed by service slug.
 *  - pillars: the three ideas that define how the clinic delivers the service,
 *    drawn from each service's own intro (no new claims).
 *  - practical: facts a visitor needs before booking (home physiotherapy only,
 *    since its page has no photographs and is purely informative).
 * Icons are lucide names mapped in components/ui/ServiceIcon.tsx.
 */

export interface Pillar {
  icon: string;
  title: string;
  text: string;
}

const l = <T,>(pt: T, en: T): L<T> => ({ pt, en });

export const pillars: Record<string, L<Pillar[]>> = {
  fisioterapia: l(
    [
      { icon: "Stethoscope", title: "Avaliação individual", text: "Antes de tratar, percebemos o que se passa e o que é importante para si no dia a dia." },
      { icon: "Hand", title: "Terapia manual e equipamento", text: "Técnicas manuais e os recursos da clínica, escolhidos para a sua condição." },
      { icon: "Dumbbell", title: "Exercício terapêutico", text: "Exercícios ajustados à sua evolução, que pode continuar a fazer em casa." },
    ],
    [
      { icon: "Stethoscope", title: "Individual assessment", text: "Before treating, we work out what is going on and what matters to you day to day." },
      { icon: "Hand", title: "Manual therapy and equipment", text: "Hands-on techniques and the clinic's equipment, chosen for your condition." },
      { icon: "Dumbbell", title: "Therapeutic exercise", text: "Exercises adjusted as you progress, which you can keep doing at home." },
    ],
  ),
  rpg: l(
    [
      { icon: "PersonStanding", title: "A postura como um todo", text: "Trabalhamos as cadeias musculares que ligam o corpo, não apenas o sítio onde dói." },
      { icon: "Wind", title: "Respiração e alinhamento", text: "Posturas ativas e mantidas, com atenção à respiração em cada momento." },
      { icon: "TrendingUp", title: "Progressão ao seu ritmo", text: "Um trabalho calmo e exigente, que evolui de sessão para sessão." },
    ],
    [
      { icon: "PersonStanding", title: "Posture as a whole", text: "We work on the muscle chains that link the body, not just the place that hurts." },
      { icon: "Wind", title: "Breathing and alignment", text: "Active, sustained postures, with attention to breathing throughout." },
      { icon: "TrendingUp", title: "Progress at your pace", text: "Calm yet demanding work that builds from one session to the next." },
    ],
  ),
  osteopatia: l(
    [
      { icon: "Hand", title: "Avaliação pelas mãos", text: "O osteopata avalia a mobilidade das articulações, dos músculos e de outros tecidos." },
      { icon: "Waypoints", title: "O corpo ligado", text: "Uma limitação numa zona pode refletir-se noutra: procuramos essa ligação." },
      { icon: "HeartHandshake", title: "Ao lado da fisioterapia", text: "Quando faz sentido, as duas abordagens trabalham em conjunto no mesmo espaço." },
    ],
    [
      { icon: "Hand", title: "Hands-on assessment", text: "The osteopath assesses how joints, muscles and other tissues move." },
      { icon: "Waypoints", title: "A connected body", text: "A restriction in one area can show up in another: we look for that link." },
      { icon: "HeartHandshake", title: "Alongside physiotherapy", text: "When it makes sense, both approaches work together under one roof." },
    ],
  ),
  "osteopatia-pediatrica": l(
    [
      { icon: "Feather", title: "Técnicas suaves", text: "Delicadas e adaptadas ao corpo do bebé e da criança, ao seu ritmo e conforto." },
      { icon: "Users", title: "Pais sempre presentes", text: "Explicamos o que observamos e deixamos orientações simples para casa." },
      { icon: "Stethoscope", title: "Complemento ao pediatra", text: "Nunca uma alternativa ao acompanhamento médico; orientamos quando é preciso." },
    ],
    [
      { icon: "Feather", title: "Gentle techniques", text: "Delicate and adapted to babies' and children's bodies, at their pace and comfort." },
      { icon: "Users", title: "Parents always present", text: "We explain what we observe and leave simple guidance for home." },
      { icon: "Stethoscope", title: "Alongside the paediatrician", text: "Never an alternative to medical care; we refer on when needed." },
    ],
  ),
  "fisioterapia-ao-domicilio": l(
    [
      { icon: "House", title: "No sítio onde vive", text: "Treinamos tarefas reais: levantar da cama, subir escadas, andar no corredor." },
      { icon: "Armchair", title: "Adaptado à sua casa", text: "Exercícios pensados para o espaço e o material que já tem." },
      { icon: "HeartHandshake", title: "Família incluída", text: "Orientações simples para quem ajuda no dia a dia." },
    ],
    [
      { icon: "House", title: "Where you live", text: "We practise real tasks: getting out of bed, climbing stairs, walking down the hallway." },
      { icon: "Armchair", title: "Adapted to your home", text: "Exercises designed for the space and equipment you already have." },
      { icon: "HeartHandshake", title: "Family included", text: "Simple guidance for whoever helps day to day." },
    ],
  ),
  "pilates-clinico": l(
    [
      { icon: "ClipboardCheck", title: "Avaliação antes de começar", text: "Conhecemos a sua história, queixas e objetivos para escolher os exercícios." },
      { icon: "Wind", title: "Controlo e respiração", text: "Os princípios do método Pilates, adaptados à condição de cada pessoa." },
      { icon: "TrendingUp", title: "Progressões seguras", text: "Depois de uma lesão, na gravidez ou para se manter ativo ao longo dos anos." },
    ],
    [
      { icon: "ClipboardCheck", title: "Assessment first", text: "We learn your history, complaints and goals to choose the right exercises." },
      { icon: "Wind", title: "Control and breathing", text: "The principles of the Pilates method, adapted to each person's condition." },
      { icon: "TrendingUp", title: "Safe progressions", text: "After an injury, during pregnancy or to stay active over the years." },
    ],
  ),
  psicologia: l(
    [
      { icon: "Lock", title: "Espaço confidencial", text: "Um lugar seguro e calmo para falar do que pesa." },
      { icon: "HeartPulse", title: "Corpo e mente", text: "A dor, uma lesão ou uma recuperação longa também afetam o bem-estar emocional." },
      { icon: "CalendarClock", title: "Consultas com tempo", text: "O acompanhamento é definido em conjunto consigo, sem pressa." },
    ],
    [
      { icon: "Lock", title: "A confidential space", text: "A safe, calm place to talk about what weighs on you." },
      { icon: "HeartPulse", title: "Body and mind", text: "Pain, an injury or a long recovery also affect emotional wellbeing." },
      { icon: "CalendarClock", title: "Time to talk", text: "Your support is planned together with you, without rushing." },
    ],
  ),
};

/** Practical facts shown on photo-free service pages (home physiotherapy). From its FAQ and intro. */
export const practical: Record<string, L<{ title: string; items: Pillar[] }>> = {
  "fisioterapia-ao-domicilio": l(
    {
      title: "Antes da primeira visita",
      items: [
        { icon: "MapPin", title: "Área", text: "Diga-nos a sua localidade e confirmamos se chegamos até si." },
        { icon: "Package", title: "Material", text: "Levamos o essencial. Não precisa de ter equipamento em casa." },
        { icon: "Users", title: "Acompanhante", text: "Um familiar pode e deve estar presente, para aprender a ajudar." },
        { icon: "MessageCircle", title: "Marcação", text: "Online, aqui no site, ou por WhatsApp e telefone. Indique a morada e a situação de quem vamos acompanhar." },
      ],
    },
    {
      title: "Before the first visit",
      items: [
        { icon: "MapPin", title: "Area", text: "Tell us your town and we will confirm whether we can reach you." },
        { icon: "Package", title: "Equipment", text: "We bring the essentials. You do not need any equipment at home." },
        { icon: "Users", title: "Companion", text: "A family member can, and ideally should, be present to learn how to help." },
        { icon: "MessageCircle", title: "Booking", text: "Online, right here on the site, or on WhatsApp and by phone. Tell us the address and the situation of the person we will see." },
      ],
    },
  ),
};
