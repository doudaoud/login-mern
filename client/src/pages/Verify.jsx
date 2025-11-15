import { useState } from "react";
import { motion } from "framer-motion";
import TextField from "@mui/material/TextField";
import Button from "../components/Button";
import "../styles/sign_in.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
export default function Verify() {
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email;
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(email);
    console.log(otp);
    console.log({ otp, email });
    axios
      .post("http://localhost:3001/verify", { otp, email })
      .then((result) => {
        if (result.data.message === "Utilisateur créé avec succès !") {
          navigate("/login");
        }
      })
      .catch((err) => {
        console.log(err);
      });
    console.log("Code OTP soumis :", otp);
  };

  return (
    <motion.form
      className="form-container" // Vous pouvez utiliser la même classe que pour vos autres formulaires
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      <h2>Account Verification</h2>
      <p>Please enter the verification code sent to your email.</p>

      <TextField
        id="otp"
        label="Verification code"
        variant="outlined"
        type="number"
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: "15px",
          },
        }}
        value={otp}
        className="feild"
        onChange={(e) => setOtp(e.target.value)}
        required
      />
      <Button type="submit" name="Verify" />
    </motion.form>
  );
}
