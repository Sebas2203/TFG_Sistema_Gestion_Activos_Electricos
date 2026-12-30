import { pool } from "../config/db.js";
import bcrypt from "bcryptjs";
import { createAccessToken } from "../libs/jwt.js";

//para crear la contraseña encriptada
// const hash = await bcrypt.hash(password, 10);

export const ping = async (req, res) => {
  try {
    const { rows } = await pool.query("SELECT * FROM users;");
    console.log(rows);

    const token = await createAccessToken({ id: userSaved._id });
    res.cookie("token", token);
    res.json({ message: "User created successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const register = (req, res) => {
  res.send("registrando");
};
export const login = (req, res) => {
  res.send("login");
};
