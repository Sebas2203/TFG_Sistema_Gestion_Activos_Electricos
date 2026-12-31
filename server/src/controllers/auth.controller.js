import { pool } from "../config/db.js";
import * as Model from "../models/user.model.js";
import bcrypt from "bcryptjs";
import { createAccessToken } from "../libs/jwt.js";

export const register = async (req, res) => {
  const {
    firstName,
    secondName = null,
    lastname,
    secondLastname,
    dni,
    email,
    password,
  } = req.body;

  try {
    const passwordHash = await bcrypt.hash(password, 10);

    const user = await Model.createUser({
      firstName,
      secondName,
      lastname,
      secondLastname,
      dni,
      email,
      password: passwordHash,
    });

    res.json(user);
  } catch (error) {
    console.log(error);
  }
};

export const login = (req, res) => {
  res.send("login");
};
