const express = require("express");
const route = express.Router();
const dotenv = require("dotenv");
dotenv.config();
const bcrypt = require("bcrypt");
const asyncHandler = require("express-async-handler");
const User = require("../models/user.js");
const nodemailer = require("nodemailer");

//ca c'est le transporteur
const codes = {};
const tempUsers = {};

let transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "boudaoudreda1@gmail.com",
    pass: process.env.PASSWORD,
  },
});
/**
 * @description create new user
 * @path "/register"
 * @method post
 * @access public
 */
route.post(
  "/register",
  asyncHandler(async (req, res) => {
    const { email, username, password } = req.body;

    // FIX 1: Valider que toutes les données nécessaires sont présentes.
    if (!email || !username || !password) {
      return res.status(400).json({
        message:
          "L'email, le nom d'utilisateur et le mot de passe sont requis.",
      });
    }

    let user = await User.findOne({ email: email });
    if (user) {
      return res.status(400).json({ message: "this email is alearedy used" });
    }
    user = await User.findOne({ username: username });
    if (user) {
      return res
        .status(400)
        .json({ message: "this username is alearedy used" });
    }
    tempUsers[email] = { username, password, email }; // pour utiliser dans l'api /verify
    const code = Math.floor(100000 + Math.random() * 900000);
    codes[email] = { code, createdAt: Date.now() };

    // envoie le code opt
    await transporter.sendMail({
      from: "boudaoudreda1@gmail.com",
      to: req.body.email,
      subject: "Verification code",
      text: `your verification code  : ${code}`,
    });
    console.log(code);
    res.status(200).json({ message: "Verification code sent to your email." });
  })
);
/**
 * @description  verification de l'email
 * @path "/verify"
 * @method post
 * @access public
 */
route.post(
  "/verify",
  asyncHandler(async (req, res) => {
    console.log("👉 req.body reçu:", req.body);
    const { otp: codeValue, email: emaill } = req.body;

    // Validation : S'assurer que les champs nécessaires sont présents
    if (!codeValue || !emaill) {
      return res
        .status(400)
        .json({ message: "L'email et le code (otp) sont requis." });
    }

    const userData = tempUsers[emaill];
    const codeData = codes[emaill];

    if (!userData || !codeData) {
      return res.status(400).json({
        message:
          "Aucune inscription en attente pour cet email ou code invalide.",
      });
    }

    const TEN_MINUTES = 10 * 60 * 1000;
    if (Date.now() - codeData.createdAt > TEN_MINUTES) {
      delete codes[emaill];
      delete tempUsers[emaill];
      console.log("Le code de vérification a expiré");
      return res
        .status(400)
        .json({ message: "Le code de vérification a expiré." });
    }
    // FIX 2 (Amélioration): Utiliser une comparaison plus stricte pour le code.
    // Number(codeValue) est plus sûr que parseInt() qui peut ignorer des caractères non numériques.
    if (codeData.code === Number(codeValue)) {
      userData.password = await bcrypt.hash(userData.password, 10);
      const newUser = new User({
        email: userData.email,
        username: userData.username,
        password: userData.password,
      });
      await newUser.save();
      delete tempUsers[emaill];
      delete codes[emaill];
      return res
        .status(201)
        .json({ message: "Utilisateur créé avec succès !" });
    } else {
      return res.status(400).json({ message: "Code invalide" });
    }
  })
);

/**
 * @description login
 * @path "/login"
 * @methode  POST
 * @access  public
 */
route.post(
  "/login",
  asyncHandler(async (req, res) => {
    const { name, password } = req.body;
    const login_with_username = await User.findOne({ email: name });
    if (!login_with_username) {
      var login_with_email = await User.findOne({ username: name });
      if (!login_with_email) {
        return res
          .status(404)
          .json({ message: "You don't have an account. Please sign up first" });
      }
    }
    const user = login_with_username || login_with_email;
    if (user && (await bcrypt.compare(password, user.password))) {
      return res.status(200).json({ message: "login success" });
    } else {  
      return res.status(400).json({ message: "the password is incorrect" });
    }
  })
);

module.exports = route;
