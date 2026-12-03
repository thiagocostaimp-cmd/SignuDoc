import { z } from "zod";

export const idSchema = z.string().trim().min(1);
export const nonEmptyStringSchema = z.string().trim().min(1);
export const emailSchema = z
  .string()
  .trim()
  .email("Informe um endereço de e-mail válido.")
  .max(320, "O e-mail deve ter no máximo 320 caracteres.");
export const nameSchema = z
  .string()
  .trim()
  .min(1, "Informe o nome.")
  .max(120, "O nome deve ter no máximo 120 caracteres.");
export const envelopeTitleSchema = z
  .string()
  .trim()
  .min(1, "Dê um título ao envio.")
  .max(160, "O título do envio deve ter no máximo 160 caracteres.");
export const unixTimestampSchema = z.number().int().nonnegative();
export const normalizedCoordinateSchema = z.number().finite().min(0).max(1);
export const normalizedSizeSchema = z.number().finite().gt(0).max(1);

function emptyStringToUndefined(value: unknown): unknown {
  if (typeof value !== "string") {
    return value;
  }

  const trimmedValue = value.trim();

  return trimmedValue.length > 0 ? trimmedValue : undefined;
}

export function optionalTrimmedString(maxLength: number, message?: string) {
  return z.preprocess(
    emptyStringToUndefined,
    z.string().max(maxLength, message).optional(),
  );
}
