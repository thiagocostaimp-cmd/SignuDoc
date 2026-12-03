// The notice an administrator agrees to before their own words replace the
// standard disclosure signers read. Kept apart from
// electronic-records-disclosure.ts, which runs only on the server, so the
// Organization form can show the same words.

/**
 * The notice an administrator must agree to before saving their own words
 * in place of the standard disclosure. The Organization form shows these
 * words, and the site audit trail keeps the version with each agreement, so
 * change the version whenever the words change.
 */
export const CUSTOM_DISCLOSURE_NOTICE_VERSION = "2026-11-20";

export const CUSTOM_DISCLOSURE_NOTICE = {
  title: "Antes de mudar aquilo com que os signatários concordam",
  paragraphs: [
    {
      lead: null,
      text: "O texto padrão informa aos signatários o que a lei dos EUA E-SIGN Act exige antes de um consumidor concordar em assinar eletronicamente: que é possível optar pelo papel, como obter uma cópia em papel, como retirar o consentimento e o que isso significa, e qual dispositivo e software são necessários. Se você remover ou alterar qualquer parte disso, as assinaturas e os registros eletrônicos dos seus signatários podem não ser válidos segundo a E-SIGN ou outras leis do lugar onde você ou eles estão.",
    },
    {
      lead: "Mais uma coisa, de nós para você:",
      text: "trabalhamos com software, não somos advogados. Nada no SignuDoc, inclusive o texto padrão que incluímos para os signatários, é aconselhamento jurídico, e não podemos garantir que qualquer redação se sustente entre você e quem assina. Antes de usar isto como parte de um acordo legal, submeta o texto à sua assessoria jurídica. Ela conhece seu negócio e sabe onde estão seus signatários.",
    },
  ],
  agree: "Concordo",
} as const;

/** Shown under the disclosure box in Settings, before anything is saved. */
export const CUSTOM_DISCLOSURE_LEGAL_NOTE =
  "Não somos advogados, e nada aqui é aconselhamento jurídico, inclusive o texto padrão que incluímos para os signatários. Confira qualquer redação com sua assessoria jurídica antes de usá-la.";

/**
 * A disclosure tidied the way it is stored: the same line endings and the
 * ends trimmed. Empty means there is none.
 */
export function tidyDisclosureText(text: string | null | undefined): string {
  return (text ?? "").replace(/\r\n?/g, "\n").trim();
}
