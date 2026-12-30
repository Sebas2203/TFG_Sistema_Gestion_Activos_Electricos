import { pool } from "../config/db.js";

export const ping = async (req, res) => {
  const { rows } = await pool.query("SELECT * FROM users;");
  console.log(rows);
  res.json(rows);
};

export const register = (req, res) => {
  res.send("registrando");
};
export const login = (req, res) => {
  res.send("login");
};
