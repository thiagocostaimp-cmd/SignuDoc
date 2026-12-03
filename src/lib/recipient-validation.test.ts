import assert from "node:assert/strict";
import { test } from "node:test";

import { draftSignerSchema } from "./schemas/signer.ts";
import {
  describeEmailProblem,
  describeNameProblem,
} from "./recipient-validation.ts";

test("names and addresses the server refuses are caught first (issue #211)", () => {
  assert.equal(describeNameProblem(" "), "O nome é obrigatório");
  assert.equal(
    describeNameProblem("a".repeat(121)),
    "Use no máximo 120 caracteres",
  );
  assert.equal(describeNameProblem("a".repeat(120)), null);
  assert.equal(
    describeEmailProblem(`${"e".repeat(310)}@example.com`),
    "Use no máximo 320 caracteres",
  );
  assert.equal(
    describeEmailProblem("a@b.c"),
    "Informe um endereço de e-mail válido",
  );
  assert.equal(
    describeEmailProblem(""),
    "Informe um endereço de e-mail válido",
  );
  assert.equal(describeEmailProblem(" avery@example.com "), null);
});

test("what the wizard accepts, the draft signer rules accept too", () => {
  for (const [name, email] of [
    ["Avery Sender", "avery@example.com"],
    ["a".repeat(120), "avery@example.com"],
    ["Avery Sender", "a@b.c"],
    ["a".repeat(121), "avery@example.com"],
    ["Avery Sender", `${"e".repeat(310)}@example.com`],
  ] as const) {
    const wizardAccepts =
      describeNameProblem(name) === null &&
      describeEmailProblem(email) === null;

    assert.equal(
      wizardAccepts,
      draftSignerSchema.safeParse({ email, name }).success,
      `${name.slice(0, 12)} / ${email.slice(0, 12)}`,
    );
  }
});
