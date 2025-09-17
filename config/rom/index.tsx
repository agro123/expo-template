import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabase('app.db');

export interface User {
  id: number;
  name: string;
  email: string;
}

// Ejecutar una consulta SQL genérica
export function executeSql(
  sql: string,
  params: any[] = []
): Promise<SQLite.SQLResultSet> {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        sql,
        params,
        (_: any, result: any) => resolve(result),
        (_: any, error: any) => {
          reject(error);
          return false;
        }
      );
    });
  });
}

// Crear tabla de usuarios
export async function createTable(): Promise<void> {
  await executeSql(
    `CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT
    );`
  );
}

// Insertar un usuario
export async function insertUser(name: string, email: string): Promise<void> {
  await executeSql(
    'INSERT INTO users (name, email) VALUES (?, ?);',
    [name, email]
  );
}

// Obtener todos los usuarios
export async function getUsers(): Promise<User[]> {
  const result = await executeSql('SELECT * FROM users;');
  return result.rows._array as User[];
}

// Eliminar un usuario por ID
export async function deleteUser(id: number): Promise<void> {
  await executeSql('DELETE FROM users WHERE id = ?;', [id]);
}

// Actualizar un usuario por ID
export async function updateUser(id: number, name: string, email: string): Promise<void> {
  await executeSql(
    'UPDATE users SET name = ?, email = ? WHERE id = ?;',
    [name, email, id]
  );
}