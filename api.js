const BASE_URL = "https://jsonplaceholder.typicode.com";

export async function buscarItenAPI() {
  const resposta = await fetch(`${BASE_URL}/posts?_limit=10`);
  if (!resposta.ok) {
    throw new Error(`Falha ao busca dados (HTTP ${resposta.status})`);
  }
  const dados = await resposta.json();
  console.log(dados)
  return dados.map((d) => ({
    id: String(d.id),
    titulo: d.title,
    catgoria: `Usuario #${d.userId}`,
  }));
}

export async function enviarItemAPI(titulo, categoria) {
  const resposta = await fetch(`${BASE_URL}/post`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: titulo, body: categoria, userId: 1 }),
  });
  if(!resposta.ok){
    throw new Error(`Falha ao busca dados (HTTP ${resposta.status})`)
  }
}
