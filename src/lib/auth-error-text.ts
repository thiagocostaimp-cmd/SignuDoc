const FALLBACK_MESSAGE = "Algo deu errado. Tente novamente.";

// Better Auth answers in English. Matched by exact text, so a message this
// app already wrote in Portuguese is never replaced.
const AUTH_MESSAGES: Record<string, string> = {
  "Too many requests. Please try again later.":
    "Muitas tentativas. Aguarde um pouco e tente novamente.",
  "Session expired. Re-authenticate to perform this action.":
    "Sua sessão expirou. Entre novamente para continuar.",
  "Session is not fresh": "Entre novamente para continuar.",
  "User already exists.": "Já existe uma conta com este e-mail.",
  "User already exists. Use another email.":
    "Já existe uma conta com este e-mail. Use outro endereço.",
  "User not found": "Conta não encontrada.",
  "Invalid email": "E-mail inválido.",
  "Invalid password": "Senha incorreta.",
  "Invalid email or password": "E-mail ou senha inválidos.",
  "Invalid token": "Este link não é válido. Peça um novo.",
  "Token expired": "Este link expirou. Peça um novo.",
  "Email not verified": "Confirme seu e-mail antes de continuar.",
  "Email is already verified": "Este e-mail já está confirmado.",
  "Email can not be updated": "Não é possível alterar o e-mail.",
  "Change email is disabled": "A troca de e-mail está desativada.",
  "Password too short": "A senha é curta demais.",
  "Password too long": "A senha é longa demais.",
  "Failed to create user": "Não foi possível criar a conta.",
  "Failed to update user": "Não foi possível atualizar a conta.",
  "Failed to create session": "Não foi possível entrar. Tente novamente.",
  "Invalid origin": FALLBACK_MESSAGE,
  "Validation Error": FALLBACK_MESSAGE,
};

export function localizeAuthMessage(
  message: string | null | undefined,
  fallback: string = FALLBACK_MESSAGE,
): string {
  const trimmed = message?.trim() ?? "";

  if (!trimmed) {
    return fallback;
  }

  return AUTH_MESSAGES[trimmed] ?? trimmed;
}
