import { pool } from "../config/db.js";
import bcrypt from "bcryptjs";
import { createAccessToken } from "../libs/jwt.js";

//para crear la contraseña encriptada
// const hash = await bcrypt.hash(password, 10);

// export const ping = async (req, res) => {
//   try {
//     const { rows } = await pool.query("SELECT * FROM USERS;");
//     console.log(rows);

//     const token = await createAccessToken({ id: userSaved._id });
//     res.cookie("token", token);
//     res.json({ message: "User created successfully" });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

import * as Model from "../models/user.model.js";

export const register = async (req, res) => {
  try {
    // pasar los datos
    const {
      firstName,
      secondName = null,
      lastname,
      secondLastname,
      dni,
      email,
      password,
    } = req.body;

    //validar los datos
    if (
      !firstName ||
      !lastname ||
      !secondLastname ||
      !dni ||
      !email ||
      !password
    ) {
      return res.status(400).json({ message: "Faltan campos obligatorios" });
    }

    //hashear la contraseña antes de enviarla a la base de datos
    const passwordHash = await bcrypt.hash(password, 10);

    //llamar al modelo
    const userdId = await Model.createUser({
      firstName,
      secondName,
      lastname,
      secondLastname,
      dni,
      email,
      passwordHash,
    });

    //crear token y responder
    const token = await createAccessToken({ id: userdId }); // aqui esta el error
    res.cookie("token", token);

    return res.status(201).json({
      message: "Usuario creado correctamente",
      user: { id: userId, email: email.trim().toLowerCase() },
      token,
    });
  } catch (error) {
    console.log("controller");
    res.status(500).json({ message: error.message });
  }
};

// export const register = (req, res) => {
//   try {
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }

//   res.send("registrando");
// };
export const login = (req, res) => {
  res.send("login");
};
