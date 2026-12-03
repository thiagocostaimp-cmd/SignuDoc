// Error messages for single sign-on redirects back to /login?error=<code>.
// Kept free of server-only imports so both client components and unit tests
// can use it directly.

export type PasswordSignInMode = "fallback" | "off" | "on";

/** What the sign-in page says for an ?error= the provider callback sent. */
export function describeSsoError(
  code: string,
  options?: { passwordSignIn?: PasswordSignInMode },
): string {
  switch (code) {
    case "signup_closed":
    case "signup_domain_not_allowed":
      return "Esse endereço não tem conta aqui, e a regra de cadastro deste site não permite criar uma. Fale com um administrador.";
    case "access_denied":
      return "A entrada foi cancelada.";
    case "email_not_found":
      return "Seu provedor de identidade não informou um endereço de e-mail, por isso não foi possível entrar. Peça à equipe de TI para incluir o atributo de e-mail (claim email).";
    case "account_not_linked":
    case "unable_to_link_account":
    case "email_not_verified":
      return (options?.passwordSignIn ?? "on") === "on"
        ? "Já existe uma conta com este endereço aqui, e o e-mail dela precisa ser confirmado antes de você usar o login único (SSO). Abra o e-mail de verificação para confirmar o endereço, ou entre com sua senha para receber um novo link, e depois tente o login único novamente. Se o endereço já estiver confirmado, fale com um administrador."
        : "Já existe uma conta com este endereço aqui, e o e-mail dela precisa ser confirmado antes de você usar o login único (SSO). Abra o e-mail de verificação para confirmar o endereço e depois tente o login único novamente. Se o endereço já estiver confirmado, fale com um administrador.";
    case "account_already_linked_to_different_user":
      return "Este acesso já está vinculado a outra conta aqui. Fale com um administrador.";
    default:
      return "O login único (SSO) não foi concluído. Tente novamente.";
  }
}
