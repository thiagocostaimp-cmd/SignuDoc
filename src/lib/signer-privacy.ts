import { buildPublicSupportLink, type PublicSupportLink } from "./legal.ts";
import {
  hasBlobCredentials,
  resolveStorageDriver,
  type StorageDriver,
} from "./services/storage/driver.ts";
import type { ResolvedSettings } from "./settings.ts";
import { isHostedMode, readEnv, type EnvSource } from "./utils/env.ts";

// Built-in GDPR Article 13 notice for signers on a non-hosted install when
// the organization has not linked its own privacy policy. The processor copy
// follows the instance's actual hosting and file storage instead of assuming
// every install runs on Vercel and Vercel Blob.

const DEFAULT_ORGANIZATION_SUBJECT = "A organização que administra este site";
const DEFAULT_ORGANIZATION_OBJECT = "a organização que administra este site";

const EEA_TRANSFER_CLAUSE =
  "quando informações saem do Espaço Econômico Europeu, elas são protegidas pelo EU-US Data Privacy Framework ou por cláusulas contratuais padrão.";

export type SignerPrivacyHosting = "self-hosted" | "vercel";

export type SignerPrivacyDeployment = {
  hosting: SignerPrivacyHosting;
  storage: StorageDriver;
};

export type SignerPrivacySettings = Pick<
  ResolvedSettings,
  | "hosted"
  | "organizationName"
  | "privacyUrl"
  | "retentionDays"
  | "supportAddress"
>;

export type SignerPrivacyNotice = {
  contact: PublicSupportLink | null;
  deployment: SignerPrivacyDeployment;
  description: string;
  organizationObject: string;
  organizationSubject: string;
  processors: string;
  retention: string;
  rights: string;
};

export type SignerPrivacyPageResolution =
  | { destination: string; kind: "redirect" }
  | { kind: "notice"; notice: SignerPrivacyNotice };

function resolveStorageForNotice(
  env: EnvSource,
  onVercel: boolean,
): StorageDriver {
  try {
    return resolveStorageDriver(env);
  } catch {
    // An unrecognized STORAGE_DRIVER should not stop the privacy notice from
    // rendering; fall back to the same detection rule as driver.ts.
    return hasBlobCredentials(env) || onVercel ? "blob" : "local";
  }
}

/** How this deployment hosts the app and stores uploaded documents. */
export function resolveSignerPrivacyDeployment(
  env: EnvSource = process.env,
): SignerPrivacyDeployment {
  const onVercel = readEnv(env, "VERCEL") === "1";

  return {
    hosting: onVercel ? "vercel" : "self-hosted",
    storage: resolveStorageForNotice(env, onVercel),
  };
}

/**
 * The "Who else handles it" paragraph for the built-in signer privacy notice,
 * naming Vercel and Vercel Blob only when this deployment actually uses them.
 */
export function buildSignerPrivacyProcessorsText(
  organizationName: string | null | undefined,
  deployment: SignerPrivacyDeployment,
): string {
  const namedOrganization = organizationName?.trim() || null;
  const organizationObject = namedOrganization ?? DEFAULT_ORGANIZATION_OBJECT;
  const intro =
    "As outras partes do documento veem seu nome, e-mail e assinatura.";

  if (deployment.hosting === "vercel") {
    const storagePhrase =
      deployment.storage === "blob"
        ? "o armazenamento de arquivos (Vercel Blob)"
        : "o armazenamento de arquivos configurado no site";

    return `${intro} Os serviços que mantêm este site tratam esses dados para ${organizationObject}: o provedor de hospedagem (Vercel), o provedor de banco de dados (como a Neon), ${storagePhrase} e o provedor de e-mail (Resend). Alguns ficam nos Estados Unidos; ${EEA_TRANSFER_CLAUSE}`;
  }

  const hostClause = namedOrganization
    ? `${namedOrganization} hospeda este site`
    : `${DEFAULT_ORGANIZATION_SUBJECT} o hospeda`;
  const processorTarget = namedOrganization ?? "essa organização";

  if (deployment.storage === "blob") {
    return `${intro} ${hostClause} junto com seu banco de dados. Os provedores de hospedagem ou de banco de dados utilizados, o armazenamento de arquivos (Vercel Blob) e o provedor de e-mail (Resend) tratam suas informações para ${processorTarget}. Alguns ficam nos Estados Unidos; ${EEA_TRANSFER_CLAUSE}`;
  }

  return `${intro} ${hostClause} e guarda os documentos em armazenamento próprio, junto com seu banco de dados. Os provedores de hospedagem ou de banco de dados utilizados, e o provedor de e-mail (Resend) quando há envio de e-mails, tratam suas informações para ${processorTarget}. Alguns desses serviços podem ficar nos Estados Unidos; ${EEA_TRANSFER_CLAUSE}`;
}

/** Builds the text and links for the built-in signer privacy notice. */
export function buildSignerPrivacyNotice(
  settings: Pick<
    SignerPrivacySettings,
    "organizationName" | "retentionDays" | "supportAddress"
  >,
  env: EnvSource = process.env,
): SignerPrivacyNotice {
  const namedOrganization = settings.organizationName?.trim() || null;
  const organizationSubject = namedOrganization ?? DEFAULT_ORGANIZATION_SUBJECT;
  const organizationObject = namedOrganization ?? DEFAULT_ORGANIZATION_OBJECT;
  const deployment = resolveSignerPrivacyDeployment(env);
  const retention = settings.retentionDays
    ? `Os documentos finalizados e suas trilhas de auditoria são excluídos ${String(settings.retentionDays)} dias depois de finalizados.`
    : "Os documentos finalizados e suas trilhas de auditoria são mantidos até que a organização os exclua, porque são prova de um acordo e muitos precisam ser guardados por anos por exigência legal.";

  return {
    contact: buildPublicSupportLink(settings.supportAddress),
    deployment,
    description: `${organizationSubject} usa este site para enviar documentos para assinatura eletrônica. Este aviso explica o que é coletado sobre você quando assina, por quê e o que você pode fazer a respeito.`,
    organizationObject,
    organizationSubject,
    processors: buildSignerPrivacyProcessorsText(namedOrganization, deployment),
    retention,
    rights: `Fale com ${organizationObject} para obter uma cópia das suas informações, corrigi-las, restringir ou contestar o uso ou excluí-las. Um registro assinado pode ser mantido mesmo após um pedido de exclusão enquanto for necessário como prova ou por exigência legal (artigo 17(3) do GDPR). Você também pode reclamar à autoridade de proteção de dados do lugar onde mora ou trabalha.`,
  };
}

/**
 * Resolves `/signer-privacy`: hosted installs use `/privacy`, organizations
 * with a published policy redirect there, and everyone else gets the built-in
 * notice tailored to this deployment.
 */
export function resolveSignerPrivacyPage(
  settings: SignerPrivacySettings,
  env: EnvSource = process.env,
): SignerPrivacyPageResolution {
  if (isHostedMode(env) || settings.hosted) {
    return { destination: "/privacy", kind: "redirect" };
  }

  const customPrivacyUrl = settings.privacyUrl?.trim();

  if (customPrivacyUrl) {
    return { destination: customPrivacyUrl, kind: "redirect" };
  }

  return {
    kind: "notice",
    notice: buildSignerPrivacyNotice(settings, env),
  };
}
