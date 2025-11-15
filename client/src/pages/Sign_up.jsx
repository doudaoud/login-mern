import TextField from "@mui/material/TextField";
import "../styles/Sign_in.css";
import Button from "../components/Button";
import { Link } from "react-router-dom";
import AnimatedPage from "../components/AnimatedPage";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
export default function Sign_up() {
  const [error, setError] = useState("");
  const [signup, setsignup] = useState({
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
  });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("submit");
    if (signup.password !== signup.confirmPassword) {
      setError("Les mots de passe ne correspondent pas.");
      setTimeout(() => {
        setError("");
      }, 8000);
      return;
    }
    try {
      const { email, username, password } = signup;
      // On attend une réponse avec un statut 201 (Created) en cas de succès
      const response = await axios.post("http://localhost:3001/register", {
        email,
        username,
        password,
      });

      // Si la requête réussit (axios ne lève pas d'erreur pour les statuts 2xx)
      if (response.status === 201 || response.status === 200) {
        navigate("/verify", { state: { email } });
      }
    } catch (err) {
      console.error(
        "Erreur lors de l'inscription :",
        err.response ? err.response.data : err.message
      );
      const errorMessage =
        err.response?.data?.message || // Idéalement, le serveur renvoie un objet { message: "..." }
        "Une erreur est survenue. Veuillez réessayer.";
      setError(errorMessage);
      setTimeout(() => {
        setError("");
      }, 8000);
    }
  };
  return (
    <AnimatedPage>
      {" "}
      <form onSubmit={handleSubmit}>
        {" "}
        <h3>Sign Up</h3>{" "}
        <TextField
          label="Email"
          type="email"
          variant="outlined"
          className="feild"
          required
          value={signup.email}
          onChange={(e) => {
            setsignup({ ...signup, email: e.target.value });
          }}
          sx={{ "& .MuiOutlinedInput-root": { borderRadius: "15px" } }}
        />{" "}
        <TextField
          label="User Name"
          type="text"
          variant="outlined"
          className="feild"
          required
          value={signup.username}
          onChange={(e) => {
            setsignup({ ...signup, username: e.target.value });
          }}
          sx={{ "& .MuiOutlinedInput-root": { borderRadius: "15px" } }}
        />{" "}
        <TextField
          label="Password"
          type="password"
          variant="outlined"
          className="feild"
          required
          value={signup.password}
          onChange={(e) => {
            setsignup({ ...signup, password: e.target.value });
          }}
          sx={{ "& .MuiOutlinedInput-root": { borderRadius: "15px" } }}
        />{" "}
        <TextField
          label="Confirm Password"
          type="password"
          variant="outlined"
          className="feild"
          required
          value={signup.confirmpassword}
          onChange={(e) => {
            setsignup({ ...signup, confirmPassword: e.target.value });
          }}
          sx={{ "& .MuiOutlinedInput-root": { borderRadius: "15px" } }}
        />{" "}
        {error && <p style={{ color: "red" }}>{error}</p>}{" "}
        <Button name="Create" />{" "}
        <p>
          {" "}
          you have an account? <Link to="/login">Go to login now!</Link>{" "}
        </p>{" "}
      </form>{" "}
    </AnimatedPage>
  );
}
