import assert from "node:assert/strict";
import { test } from "node:test";

import {
  isSsoEmailVerified,
  mayUsePassword,
  readPasswordSignInPolicy,
  readSsoConfig,
} from "./sso.ts";
import { describeSsoError } from "./sso-errors.ts";

const sso = {
  SSO_CLIENT_ID: "client",
  SSO_CLIENT_SECRET: "secret",
  SSO_ISSUER: "https://acme.okta.com/",
};

test("single sign-on is off unless all three settings are given", () => {
  assert.equal(readSsoConfig({}), null);
  assert.equal(readSsoConfig({ ...sso, SSO_CLIENT_SECRET: "" }), null);
  assert.equal(
    readSsoConfig({ ...sso, SSO_ISSUER: "http://acme.okta.com" }),
    null,
  );
  assert.equal(readSsoConfig({ ...sso, SSO_ISSUER: "not a url" }), null);
});

test("the issuer may be given with its discovery path or a trailing slash", () => {
  for (const issuer of [
    "https://acme.okta.com",
    "https://acme.okta.com/",
    "https://acme.okta.com/.well-known/openid-configuration",
  ]) {
    const config = readSsoConfig({ ...sso, SSO_ISSUER: issuer });

    assert.equal(config?.issuer, "https://acme.okta.com");
    assert.equal(
      config?.discoveryUrl,
      "https://acme.okta.com/.well-known/openid-configuration",
    );
  }

  assert.equal(readSsoConfig(sso)?.name, "login único (SSO)");
  assert.equal(readSsoConfig({ ...sso, SSO_NAME: "Okta" })?.name, "Okta");
});

test("password sign-in can only be turned off while single sign-on is set up", () => {
  assert.equal(
    readPasswordSignInPolicy({ PASSWORD_SIGN_IN: "off" }).enabled,
    true,
  );

  const policy = readPasswordSignInPolicy({
    ...sso,
    PASSWORD_SIGN_IN: "OFF",
    PASSWORD_SIGN_IN_ALLOWED_EMAILS: " Admin@Acme.com , ops@acme.com,",
  });

  assert.equal(policy.enabled, false);
  assert.deepEqual(policy.allowedEmails, ["admin@acme.com", "ops@acme.com"]);
  assert.equal(mayUsePassword(policy, "ADMIN@acme.com "), true);
  assert.equal(mayUsePassword(policy, "pat@acme.com"), false);
  assert.equal(
    mayUsePassword(readPasswordSignInPolicy(sso), "pat@acme.com"),
    true,
  );
});

test("isSsoEmailVerified accepts only explicit email_verified or Entra xms_edov affirmations", () => {
  assert.equal(isSsoEmailVerified({ email_verified: true }), true);
  assert.equal(isSsoEmailVerified({ email_verified: "true" }), true);
  assert.equal(isSsoEmailVerified({ xms_edov: true }), true);
  assert.equal(isSsoEmailVerified({ xms_edov: "true" }), true);
  assert.equal(isSsoEmailVerified({ xms_edov: 1 }), true);
  assert.equal(isSsoEmailVerified({ email_verified: false }), false);
  assert.equal(isSsoEmailVerified({ email_verified: "yes" }), false);
  assert.equal(isSsoEmailVerified({}), false);
});

test("describeSsoError explains pending local email confirmation for account_not_linked (#244)", () => {
  for (const code of [
    "account_not_linked",
    "unable_to_link_account",
    "email_not_verified",
  ]) {
    const withPasswordsOn = describeSsoError(code);

    assert.notEqual(
      withPasswordsOn,
      "O login único (SSO) não foi concluído. Tente novamente.",
    );
    assert.match(withPasswordsOn, /e-mail dela precisa ser confirmado/i);
    assert.match(withPasswordsOn, /e-mail de verificação/i);
    assert.match(
      withPasswordsOn,
      /entre com sua senha para receber um novo link/i,
    );
    assert.equal(
      describeSsoError(code, { passwordSignIn: "on" }),
      withPasswordsOn,
    );

    for (const passwordSignIn of ["off", "fallback"] as const) {
      const withoutPasswords = describeSsoError(code, { passwordSignIn });

      assert.match(withoutPasswords, /e-mail dela precisa ser confirmado/i);
      assert.match(withoutPasswords, /e-mail de verificação/i);
      assert.doesNotMatch(withoutPasswords, /entre com sua senha/i);
    }
  }
});

test("describeSsoError keeps cancellation, policy, and fallback messages accurate", () => {
  assert.equal(describeSsoError("access_denied"), "A entrada foi cancelada.");
  assert.match(
    describeSsoError("signup_closed"),
    /regra de cadastro deste site não permite criar uma/,
  );
  assert.match(
    describeSsoError("signup_domain_not_allowed"),
    /regra de cadastro deste site não permite criar uma/,
  );
  assert.match(
    describeSsoError("email_not_found"),
    /não informou um endereço de e-mail/,
  );
  assert.match(
    describeSsoError("account_already_linked_to_different_user"),
    /já está vinculado a outra conta/,
  );
  assert.equal(
    describeSsoError("unknown_error"),
    "O login único (SSO) não foi concluído. Tente novamente.",
  );
  assert.equal(
    describeSsoError(""),
    "O login único (SSO) não foi concluído. Tente novamente.",
  );
});
