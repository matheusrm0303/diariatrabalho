import type { Diaria } from "./diarias-store";

export function diariaEmDobra(diaria: Pick<Diaria, "descricao">): boolean {
  return diaria.descricao.includes("(2x)");
}

export function transformarEmDobra(diaria: Pick<Diaria, "valor" | "descricao">) {
  if (diariaEmDobra(diaria)) return null;
  return {
    valor: Math.round(diaria.valor * 2 * 100) / 100,
    descricao: `${diaria.descricao.trim() || "Diária"} (2x)`,
  };
}

export function removerDobra(diaria: Pick<Diaria, "valor" | "descricao">) {
  if (!diariaEmDobra(diaria)) return null;
  return {
    valor: Math.round((diaria.valor / 2) * 100) / 100,
    descricao: diaria.descricao.replace(/\s*\(2x\)\s*/g, " ").trim(),
  };
}
