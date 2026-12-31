import { pool } from "../config/db.js";

export const createUser = async ({
  firstName,
  secondName,
  lastname,
  secondLastname,
  dni,
  email,
  password,
}) => {
  const result = await pool.query(
    `INSERT INTO USERS (
      US_FIRST_NAME,
      US_SECOND_NAME,
      US_LASTNAME,
      US_SECOND_LASTNAME,
      US_DNI,
      US_EMAIL,
      US_PASSWORD
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7)
    RETURNING
      US_ID,
      US_FIRST_NAME,
      US_SECOND_NAME,
      US_LASTNAME,
      US_SECOND_LASTNAME,
      US_DNI,
      US_EMAIL;`,
    [
      firstName,
      secondName ?? null,
      lastname,
      secondLastname,
      dni,
      email,
      password,
    ],
  );

  return result.rows[0];
};
