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
  const result = await pool.query(
    "SELECT sp_create_user($1, $2, $3, $4, $5, $6, $7) AS user",
    [
      firstName,
      secondName ?? null,
      lastname,
      secondLastname,
      dni,
      email,
      passwordHash,
    ],
  );
  return result.rows;
};
