import { pool } from "../config/db.js";

export const createUser = async ({
  firstName,
  secondName,
  lastname,
  secondLastname,
  dni,
  email,
  passwordHash,
}) => {
  const result = await pool.query("query de postgres...", [
    firstName,
    secondName ?? null,
    lastname,
    secondLastname,
    dni,
    email,
    passwordHash,
  ]);
  return result.rows;
};
