import { isPending } from "@/config/site";
import { contact } from "@/content/contact";

/** The clinic's Google profile; until the client sends it, a Maps search for the clinic. */
export const googleReviewsUrl = isPending(contact.googleProfileUrl)
  ? "https://www.google.com/maps/search/?api=1&query=Fisio%20Brio%20Oldr%C3%B5es%20Penafiel"
  : contact.googleProfileUrl;

export const googleProfilePending = isPending(contact.googleProfileUrl);
