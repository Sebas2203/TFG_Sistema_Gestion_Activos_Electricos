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

    const token = await createAccessToken({
      id: user.us_id,
    });

    return res.status(201).json({
      message: "User created successfully",
      user,
      token,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Error creating user",
    });
  }
};

export const login = (req, res) => {
  res.send("login");
};
