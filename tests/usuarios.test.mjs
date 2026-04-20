import request from "supertest";
import app from "../server.mjs";

describe("Testes de autenticação", () => {
  test("GET /usuarios deve funcionar sem autenticação", async () => {
    const res = await request(app).get("/usuarios");

    expect(res.statusCode).toBe(200);
  });

  test("POST sem x-api-key deve retornar 401", async () => {
    const res = await request(app).post("/usuarios");

    expect(res.statusCode).toBe(401);
    expect(res.body.erros).toContain("Acesso nao autorizado");
  });

  test("POST com chave errada deve retornar 401", async () => {
    const res = await request(app)
      .post("/usuarios")
      .set("x-api-key", "errada");

    expect(res.statusCode).toBe(401);
  });

  test("POST com chave correta deve funcionar", async () => {
    const res = await request(app)
      .post("/usuarios")
      .set("x-api-key", "senha123");

    expect(res.statusCode).toBe(200);
    expect(res.body.mensagem).toBe("Usuario criado");
  });
});