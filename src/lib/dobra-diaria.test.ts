import { describe, expect, it } from "vitest";
import { removerDobra, transformarEmDobra } from "./dobra-diaria";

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

describe("tirar a dobra de uma diária lançada", () => {
  it("tira a dobra de 400 voltando a 200 e sumindo com a marca (2x)", () => {
    expect(removerDobra({ valor: 400, descricao: "Rua (2x)" })).toEqual({ valor: 200, descricao: "Rua" });
  });
  it("tira a dobra de valor personalizado sem alterar alimentação ou status", () => {
    const diaria = { valor: 350.5, descricao: "Serviço (2x)", alimentacao: 30, status: "pago" };
    expect({ ...diaria, ...removerDobra(diaria) }).toEqual({ valor: 175.25, descricao: "Serviço", alimentacao: 30, status: "pago" });
  });
  it("não faz nada quando a diária não é dobra", () => {
    expect(removerDobra({ valor: 200, descricao: "Rua" })).toBeNull();
  });
  it("tirar a dobra devolve a diária ao valor original", () => {
    const original = { valor: 100, descricao: "Depósito" };
    const dobrada = { ...original, ...transformarEmDobra(original) };
    expect(removerDobra(dobrada)).toEqual(original);
  });
});
