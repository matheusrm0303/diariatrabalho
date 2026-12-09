import { describe, expect, it } from "vitest";
import { transformarEmDobra } from "./dobra-diaria";

describe("transformar diária lançada em dobra", () => {
  it("transforma rua de 200 em 400", () => {
    expect(transformarEmDobra({ valor: 200, descricao: "Rua" })).toEqual({ valor: 400, descricao: "Rua (2x)" });
  });
  it("transforma depósito de 100 em 200", () => {
    expect(transformarEmDobra({ valor: 100, descricao: "Depósito" })?.valor).toBe(200);
  });
  it("dobra o valor personalizado sem alterar alimentação ou status", () => {
    const diaria = { valor: 175.25, descricao: "Serviço", alimentacao: 30, status: "pago" };
    expect({ ...diaria, ...transformarEmDobra(diaria) }).toEqual({ valor: 350.5, descricao: "Serviço (2x)", alimentacao: 30, status: "pago" });
  });
  it("não dobra novamente uma diária que já é dobra", () => {
    expect(transformarEmDobra({ valor: 400, descricao: "Rua (2x)" })).toBeNull();
  });
});