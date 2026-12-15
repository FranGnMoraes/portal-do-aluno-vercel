export const API = import.meta.env.VITE_API_URL || "http://localhost:3001";

const API_RESERVA =
  "https://raw.githubusercontent.com/FranGnMoraes/portal-do-aluno-vercel/main/db.json";

const RECURSOS = {
  "/usuarios": "usuarios",
  "/redacoes": "redacoes",
};

export async function solicitarApi(caminho, opcoes = {}) {
  const metodo = (opcoes.method || "GET").toUpperCase();

  if (metodo !== "GET") {
    const resposta = await fetch(API + caminho, opcoes);
    if (!resposta.ok) {
      throw new Error(`A API principal respondeu com HTTP ${resposta.status}.`);
    }

    return { dados: await resposta.json(), origem: "principal" };
  }

  let erroPrincipal;
  try {
    const resposta = await fetch(API + caminho, opcoes);
    if (!resposta.ok) {
      throw new Error(`A API principal respondeu com HTTP ${resposta.status}.`);
    }

    const dados = await resposta.json();
    if (!Array.isArray(dados)) {
      throw new Error("A API principal retornou dados em formato inválido.");
    }

    return { dados, origem: "principal" };
  } catch (erro) {
    erroPrincipal = erro;
  }

  const recurso = RECURSOS[caminho];
  if (!recurso) {
    throw new Error(`Não há dados de reserva para ${caminho}.`);
  }

  try {
    const resposta = await fetch(API_RESERVA, { cache: "no-store" });
    if (!resposta.ok) {
      throw new Error(`A fonte de reserva respondeu com HTTP ${resposta.status}.`);
    }

    const banco = await resposta.json();
    if (!Array.isArray(banco[recurso])) {
      throw new Error(`O banco de reserva não contém uma lista válida de ${recurso}.`);
    }

    console.warn("API principal indisponível; usando os dados de reserva do GitHub.", erroPrincipal);
    return { dados: banco[recurso], origem: "reserva" };
  } catch (erroReserva) {
    console.error("A API principal e a fonte de reserva estão indisponíveis.", {
      erroPrincipal,
      erroReserva,
    });
    throw new Error("Não foi possível acessar a API principal nem a fonte de reserva.");
  }
}
