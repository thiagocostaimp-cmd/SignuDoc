"use client";

import type {
  SigningPayload,
  SigningVerificationState,
} from "@/lib/schemas/signing";
import { EmbedParentMessage } from "./embed-parent-message";
import { SignerVerificationScreen } from "./signer-verification-screen";
import { SigningStateScreen } from "./signing-state-screen";
import {
  SigningLiveShell,
  type ProviderSignatureProblem,
} from "./signing-live-shell";

type SigningUnavailableState =
  "already-signed" | "completed" | "declined" | "error" | "expired" | "voided";

type SigningShellProps = {
  /**
   * Set on an embedded signing page: the site framing it, which is told
   * when the signer signs or declines, or why the page cannot be used.
   */
  embedOrigin?: string | null;
  initialState?: SigningUnavailableState;
  record?: SigningPayload;
  /** Set when the signer came back from a signing provider without signing. */
  signatureProblem?: ProviderSignatureProblem | null;
  token: string;
  verification?: SigningVerificationState;
};

const tokenStateCopy: Record<
  SigningUnavailableState,
  { description: string; title: string }
> = {
  error: {
    title: "Algo deu errado. Tente novamente.",
    description:
      "Não foi possível carregar este documento agora. Recarregue a página ou peça ao remetente um novo link de assinatura.",
  },
  expired: {
    title: "Este link expirou",
    description: "Peça ao remetente um novo link de assinatura.",
  },
  "already-signed": {
    title: "Você já concluiu",
    description:
      "Você já assinou ou aprovou este documento. Nada mais precisa ser feito.",
  },
  completed: {
    title: "Este envio foi concluído",
    description: "Todos assinaram este documento. Nada mais precisa ser feito.",
  },
  voided: {
    title: "Este envio foi anulado",
    description:
      "O remetente cancelou este documento. Nada mais precisa ser feito.",
  },
  declined: {
    title: "Este envio foi recusado",
    description:
      "Um signatário recusou, ou um aprovador rejeitou, este documento. Nada mais precisa ser feito.",
  },
};

export function SigningShell({
  embedOrigin = null,
  initialState,
  record,
  signatureProblem,
  token,
  verification,
}: SigningShellProps) {
  if (record) {
    return (
      <SigningLiveShell
        embedOrigin={embedOrigin}
        record={record}
        signatureProblem={signatureProblem}
      />
    );
  }

  if (verification) {
    return <SignerVerificationScreen state={verification} token={token} />;
  }

  const state = initialState ?? "error";
  const tokenState = tokenStateCopy[state];

  return (
    <>
      {embedOrigin ? (
        <EmbedParentMessage
          message={{ state, type: "signudoc:error" }}
          origin={embedOrigin}
        />
      ) : null}
      <SigningStateScreen
        description={
          embedOrigin && state === "expired"
            ? "Peça um novo link de assinatura ao aplicativo que você está usando."
            : tokenState.description
        }
        title={tokenState.title}
      />
    </>
  );
}
