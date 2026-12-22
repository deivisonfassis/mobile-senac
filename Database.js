import * as SQlite from "expo-sqlite";

let dbInstance = null;

export async function getDatabase() {
  if (!dbInstance) {
    dbInstance = await SQlite.openDatabaseAsync("uc10_app.db");
    await dbInstance.execAsync(`
            CREATE TABLE IF NOT EXISTS itens (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                titulo TEXT NOT NULL,
                categoria TEXT NOT NULL,
                concluido INTEGER DEFAULT 0,
                criado_em TEXT DEFAULT (datetime('now'))
            );
            `);
  }
  return dbInstance;
}

export async function listarItems() {
  const db = await getDatabase();
  return await db.getAllAsync("SELECT * FROM itens ORDER BY id DESC;");
}

export async function inserirItem(titulo, categoria) {
  const db = await getDatabase();
  return await db.runAsync(
    "INSERT INTO itens (titulo, categoria) VALUES (?, ?);",
    [titulo, categoria],
  );
}

export async function alternarConcluido(id, statusAtual) {
  const db = await getDatabase();
  const novoStatus = statusAtual ? 0 : 1;
  return await db.runAsync("UPDATE itens SET concluido = ? WHERE id = ?;", [
    novoStatus,
    id,
  ]);
}

export async function removerItem(id) {
  const db = await getDatabase();
  return await db.runAsync("DELETE FROM itens WHERE id = ?;", [id]);
}
