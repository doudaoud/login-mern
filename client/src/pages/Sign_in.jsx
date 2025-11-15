import Button from "../components/Button";
import "../styles/sign_in.css";
import TextField from "@mui/material/TextField";
import { Link } from "react-router-dom";
import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import axios from "axios";
export default function Sign_in() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loginform, setloginform] = useState({
    name: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setloginform((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      onSubmit={async (e) => {
        e.preventDefault();
        // axios
        //   .post("http://localhost:3001/login", {
        //     name: loginform.name,
        //     password: loginform.password,
        //   })
        //   .then((result) => {
        //     console.log(result.status);
        //     if (result.status === 200) {
        //       navigate("/home");
        //     }
            
        //   }).catch((err)=>{
        //     console.log(err)
        //     console.log("reda")
        //   })
        //   ;
          
        try {
          const response = await axios.post("http://localhost:3001/login", {
            name: loginform.name,
            password: loginform.password,
          });
          if (response.status === 200) {
            navigate("/home");
          }
        } catch (err) {
          if (err.response) {
            // The server responded with a status code outside the 2xx range
            setError(err.response.data.message || "Login failed. Please check your credentials.");
          } else if (err.request) {
            // The request was made but no response was received
            setError("The server is not responding. Please try again later.");
          } else {
            // Something happened in setting up the request that triggered an Error
            setError("An unexpected error occurred during login.");
          }
          setTimeout(() => {
            setError("");
          }, 5000);
        }
        // navigate("/home");
      }}
    >
      <h3>login</h3>
      <TextField
        label="Email or username"
        type="text"
        name="name"
        value={loginform.name}
        variant="outlined"
        className="feild"
        required
        onChange={handleChange}
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: "15px",
          },
        }}
      />
      <TextField
        label="Password"
        type="password"
        name="password"
        value={loginform.password}
        variant="outlined"
        className="feild"
        required
        onChange={handleChange}
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: "15px",
          },
        }}
      />
      {error && (
        <p
          style={{
            color: "red",
          }}
        >
          {error}
        </p>
      )}
      <Button name="Login" />
      <p>
        Don’t have an account yet? <Link to="/register">Create one now!</Link>
      </p>
    </motion.form>
  );
}
