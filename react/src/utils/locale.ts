import { headers } from "next/headers";

/**
 * Extrai o locale principal do header Accept-Language
 * Exemplo: "pt-BR,pt;q=0.9,en;q=0.8" -> "pt"
 */
function parseAcceptLanguage(acceptLanguage: string): string {
  if (!acceptLanguage) return "en";

  // Pega apenas o primeiro idioma (maior prioridade)
  const primaryLang = acceptLanguage.split(",")[0];

  // Extrai apenas a parte do código do idioma (ex: "pt" de "pt-BR")
  const langCode = primaryLang.split("-")[0].split(";")[0].trim().toLowerCase();

  return langCode || "en";
}

/**
 * Obtém o locale do usuário baseado no header Accept-Language
 * Retorna o código do idioma (ex: "pt", "en", "es")
 */
export async function getUserLocale(): Promise<string> {
  const headersList = await headers();
  const acceptLanguage = headersList.get("accept-language") || "";

  const userLocale = parseAcceptLanguage(acceptLanguage);

  // Lista de locales suportados (adicione conforme necessário)
  const supportedLocales = ["en", "pt", "es", "fr", "de", "it"];

  // Se o locale do usuário está na lista de suportados, usa ele; senão usa "en"
  return supportedLocales.includes(userLocale) ? userLocale : "en";
}
