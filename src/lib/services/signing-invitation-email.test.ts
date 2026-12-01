import assert from "node:assert/strict";
import { test } from "node:test";

import { HOSTED_BRANDING } from "../branding.ts";
import {
  buildAccountLine,
  buildSigningInvitationEmail,
} from "./signing-invitation-email.ts";

// The legal footer links to pages on this site.
process.env.APP_URL ??= "https://sign.example.test";

const invitation = (part11?: boolean) =>
  buildSigningInvitationEmail({
    branding: { ...HOSTED_BRANDING, productName: "Harbour Records" },
    envelopeTitle: "Batch record",
    part11,
    senderName: "Ada Admin",
    signerEmail: "pat@example.com",
    signerName: "Pat Signer",
    signingUrl: "https://sign.example.com/sign/token",
  });

test("an ordinary invitation says no account is needed (issue #232)", () => {
  const message = invitation();

  assert.match(
    message.textBody,
    /Você não precisa de uma conta em Harbour Records para assinar\./,
  );
  assert.match(
    message.htmlBody ?? "",
    /<p>Você não precisa de uma conta em Harbour Records para assinar\.<\/p>/,
  );
});

test("a Part 11 invitation asks for the signer's own account (issue #232)", () => {
  const message = invitation(true);
  const expected =
    "Para assinar, serão solicitados o e-mail e a senha da sua própria conta em Harbour Records.";

  assert.ok(!message.textBody.includes("não precisa"));
  assert.ok(!(message.htmlBody ?? "").includes("não precisa"));
  assert.ok(message.textBody.includes(expected));
  assert.ok((message.htmlBody ?? "").includes(`<p>${expected}</p>`));
});

test("the account line follows the requested action", () => {
  assert.equal(
    buildAccountLine("SignuDoc", "aprovar"),
    "Você não precisa de uma conta em SignuDoc para aprovar.",
  );
  assert.equal(
    buildAccountLine("SignuDoc", "assinar", true),
    "Para assinar, serão solicitados o e-mail e a senha da sua própria conta em SignuDoc.",
  );
});
